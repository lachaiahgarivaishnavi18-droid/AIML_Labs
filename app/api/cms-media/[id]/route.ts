import { uuidPattern } from "@/lib/admin/content";
import { databaseConfigured, query } from "@/lib/admin/db";
import { getSession, permits } from "@/lib/admin/security";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_: Request, { params }: RouteContext<"/api/cms-media/[id]">) {
  const { id } = await params;
  const missing = () => new Response(null,{status:404,headers:{"Cache-Control":"no-store"}});
  if (!databaseConfigured() || !uuidPattern.test(id)) return missing();
  const session = await getSession();
  const editor = !!session && permits(session.user.role,"content");
  const result = await query<{data:Buffer}>(`SELECT m.data FROM aiml_cms.media m WHERE m.id=$1 AND ($2 OR EXISTS
    (SELECT FROM aiml_cms.content c WHERE c.published_media=m.id AND c.published IS NOT NULL AND NOT c.hidden AND NOT c.deleted))`,[id,editor]);
  const media = result.rows[0];
  if (!media) return missing();
  return new Response(Buffer.from(media.data),{headers:{
    "Content-Type":"image/jpeg","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff",
  }});
}
