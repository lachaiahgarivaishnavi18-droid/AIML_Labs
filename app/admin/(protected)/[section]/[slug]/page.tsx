import Link from "next/link";
import { notFound } from "next/navigation";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { Csrf, Heading, Notice, param, type Search } from "@/components/admin/ui";
import { contentKind, contentSections } from "@/data/admin";
import { adminContent, mediaChoices } from "@/lib/admin/content";
import { requireSession } from "@/lib/admin/security";
import { sourceEntries } from "@/lib/admin/sources";
export default async function EditContent({params,searchParams}: {params:Promise<{section:string;slug:string}>;searchParams:Search}) {
  const {csrf} = await requireSession("content");
  const {section,slug} = await params;
  if (!contentKind(section)) notFound();
  const isNew = slug==="new";
  const [entries,media] = await Promise.all([adminContent(section,sourceEntries(section)),mediaChoices()]);
  const entry = isNew ? undefined : entries.find(row=>row.slug===slug);
  if (!isNew && !entry) notFound();
  const categories = [...new Set(entries.map(row=>row.category).filter(Boolean))];
  return <><Heading title={entry ? `Edit ${entry.title}` : "Create content"}><Link href={`/admin/${section}`}>{contentSections[section]}</Link></Heading>
    <Notice value={param((await searchParams).notice)}/>
    <section className="admin-panel"><p>Publish only company-approved content. Use the media library to upload images before editing.</p>
      <p><Link href="/admin/settings#media">Open media library</Link></p>
      <form className="admin-form" method="post" action="/api/admin/content">
        <Csrf token={csrf}/><input type="hidden" name="kind" value={section}/><input type="hidden" name="version" value={entry?.version ?? 0}/>
        {isNew ? <><input type="hidden" name="newEntry" value="true"/><label>URL slug <input name="slug" required maxLength={90} pattern="[a-z0-9]+(-[a-z0-9]+)*"/></label></> :
          <input type="hidden" name="slug" value={slug}/>}
        <label>Title <input name="title" required maxLength={140} defaultValue={entry?.title}/></label>
        <label>Summary <textarea name="summary" required maxLength={350} defaultValue={entry?.summary}/></label>
        <label>Body <textarea name="body" required rows={12} maxLength={12000} defaultValue={entry?.body}/></label>
        <label>Category <input name="category" maxLength={80} list="content-categories" defaultValue={entry?.category}/></label>
        <datalist id="content-categories">{categories.map(value=><option value={value} key={value}/>)}</datalist>
        <label>Featured image <select name="mediaId" defaultValue={entry?.mediaId || ""}><option value="">No uploaded image</option>
          {media.map(image=><option value={image.id} key={image.id}>{image.label}</option>)}</select></label>
        <label>Image alt text <input name="imageAlt" maxLength={160} defaultValue={entry?.imageAlt}/></label>
        <label>SEO title <input name="seoTitle" maxLength={90} defaultValue={entry?.seoTitle}/></label>
        <label>SEO description <textarea name="seoDescription" maxLength={180} defaultValue={entry?.seoDescription}/></label>
        <div className="admin-actions"><button className="admin-button admin-primary" name="operation" value="save">Save draft</button>
          <ConfirmSubmit operation="publish">Publish</ConfirmSubmit>
          {entry && <><ConfirmSubmit operation="unpublish">Unpublish</ConfirmSubmit><ConfirmSubmit operation="delete">Delete</ConfirmSubmit></>}
        </div>
      </form>
    </section></>;
}
