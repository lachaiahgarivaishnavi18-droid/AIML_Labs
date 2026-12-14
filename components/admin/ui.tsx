import Link from "next/link";
import type { EnquiryRow } from "@/lib/admin/enquiries";
export type Search = Promise<Record<string,string|string[]|undefined>>;
export const param = (value: string|string[]|undefined, limit = 100) => typeof value === "string" ? value.slice(0,limit) : "";
export const dateLabel = (date: Date) => new Intl.DateTimeFormat("en-IN",{ dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Kolkata" }).format(date);
export function Heading({title,children}: {title:string;children?:React.ReactNode}) {
  return <header className="admin-heading"><h1>{title}</h1>{children && <div>{children}</div>}</header>;
}
export function Csrf({token}: {token:string}) { return <input type="hidden" name="_csrf" value={token}/>; }
const messages: Record<string,string> = {
  saved:"Changes saved.", invalid:"The request could not be saved. Check the form, reload if needed, and try again.",
  forbidden:"Your account does not have access to that section.", limited:"Too many attempts. Try again later.",
  image:"Upload a valid PNG or JPEG within the size limit.", password:"Check your current password and the new password requirements.",
  "in-use":"The image could not be deleted. Remove it from any drafts and published entries first.",
};
export function Notice({value,children}: {value:string;children?:React.ReactNode}) {
  return value && (children || messages[value]) ? <p role="status" className="admin-notice">{children || messages[value]}</p> : null;
}
export function EnquiryTable({rows}: {rows:EnquiryRow[]}) {
  if (!rows.length) return <p>No submissions match this view.</p>;
  return <div className="admin-scroll" tabIndex={0} role="region" aria-label="Enquiry records"><table><thead><tr>
    {["Name","Type","Status","Email delivery","Received"].map(label=><th key={label} scope="col">{label}</th>)}
    </tr></thead><tbody>{rows.map(row=><tr key={row.id}>
    <td><Link href={`/admin/enquiries/${row.id}`}>{row.sender_name || row.sender_email}</Link></td>
    <td>{row.kind}</td><td>{row.status}</td><td>{row.delivery}</td><td>{dateLabel(row.created_at)}</td>
    </tr>)}</tbody></table></div>;
}
