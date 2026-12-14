import { permanentRedirect } from "next/navigation";
import { routes } from "@/data/navigation";

export default function LegacyResearchPage() {
  permanentRedirect(routes.research.href);
}
