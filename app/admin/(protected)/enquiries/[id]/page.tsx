import Link from "next/link";
import { notFound } from "next/navigation";
import { Csrf, Heading, Notice, dateLabel, param, type Search } from "@/components/admin/ui";
import { enquiryStatuses } from "@/data/admin";
import { enquiryDetail } from "@/lib/admin/enquiries";
import { requireSession } from "@/lib/admin/security";
export default async function Detail({params,searchParams}: {params:Promise<{id:string}>;searchParams:Search}) {
  const {csrf}=await requireSession("enquiries");
  const {id}=await params;
  const detail=await enquiryDetail(id);
  if (!detail) notFound();
  const {record,notes}=detail;
  return <><Heading title={record.sender_name || "Submission"}><Link href="/admin/enquiries">All enquiries</Link></Heading>
    <Notice value={param((await searchParams).notice)}/>
    <section className="admin-panel"><h2>Submission</h2>
      <dl className="admin-detail">{Object.entries({Type:record.kind,Received:dateLabel(record.created_at),Delivery:record.delivery,...record.details})
        .map(([label,value])=><div className="contents" key={label}><dt>{label.replace(/([A-Z])/g," $1")}</dt><dd>{value || "—"}</dd></div>)}</dl>
      {record.attachment_in_email && <p>The attachment is available in the destination mailbox if delivery succeeded.</p>}
    </section>
    <section className="admin-panel"><h2>Status and notes</h2><form className="admin-form" method="post" action="/api/admin/enquiry">
      <Csrf token={csrf}/><input type="hidden" name="id" value={id}/><input type="hidden" name="version" value={record.version}/>
      <label>Status <select name="status" defaultValue={record.status}>{enquiryStatuses.map(value=><option key={value}>{value}</option>)}</select></label>
      <label>Internal note <textarea name="note" maxLength={2500}/></label><div><button className="admin-button admin-primary">Save update</button></div>
    </form>
    <ul className="mt-4">{notes.map(note=><li key={note.id} className="admin-note mb-4"><strong>{note.email || "Administrator"} · {dateLabel(note.created_at)}</strong><p>{note.body}</p></li>)}</ul>
    </section>
  </>;
}
