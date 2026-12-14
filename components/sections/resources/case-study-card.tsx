import Image from "next/image";
import { Card } from "@/components/ui/card";
import { caseStudyHref } from "@/data/case-studies";
import { projectImage, type PortfolioProject } from "@/data/projects";
import { HomeLink } from "../home-link";
import { ProjectTags } from "../projects/project-tags";

export function CaseStudyCard({ study, eager = false }: { study: PortfolioProject; eager?: boolean }) {
  return (
    <Card className="project-card home-hover h-full">
      <div className="project-thumbnail">
        <Image src={projectImage(study.slug)} alt={study.alt} fill loading={eager ? "eager" : "lazy"} sizes="(min-width: 1024px) 32vw, 100vw" className="object-cover" />
      </div>
      <div className="project-card-body">
        <span className="project-label">Illustrative case study</span>
        <h3>{study.title}</h3>
        <p className="text-muted">{study.problem}</p>
        <ProjectTags items={study.technologies} label="Proposed technologies" />
        <HomeLink href={caseStudyHref(study.slug)}>View Case Study<span className="sr-only"> {study.title}</span></HomeLink>
      </div>
    </Card>
  );
}
