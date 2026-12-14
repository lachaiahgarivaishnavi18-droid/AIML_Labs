import { permanentRedirect } from "next/navigation";
import { routes } from "@/data/navigation";

export default function LegacyMissionPage() {
  permanentRedirect(routes.mission.href);
}
