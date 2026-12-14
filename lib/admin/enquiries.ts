import { createHash, randomUUID } from "node:crypto";
import { enquiryStatuses, type EnquiryStatus } from "@/data/admin";
import type { EnquiryKind } from "@/data/enquiry-forms";
import { audit, databaseConfigured, query, transaction } from "./db";
import { formText, uuidPattern } from "./content";

export interface EnquiryRow {
  id: string; kind: string; sender_name: string; sender_email: string;
  status: EnquiryStatus; delivery: string; created_at: Date; version: number;
}

export async function reserveEnquiry(kind: EnquiryKind, key: string, values: Record<string,string>, attachment?: Buffer) {
  if (!databaseConfigured()) return { state: "send" } as const;
  const fingerprint = createHash("sha256").update(JSON.stringify(values));
  if (attachment) fingerprint.update(attachment);
  const hash = fingerprint.digest();
  const id = randomUUID();
  const result = await query<{id:string}>(
    `INSERT INTO aiml_cms.enquiries(id,kind,idempotency_key,fingerprint,sender_name,sender_email,details,attachment_in_email)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      ON CONFLICT (kind,idempotency_key) DO UPDATE SET delivery='pending',updated_at=now()
      WHERE aiml_cms.enquiries.delivery='failed' AND aiml_cms.enquiries.fingerprint=excluded.fingerprint RETURNING id`,
    [id,kind,key,hash,values.fullName ?? "",values.email,values,Boolean(attachment)]);
  if (result.rows[0]) return { state: "send", id: result.rows[0].id } as const;
  const previous = (await query<{delivery:string;fingerprint:Buffer}>(
    "SELECT delivery,fingerprint FROM aiml_cms.enquiries WHERE kind=$1 AND idempotency_key=$2",[kind,key])).rows[0];
  return { state: previous?.delivery === "sent" && previous.fingerprint.equals(hash) ? "sent" : "conflict" } as const;
}

export async function markDelivery(id: string, state: "sent" | "failed") {
  await query("UPDATE aiml_cms.enquiries SET delivery=$2,updated_at=now() WHERE id=$1 AND delivery='pending'", [id,state]);
}

export async function dashboardEnquiries() {
  const result = await query<{total:number;fresh:number;contact:number;quote:number;internship:number;career:number}>(`
    SELECT count(*)::int total,count(*) FILTER (WHERE status='New')::int fresh,
    count(*) FILTER (WHERE kind='contact')::int contact,count(*) FILTER (WHERE kind='quote')::int quote,
    count(*) FILTER (WHERE kind='internship-application')::int internship,
    count(*) FILTER (WHERE kind='career-application')::int career FROM aiml_cms.enquiries`);
  const recent = await listEnquiries("", "", "", 8);
  return { counts: result.rows[0], recent };
}

export async function listEnquiries(search: string, kind: string, status: string, limit = 100) {
  return (await query<EnquiryRow>(`SELECT id,kind,sender_name,sender_email,status,delivery,created_at,version
    FROM aiml_cms.enquiries WHERE ($1='' OR position(lower($1) in lower(sender_name || ' ' || sender_email || ' ' ||
    coalesce(details->>'company','') || ' ' || coalesce(details->>'subject','') || ' ' || coalesce(details->>'title',''))) > 0)
    AND ($2='' OR kind=$2) AND ($3='' OR status=$3) ORDER BY created_at DESC LIMIT $4`,[search,kind,status,limit])).rows;
}

export async function enquiryDetail(id: string) {
  if (!uuidPattern.test(id)) return null;
  const record = (await query<EnquiryRow & {details:Record<string,string>;attachment_in_email:boolean}>(
    "SELECT id,kind,sender_name,sender_email,status,delivery,created_at,version,details,attachment_in_email FROM aiml_cms.enquiries WHERE id=$1",[id])).rows[0];
  if (!record) return null;
  const notes = (await query<{id:string;body:string;created_at:Date;email:string|null}>(
    "SELECT n.id,n.body,n.created_at,u.email FROM aiml_cms.enquiry_notes n LEFT JOIN aiml_cms.admin_users u ON u.id=n.author_id WHERE n.enquiry_id=$1 ORDER BY n.created_at DESC",[id])).rows;
  return { record, notes };
}

export async function updateEnquiry(actor: string, form: FormData) {
  const id = formText(form,"id",36,true);
  const status = formText(form,"status",20,true);
  const version = formText(form,"version",10,true);
  const note = formText(form,"note",2500);
  if (!uuidPattern.test(id) || !enquiryStatuses.some((value) => value === status) || !/^\d+$/.test(version)) throw new Error("Invalid enquiry update.");
  await transaction(async (db) => {
    const result = await db.query("UPDATE aiml_cms.enquiries SET status=$2,version=version+1,updated_at=now() WHERE id=$1 AND version=$3",[id,status,Number(version)]);
    if (!result.rowCount) throw new Error("Enquiry changed. Reload before retrying.");
    if (note) await db.query("INSERT INTO aiml_cms.enquiry_notes(id,enquiry_id,author_id,body) VALUES ($1,$2,$3,$4)",[randomUUID(),id,actor,note]);
    await audit(db,actor,note ? "update-with-note":"update-status","enquiry",id);
  });
}

export async function exportEnquiries(actor: string, search: string, kind: string, status: string) {
  const rows = await listEnquiries(search,kind,status,1000);
  await transaction((db) => audit(db,actor,"export","enquiries"));
  const csv = (input: string) => {
    const clean = /^[\s\u0000-\u001f]*[=+\-@]/.test(input) || /^[\t\r\n]/.test(input) ? `'${input}` : input;
    return `"${clean.replaceAll('"','""')}"`;
  };
  return ["Type,Name,Email,Status,Delivery,Received",
    ...rows.map((row) => [row.kind,row.sender_name,row.sender_email,row.status,row.delivery,row.created_at.toISOString()].map(csv).join(","))].join("\r\n");
}
