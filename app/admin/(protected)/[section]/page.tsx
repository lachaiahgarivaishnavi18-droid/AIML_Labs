import Link from "next/link";
import { notFound } from "next/navigation";
import { Heading, Notice, param, type Search } from "@/components/admin/ui";
import { contentKind, contentSections } from "@/data/admin";
import { adminContent } from "@/lib/admin/content";
import { requireSession } from "@/lib/admin/security";
import { sourceEntries } from "@/lib/admin/sources";
export default async function ContentList({params,searchParams}: {params:Promise<{section:string}>;searchParams:Search}) {
  await requireSession("content");
  const {section} = await params;
  if (!contentKind(section)) notFound();
  const search = await searchParams;
  const q = param(search.q);
  const state = param(search.state,20);
  const entries = (await adminContent(section,sourceEntries(section))).filter(entry=>
    (!state || entry.state===state) && (!q || `${entry.title} ${entry.slug} ${entry.category}`.toLowerCase().includes(q.toLowerCase())));
  return <><Heading title={contentSections[section]}><Link href={`/admin/${section}/new`}>Create entry</Link></Heading>
    <Notice value={param(search.notice)}/>
    <div className="admin-panel"><form className="admin-form admin-filters">
      <label>Search <input name="q" defaultValue={q} maxLength={100}/></label>
      <label>State <select name="state" defaultValue={state}><option value="">All states</option>
        {["Source","Draft","Published","Hidden"].map(value=><option key={value}>{value}</option>)}</select></label>
      <button className="admin-button">Filter</button>
    </form>
    <p className="mt-4 mb-3">Source entries come from the current public website. Saving a draft keeps the live version in place.</p>
    {entries.length ? <div className="admin-scroll" tabIndex={0} role="region" aria-label="Content entries"><table>
      <thead><tr><th scope="col">Entry</th><th scope="col">Category</th><th scope="col">State</th></tr></thead>
      <tbody>{entries.map(entry=><tr key={entry.slug}><td><Link href={`/admin/${section}/${entry.slug}`}>{entry.title}</Link></td>
        <td>{entry.category || "—"}</td><td>{entry.state}</td></tr>)}</tbody>
    </table></div> : <p>No entries match this view.</p>}
    </div>
  </>;
}
