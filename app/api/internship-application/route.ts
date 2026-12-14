import { submitEnquiry } from "@/lib/enquiries/submit";

export const runtime = "nodejs";

export function POST(request: Request) {
  return submitEnquiry(request, "internship-application");
}
