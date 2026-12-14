import { permanentRedirect } from "next/navigation";
import { routes } from "@/data/navigation";

export default function LegacyProposalPage() {
  permanentRedirect(routes.proposal.href);
}
