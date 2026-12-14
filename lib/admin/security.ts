import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { databaseConfigured, query } from "./db";

export type Role = "admin" | "editor" | "staff";
export type Permission = "content" | "enquiries";
export interface AdminUser { id: string; email: string; role: Role }
export interface AdminSession { user: AdminUser; token: string; csrf: string }

export function permits(role: Role, permission: Permission) {
  return role === "admin" || (permission === "content" && role === "editor") || (permission === "enquiries" && role === "staff");
}

export const digest = (token: string) => createHash("sha256").update(token).digest();
export const newToken = () => randomBytes(32).toString("base64url");
const csrfToken = (token: string) => createHmac("sha256", token).update("aiml-admin-csrf-v1").digest("base64url");
const name = "__Host-aiml-admin";
const loopbackName = "aiml-admin-local";

export function adminOrigin() {
  const value = process.env.ADMIN_ORIGIN;
  if (!value) return null;
  try {
    const url = new URL(value);
    const local = url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    return url.origin === value && (url.protocol === "https:" || local) ? url : null;
  } catch {
    return null;
  }
}

export function sameOrigin(request: Request) {
  const origin = adminOrigin();
  return !!origin && request.headers.get("origin") === origin.origin && request.headers.get("sec-fetch-site") !== "cross-site";
}

export function tokenCookie(token: string, maxAge: number) {
  const secure = adminOrigin()?.protocol === "https:";
  const key = secure ? name : loopbackName;
  return `${key}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure ? "; Secure" : ""}`;
}

export async function getSession(): Promise<AdminSession | null> {
  const origin = adminOrigin();
  if (!databaseConfigured() || !origin) return null;
  const key = origin.protocol === "https:" ? name : loopbackName;
  const token = (await cookies()).get(key)?.value;
  if (!token || !/^[\w-]{43}$/.test(token)) return null;
  const result = await query<AdminUser>(
    "SELECT u.id,u.email,u.role FROM aiml_cms.sessions s JOIN aiml_cms.admin_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now() AND u.active",
    [digest(token)],
  );
  const user = result.rows[0];
  return user ? { user, token, csrf: csrfToken(token) } : null;
}

export async function requireSession(permission?: Permission) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  if (permission && !permits(session.user.role, permission)) redirect("/admin/dashboard?notice=forbidden");
  return session;
}

export function validCsrf(form: FormData, session: AdminSession) {
  const token = form.get("_csrf");
  return form.getAll("_csrf").length === 1 && typeof token === "string" && /^[\w-]{43}$/.test(token)
    && timingSafeEqual(Buffer.from(token), Buffer.from(session.csrf));
}

export async function boundedAdminForm(request: Request, limit: number) {
  const type = request.headers.get("content-type") || "";
  if (!/^(multipart\/form-data\s*;|application\/x-www-form-urlencoded(?:;|$))/i.test(type)) throw new Error("Invalid form.");
  if (Number(request.headers.get("content-length")) > limit || !request.body) throw new Error("Form too large.");
  const reader = request.body.getReader();
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      void reader.cancel().catch(() => {});
      throw new Error("Form too large.");
    }
    chunks.push(value);
  }
  return new Response(Buffer.concat(chunks, size), { headers: { "Content-Type": type } }).formData();
}
