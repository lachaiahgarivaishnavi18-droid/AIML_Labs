import { permanentRedirect } from "next/navigation";
import { routes } from "@/data/navigation";

export default function LegacyTrainingPage() {
  permanentRedirect(routes.training.href);
}
