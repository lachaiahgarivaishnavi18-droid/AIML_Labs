import { EnquiryTable, Heading, Notice, param, type Search } from "@/components/admin/ui";
import { dashboardEnquiries } from "@/lib/admin/enquiries";
import { permits, requireSession } from "@/lib/admin/security";
export default async function Dashboard({searchParams}: {searchParams:Search}) {
  const {user} = await requireSession();
  const data = permits(user.role,"enquiries") ? await dashboardEnquiries() : null;
  return <><Heading title="Dashboard"/><Notice value={param((await searchParams).notice)}/>
    {data ? <>
      <dl className="admin-stats">{Object.entries({"Total enquiries":data.counts.total,"New enquiries":data.counts.fresh,
        "Contact submissions":data.counts.contact,"Quote requests":data.counts.quote,"Internship applications":data.counts.internship,
        "Career applications":data.counts.career}).map(([label,value])=><div className="admin-panel" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <section className="admin-panel"><h2>Recent submissions</h2><EnquiryTable rows={data.recent}/></section>
    </> : <p className="admin-panel">Choose a section to manage website content.</p>}
  </>;
}
