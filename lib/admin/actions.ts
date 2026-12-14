import { randomUUID } from "node:crypto";
import { contentKind } from "@/data/admin";
import { attachmentRules } from "@/data/enquiry-forms";
import { isEmail } from "@/lib/enquiry-validation";
import { prepareAttachment } from "@/lib/enquiries/attachment";
import { audit, databaseConfigured, query, transaction } from "./db";
import { formText, mutateContent, slugPattern, uuidPattern } from "./content";
import { exportEnquiries, updateEnquiry } from "./enquiries";
import { hashPassword, strongPassword, verifyPassword } from "./password.mjs";
import { adminOrigin, boundedAdminForm, digest, getSession, newToken, permits, sameOrigin, tokenCookie, validCsrf } from "./security";
import { sourceEntries } from "./sources";

let hashing = 0;

function fail(message: string, status: number) {
  return new Response(message, { status, headers: { "Cache-Control": "no-store" } });
}
function go(path: string, cookie?: string) {
  const headers = new Headers({ Location: path, "Cache-Control": "no-store" });
  if (cookie) headers.set("Set-Cookie", cookie);
  return new Response(null, { status: 303, headers });
}
async function loginAttempt(key: string, maximum: number) {
  const result = await query<{attempts:number}>(`
    INSERT INTO aiml_cms.login_limits(key,attempts,expires_at) VALUES ($1,1,now()+interval '15 minutes')
    ON CONFLICT (key) DO UPDATE SET
      attempts=CASE WHEN aiml_cms.login_limits.expires_at<=now() THEN 1 ELSE aiml_cms.login_limits.attempts+1 END,
      expires_at=CASE WHEN aiml_cms.login_limits.expires_at<=now() THEN excluded.expires_at ELSE aiml_cms.login_limits.expires_at END
    RETURNING attempts`, [key]);
  return result.rows[0].attempts <= maximum;
}

async function login(form: FormData) {
  let email: string;
  let password: FormDataEntryValue | null;
  try {
    email = formText(form,"email",254,true).toLowerCase();
    password = form.get("password");
    if (!isEmail(email) || typeof password !== "string" || !password.length ||
      Buffer.byteLength(password)>256 || form.getAll("password").length !== 1) throw new Error();
  } catch {
    return go("/admin/login?notice=invalid");
  }

  await query("DELETE FROM aiml_cms.login_limits WHERE expires_at < now()");
  if (!await loginAttempt("global",90) || !await loginAttempt(`account:${digest(email).toString("hex")}`, 8) || hashing >= 3) {
    return go("/admin/login?notice=limited");
  }
  const user = (await query<{id:string;password_hash:string}>(
    "SELECT id,password_hash FROM aiml_cms.admin_users WHERE email=$1 AND active",[email])).rows[0];
  hashing++;
  let valid: boolean;
  try {
    valid = await verifyPassword(password,user?.password_hash);
  } finally {
    hashing--;
  }
  if (!user || !valid) return go("/admin/login?notice=invalid");

  const token = newToken();
  const created = await transaction(async (db) => {
    const account = await db.query("SELECT id FROM aiml_cms.admin_users WHERE id=$1 AND password_hash=$2 AND active FOR UPDATE", [user.id,user.password_hash]);
    if (!account.rowCount) return false;
    await db.query("DELETE FROM aiml_cms.sessions WHERE expires_at<=now()");
    await db.query("INSERT INTO aiml_cms.sessions(token_hash,user_id,expires_at) VALUES ($1,$2,now()+interval '8 hours')",[digest(token),user.id]);
    await db.query("DELETE FROM aiml_cms.login_limits WHERE key=$1",[`account:${digest(email).toString("hex")}`]);
    await audit(db,user.id,"login","admin",user.id);
    return true;
  });
  if (!created) return go("/admin/login?notice=invalid");
  return go("/admin/dashboard",tokenCookie(token,8*3600));
}

