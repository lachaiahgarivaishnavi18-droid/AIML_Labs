import Image from "next/image";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { portfolioHero } from "@/data/projects";
import { HeroVisual } from "../hero-visual";
import { HomeLink } from "../home-link";
import { ProjectBreadcrumb } from "./project-breadcrumb";

export function ProjectsHero() {
  return (
    <section className="home-hero projects-hero" aria-labelledby="projects-title">
      <Container className="relative">
        <div className="project-hero-copy">
          <ProjectBreadcrumb />
          <h1 id="projects-title">{portfolioHero.title}</h1>
          <p>{portfolioHero.description}</p>
          <div className="home-actions">
            <HomeLink href="#project-portfolio" variant="primary">Explore Our Projects</HomeLink>
            <HomeLink href={routes.contact.href} variant="light">Start a Project</HomeLink>
          </div>
        </div>
        <HeroVisual>
          <Image src="/images/home/hero.webp" alt="" fill preload sizes="(max-width: 767px) 75vw, 56vw" className="object-cover" />
        </HeroVisual>
      </Container>
    </section>
  );
}
