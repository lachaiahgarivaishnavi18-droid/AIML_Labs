import { randomUUID } from "node:crypto";
import type { PoolClient } from "pg";
import type { ContentFields, ContentKind, PublicEntry } from "@/data/admin";
import { audit, databaseConfigured, query, transaction } from "./db";

interface ContentRow {
  id: string; slug: string; draft: ContentFields; published: ContentFields | null;
  draft_media: string | null; published_media: string | null; hidden: boolean; deleted: boolean; version: number;
}
export interface ContentRecord extends PublicEntry {
  id?: string; mediaId?: string; version: number; state: "Source" | "Draft" | "Published" | "Hidden";
}

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function formText(form: FormData, key: string, max: number, required = false) {
  const raw = form.get(key);
  if (raw !== null && (typeof raw !== "string" || form.getAll(key).length !== 1)) throw new Error("Invalid field.");
  const value = typeof raw === "string" ? raw.trim().replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "") : "";
  if (value.length > max || (required && !value)) throw new Error("Invalid field.");
  return value;
}

export async function publicContent(kind: ContentKind) {
  const entries: PublicEntry[] = [];
  const excluded = new Set<string>();
  if (!databaseConfigured()) return { entries, excluded };
  const result = await query<Pick<ContentRow,"slug"|"published"|"hidden"|"deleted"|"published_media">>(
    "SELECT slug,published,hidden,deleted,published_media FROM aiml_cms.content WHERE kind=$1 ORDER BY published_at DESC NULLS LAST, slug", [kind]);
  for (const row of result.rows) {
    if (row.published || row.hidden || row.deleted) excluded.add(row.slug);
    if (row.published && !row.hidden && !row.deleted) {
      entries.push({ ...row.published, slug: row.slug, image: row.published_media ? `/api/cms-media/${row.published_media}` : undefined });
    }
  }
  return { entries, excluded };
}

export async function publicItem(kind: ContentKind, slug: string) {
  if (!databaseConfigured()) return { overridden: false };
  const result = await query<Pick<ContentRow,"slug"|"published"|"hidden"|"deleted"|"published_media">>(
    "SELECT slug,published,hidden,deleted,published_media FROM aiml_cms.content WHERE kind=$1 AND slug=$2", [kind, slug]);
  const row = result.rows[0];
  if (!row || (!row.published && !row.hidden && !row.deleted)) return { overridden: false };
  const entry: PublicEntry | undefined = row.published && !row.hidden && !row.deleted
    ? { ...row.published, slug, image: row.published_media ? `/api/cms-media/${row.published_media}` : undefined } : undefined;
  return { overridden: true, entry };
}

export async function adminContent(kind: ContentKind, sources: readonly PublicEntry[]) {
  const entries = new Map<string, ContentRecord>(sources.map((source) => [source.slug, { ...source, version: 0, state: "Source" }]));
  const result = await query<ContentRow>("SELECT * FROM aiml_cms.content WHERE kind=$1 ORDER BY updated_at DESC", [kind]);
  for (const row of result.rows) {
    if (row.deleted) {
      if (!entries.has(row.slug)) continue;
    }
    entries.set(row.slug, { ...row.draft, slug: row.slug, id: row.id, version: row.version,
      mediaId: row.draft_media ?? undefined, state: row.hidden || row.deleted ? "Hidden" : row.published ? "Published" : "Draft" });
  }
  return [...entries.values()];
}

async function categoryId(db: PoolClient, kind: ContentKind, category: string) {
  if (!category) return null;
  const result = await db.query("INSERT INTO aiml_cms.categories(id,kind,name) VALUES ($1,$2,$3) ON CONFLICT (kind,name) DO UPDATE SET name=excluded.name RETURNING id",
    [randomUUID(), kind, category]);
  return result.rows[0].id as string;
}

export async function mutateContent(actor: string, kind: ContentKind, form: FormData, isSource: boolean) {
  const slug = formText(form,"slug",90,true);
  const operation = formText(form,"operation",20,true);
  const versionInput = formText(form,"version",10,true);
  if (!slugPattern.test(slug) || !["save","publish","unpublish","delete"].includes(operation) || !/^\d+$/.test(versionInput)) throw new Error("Invalid entry.");
  const version = Number(versionInput);
  await transaction(async (db) => {
    const existing = (await db.query<ContentRow>("SELECT * FROM aiml_cms.content WHERE kind=$1 AND slug=$2 FOR UPDATE", [kind,slug])).rows[0];
    if ((existing?.version ?? 0) !== version) throw new Error("Entry changed. Reload before retrying.");
    if (form.get("newEntry") === "true" && (existing || isSource)) throw new Error("This slug is already in use.");
    if (operation === "unpublish" || operation === "delete") {
      if (!existing && !isSource) throw new Error("Missing entry.");
      const id = existing?.id ?? randomUUID();
      if (existing) {
        if (operation === "delete" && !isSource) await db.query("DELETE FROM aiml_cms.content WHERE id=$1", [id]);
        else await db.query("UPDATE aiml_cms.content SET hidden=true,deleted=$2,draft_media=CASE WHEN $2 THEN NULL ELSE draft_media END,published=NULL,published_category=NULL,published_media=NULL,published_at=NULL,version=version+1,updated_at=now() WHERE id=$1", [id, operation === "delete"]);
      } else {
        const title = formText(form,"title",140,true);
        const summary = formText(form,"summary",350);
        const body = formText(form,"body",12000);
        await db.query("INSERT INTO aiml_cms.content(id,kind,slug,draft,hidden,deleted) VALUES ($1,$2,$3,$4,true,$5)",
          [id,kind,slug,{title,summary,body,category:"",seoTitle:"",seoDescription:"",imageAlt:""},operation==="delete"]);
      }
      await audit(db,actor,operation,"content",id);
      return;
    }

    const draft: ContentFields = {
      title: formText(form,"title",140,true), summary: formText(form,"summary",350,true),
      body: formText(form,"body",12000,true), category: formText(form,"category",80),
      seoTitle: formText(form,"seoTitle",90), seoDescription: formText(form,"seoDescription",180),
      imageAlt: formText(form,"imageAlt",160),
    };
    const media = formText(form,"mediaId",36);
    if (media && (!uuidPattern.test(media) || !draft.imageAlt)) throw new Error("Provide alt text for the selected image.");
    const category = await categoryId(db,kind,draft.category);
    const id = existing?.id ?? randomUUID();
    if (!existing) {
      await db.query("INSERT INTO aiml_cms.content(id,kind,slug,draft,draft_category,draft_media) VALUES ($1,$2,$3,$4,$5,$6)",
        [id,kind,slug,draft,category,media || null]);
    } else {
      await db.query("UPDATE aiml_cms.content SET draft=$2,draft_category=$3,draft_media=$4,version=version+1,updated_at=now(),deleted=false WHERE id=$1",
        [id,draft,category,media || null]);
    }
    if (operation === "publish") {
      await db.query("UPDATE aiml_cms.content SET published=draft,published_category=draft_category,published_media=draft_media,published_at=now(),hidden=false,deleted=false WHERE id=$1",[id]);
    }
    await audit(db,actor,operation,"content",id);
  });
}

export async function mediaChoices() {
  return (await query<{id:string;label:string}>("SELECT id,label FROM aiml_cms.media ORDER BY created_at DESC")).rows;
}
