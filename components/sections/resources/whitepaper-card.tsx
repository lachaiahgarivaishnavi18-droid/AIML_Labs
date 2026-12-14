import Image from "next/image";
import { Card } from "@/components/ui/card";
import { routes } from "@/data/navigation";
import type { Whitepaper } from "@/data/whitepapers";
import { HomeLink } from "../home-link";

export function WhitepaperCard({ paper }: { paper: Whitepaper }) {
  return (
    <Card className="project-card home-hover h-full">
      <div className="project-thumbnail">
        <Image src={paper.cover.src} alt={paper.cover.alt} fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
      </div>
      <div className="project-card-body">
        <span className="project-label">{paper.status === "proposed" ? "Proposed whitepaper" : "Whitepaper"}</span>
        <p className="project-category">{paper.topic}</p>
        <h3>{paper.title}</h3>
        <p className="text-muted">{paper.description}</p>
        {paper.status === "approved" ? (
          <a className="home-text-link" href={paper.download} download>Download Whitepaper<span className="sr-only"> {paper.title}</span></a>
        ) : <HomeLink href={routes.contact.href}>Enquire<span className="sr-only"> about {paper.title}</span></HomeLink>}
      </div>
    </Card>
  );
}
