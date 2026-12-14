import { databaseConfigured, query } from "@/lib/admin/db";

export const dynamic = "force-dynamic";

export async function GET() {
  let ready = process.env.REQUIRE_CMS_DATABASE !== "true";
  if (databaseConfigured()) {
    try {
      const result = await query<{ ready: boolean }>(`
        SELECT to_regclass('aiml_cms.admin_users') IS NOT NULL
          AND to_regclass('aiml_cms.content') IS NOT NULL
          AND to_regclass('aiml_cms.enquiries') IS NOT NULL AS ready
      `);
      ready = result.rows[0]?.ready === true;
    } catch {
      ready = false;
    }
  }

  return Response.json({ status: ready ? "ok" : "unavailable" }, {
    status: ready ? 200 : 503,
    headers: { "Cache-Control": "no-store" },
  });
}

