import Link from "next/link";
import { Csrf } from "@/components/admin/ui";
import { contentSections } from "@/data/admin";
import { permits, requireSession } from "@/lib/admin/security";
export const dynamic = "force-dynamic";
export default async function ProtectedAdmin({children}: {children:React.ReactNode}) {
  const {user,csrf} = await requireSession();
  return <div className="admin-frame">
    <aside className="admin-sidebar"><strong>AIML Labs</strong><nav aria-label="Administration">
      <Link href="/admin/dashboard">Dashboard</Link>
      {permits(user.role,"content") && Object.entries(contentSections).map(([key,title])=><Link key={key} href={`/admin/${key}`}>{title}</Link>)}
      {permits(user.role,"enquiries") && <Link href="/admin/enquiries">Enquiries</Link>}
      <Link href="/admin/settings">Settings</Link>
    </nav></aside>
    <div><div className="admin-top"><span>{user.email} · {user.role}</span><form method="post" action="/api/admin/logout">
      <Csrf token={csrf}/><button className="admin-button">Sign out</button></form></div>
      {children}
    </div>
  </div>;
}