export async function handleAdmin(request: Request, action: string) {
  if (!adminOrigin() || !databaseConfigured()) return fail("The admin dashboard is not configured.",503);
  if (!sameOrigin(request)) return fail("Submit this form from the configured admin site.",403);

  try {
    if (action === "login") return await login(await boundedAdminForm(request,4096));

    const session = await getSession();
    if (!session) return fail("Sign in to continue.",401);
    const contentAction = ["content","upload","delete-media"].includes(action);
    const enquiryAction = ["enquiry","export"].includes(action);
    if ((contentAction && !permits(session.user.role,"content")) ||
        (enquiryAction && !permits(session.user.role,"enquiries"))) return fail("Access denied.",403);
    const form = await boundedAdminForm(request, action === "upload" ? 3*1024*1024+65536 : 65536);
    if (!validCsrf(form,session)) return fail("This form has expired. Reload and try again.",403);

    if (action === "logout") {
      await transaction(async (db) => {
        await db.query("DELETE FROM aiml_cms.sessions WHERE token_hash=$1",[digest(session.token)]);
        await audit(db,session.user.id,"logout","admin",session.user.id);
      });
      return go("/admin/login",tokenCookie("",0));
    }

    if (action === "password") {
      const old = form.get("current");
      const next = form.get("password");
      if (form.getAll("current").length !== 1 || form.getAll("password").length !== 1 ||
          typeof old !== "string" || Buffer.byteLength(old)>256 || !strongPassword(next)) return go("/admin/settings?notice=password");
      if (hashing >= 3) return go("/admin/settings?notice=limited");
      const user = (await query<{password_hash:string}>("SELECT password_hash FROM aiml_cms.admin_users WHERE id=$1 AND active",[session.user.id])).rows[0];
      hashing++;
      let replacement: string;
      try {
        if (!user || !await verifyPassword(old,user.password_hash)) return go("/admin/settings?notice=password");
        replacement = await hashPassword(next);
      } finally { hashing--; }
      await transaction(async (db) => {
        const result = await db.query("UPDATE aiml_cms.admin_users SET password_hash=$2 WHERE id=$1 AND password_hash=$3 AND active",[session.user.id,replacement,user.password_hash]);
        if (!result.rowCount) throw new Error("Account changed.");
        await db.query("DELETE FROM aiml_cms.sessions WHERE user_id=$1",[session.user.id]);
        await audit(db,session.user.id,"change-password","admin",session.user.id);
      });
      return go("/admin/login?notice=password",tokenCookie("",0));
    }

    if (action === "content") {
      const kind = formText(form,"kind",20,true);
      const slug = formText(form,"slug",90,true);
      if (!contentKind(kind) || slug === "new" || !slugPattern.test(slug)) return fail("Invalid entry.",400);
      try {
        await mutateContent(session.user.id,kind,form,sourceEntries(kind).some((entry)=>entry.slug===slug));
      } catch {
        const formPath = form.get("newEntry") === "true" ? "/new" : `/${slug}`;
        return go(`/admin/${kind}${formPath}?notice=invalid`);
      }
      return go(`/admin/${kind}?notice=saved`);
    }

    if (action === "upload") {
      const file = form.get("file");
      const label = formText(form,"label",120,true);
      const rule = attachmentRules.quote;
      if (!file || typeof file === "string" || !rule || form.getAll("file").length !== 1) return go("/admin/settings?notice=image");
      const prepared = await prepareAttachment(file,rule);
      if (!prepared) return go("/admin/settings?notice=image");
      const id = randomUUID();
      await transaction(async (db) => {
        await db.query("INSERT INTO aiml_cms.media(id,label,data,created_by) VALUES ($1,$2,$3,$4)",[id,label,prepared.content,session.user.id]);
        await audit(db,session.user.id,"upload","media",id);
      });
      return go("/admin/settings?notice=saved");
    }

    if (action === "delete-media") {
      const id = formText(form,"id",36,true);
      if (!uuidPattern.test(id)) return fail("Invalid image.",400);
      const deleted = await transaction(async (db) => {
        const result = await db.query(
          `DELETE FROM aiml_cms.media m WHERE m.id=$1 AND NOT EXISTS
            (SELECT FROM aiml_cms.content c WHERE c.draft_media=m.id OR c.published_media=m.id)`,[id]);
        if (!result.rowCount) throw new Error("Image is in use.");
        await audit(db,session.user.id,"delete","media",id);
        return true;
      }).catch(() => false);
      return go(`/admin/settings?notice=${deleted ? "saved" : "in-use"}#media`);
    }

    if (action === "enquiry") {
      const id = formText(form,"id",36,true);
      if (!uuidPattern.test(id)) return fail("Invalid enquiry.",400);
      try { await updateEnquiry(session.user.id,form); }
      catch { return go(`/admin/enquiries/${id}?notice=invalid`); }
      return go(`/admin/enquiries/${id}?notice=saved`);
    }

    if (action === "export") {
      const csv = await exportEnquiries(session.user.id,formText(form,"q",100),formText(form,"kind",50),formText(form,"status",20));
      return new Response(csv,{headers:{
        "Content-Type":"text/csv; charset=utf-8","Content-Disposition":'attachment; filename="aiml-enquiry-summary.csv"',
        "Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff",
      }});
    }
    return fail("Unknown action.",404);
  } catch {
    return fail("The request could not be completed. Verify the input and try again.",400);
  }
}
