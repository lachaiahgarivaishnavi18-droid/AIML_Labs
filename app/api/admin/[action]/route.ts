import { handleAdmin } from "@/lib/admin/actions";

export const runtime = "nodejs";

export async function POST(request: Request, { params }: RouteContext<"/api/admin/[action]">) {
  return handleAdmin(request,(await params).action);
}
