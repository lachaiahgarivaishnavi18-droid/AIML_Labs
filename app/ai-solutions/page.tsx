import { permanentRedirect } from "next/navigation";
import { routes } from "@/data/navigation";

export default function LegacyAiPage() {
  permanentRedirect(routes.ai.href);
}
