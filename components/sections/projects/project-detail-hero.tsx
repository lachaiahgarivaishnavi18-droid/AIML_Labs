import Image from "next/image";
import { Container } from "@/components/ui/container";
import { projectCategoryLabels, projectImage, type PortfolioProject } from "@/data/projects";
import { ProjectBreadcrumb } from "./project-breadcrumb";

export function ProjectDetailHero({ project }: { project: PortfolioProject }) {
  return (
    <section className="home-hero project-detail-hero" aria-labelledby="project-detail-title">
      <Container className="project-detail-grid">
        <div className="project-hero-copy">
          <ProjectBreadcrumb current={project.title} />
          <p className="project-detail-status">{project.label} · {projectCategoryLabels(project.categories).join(" · ")}</p>
          <h1 id="project-detail-title">{project.title}</h1>
          <p>{project.description}</p>
        </div>
        <figure>
          <div className="project-thumbnail rounded-card border border-white/15 bg-white/5">
            <Image src={projectImage(project.slug)} alt={project.alt} fill preload
              sizes="(max-width: 767px) 100vw, 45vw" className="object-cover" />
          </div>
          <figcaption className="mt-2 text-right text-sm text-slate-300">Concept illustration</figcaption>
        </figure>
      </Container>
    </section>
  );
}
