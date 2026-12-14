import Image from "next/image";
import { Card } from "@/components/ui/card";
import { projectCategoryLabels, projectHref, projectImage, type ProjectPreview } from "@/data/projects";
import { HomeLink } from "../home-link";
import { ProjectTags } from "./project-tags";

export function ProjectCard({ project }: { project: ProjectPreview }) {
  return (
    <Card className="project-card home-hover h-full">
      <article className="flex h-full flex-col">
        <div className="project-thumbnail">
          <Image src={projectImage(project.slug)} alt={project.alt} fill
            sizes="(min-width: 1280px) 395px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw" className="object-cover" />
        </div>
        <div className="project-card-body">
          <p className="project-label">{project.label}</p>
          <p className="project-category">{projectCategoryLabels(project.categories).join(" · ")}</p>
          <h3>{project.title}</h3>
          <p className="text-muted">{project.description}</p>
          <ProjectTags items={project.technologies} label="Proposed technologies" />
          <ul className="project-feature-list" aria-label="Key features">
            {project.features.map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
          <HomeLink href={projectHref(project.slug)}>View Project<span className="sr-only"> {project.title}</span></HomeLink>
        </div>
      </article>
    </Card>
  );
}
