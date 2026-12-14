import { redirect } from "next/navigation";
import { Heading, Notice, param, type Search } from "@/components/admin/ui";
import { databaseConfigured } from "@/lib/admin/db";
import { adminOrigin, getSession } from "@/lib/admin/security";
export default async function Login({searchParams}: {searchParams:Search}) {
  if (await getSession()) redirect("/admin/dashboard");
  const ready = Boolean(adminOrigin()) && databaseConfigured();
  const notice = param((await searchParams).notice);
  return <section className="admin-login">
    <Heading title="AIML Labs administration"/>
    {ready ? <>
      <Notice value={notice}>{notice==="invalid" ? "The email or password was not accepted." : notice==="password" ? "Password updated. Sign in again." : undefined}</Notice>
      <form className="admin-form" method="post" action="/api/admin/login">
        <label>Email <input name="email" type="email" autoComplete="username" required maxLength={254}/></label>
        <label>Password <input name="password" type="password" autoComplete="current-password" required maxLength={256}/></label>
        <button className="admin-button admin-primary">Sign in</button>
      </form>
    </> : <p>Administration is unavailable until the database and site origin are configured.</p>}
  </section>;
}
