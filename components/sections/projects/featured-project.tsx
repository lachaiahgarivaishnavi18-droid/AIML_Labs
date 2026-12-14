import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { projectHref, projectImage, type ProjectPreview } from "@/data/projects";
import { HomeLink } from "../home-link";
import { SectionHeading } from "../section-heading";
import { ProjectTags } from "./project-tags";

export function FeaturedProject({ project }: { project: ProjectPreview }) {
  return (
    <section className="home-section bg-white" aria-labelledby="featured-project-title">
      <Container>
        <SectionHeading id="featured-project-title" title="Featured Project" />
        <Card className="project-featured">
          <div className="project-featured-image">
            <Image src={projectImage(project.slug)} alt={project.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="project-featured-copy">
            <p className="project-label">{project.label}</p>
            <h3>{project.title}</h3>
            <p className="text-muted">{project.description}</p>
            <ProjectTags items={project.technologies} label="Proposed technologies" />
            <ul className="project-feature-list" aria-label="Key features">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
            <HomeLink href={projectHref(project.slug)} variant="primary">View Case Study</HomeLink>
          </div>
        </Card>
      </Container>
    </section>
  );
}
