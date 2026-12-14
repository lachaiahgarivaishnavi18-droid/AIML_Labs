import Link from "next/link";
import { Csrf, EnquiryTable, Heading, param, type Search } from "@/components/admin/ui";
import { enquiryStatuses } from "@/data/admin";
import { listEnquiries } from "@/lib/admin/enquiries";
import { requireSession } from "@/lib/admin/security";
import { enquiryFields } from "@/data/enquiry-forms";
const types = Object.keys(enquiryFields);
export default async function Enquiries({searchParams}: {searchParams:Search}) {
  const {csrf}=await requireSession("enquiries");
  const search=await searchParams;
  const q=param(search.q), kind=param(search.kind,50), status=param(search.status,20);
  return <><Heading title="Enquiries"/><div className="admin-panel">
    <form className="admin-form admin-filters">
      <label>Search <input name="q" maxLength={100} defaultValue={q}/></label>
      <label>Type <select name="kind" defaultValue={kind}><option value="">All types</option>
        {types.map(key=><option key={key}>{key}</option>)}</select></label>
      <label>Status <select name="status" defaultValue={status}><option value="">All statuses</option>
        {enquiryStatuses.map(value=><option key={value}>{value}</option>)}</select></label>
      <button className="admin-button">Filter</button><Link href="/admin/enquiries">Reset</Link>
    </form>
    <form method="post" action="/api/admin/export" className="my-4">
      <Csrf token={csrf}/><input type="hidden" name="q" value={q}/><input type="hidden" name="kind" value={kind}/><input type="hidden" name="status" value={status}/>
      <button className="admin-button">Export filtered summary</button>
    </form>
    <p>Showing up to 100 matches. Exports include up to 1,000 rows.</p><EnquiryTable rows={await listEnquiries(q,kind,status)}/>
  </div></>;
}
