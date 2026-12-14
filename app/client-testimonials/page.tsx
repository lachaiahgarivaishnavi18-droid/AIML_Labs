import { permanentRedirect } from "next/navigation";
import { routes } from "@/data/navigation";

export default function LegacyTestimonialsPage() {
  permanentRedirect(routes.testimonials.href);
}
