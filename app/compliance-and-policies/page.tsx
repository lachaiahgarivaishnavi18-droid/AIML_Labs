import { permanentRedirect } from "next/navigation";
import { routes } from "@/data/navigation";

export default function LegacyCompliancePage() {
  permanentRedirect(routes.compliance.href);
}
