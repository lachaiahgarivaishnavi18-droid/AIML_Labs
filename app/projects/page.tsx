import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedListing } from "@/components/sections/managed-content";
import { publicContent } from "@/lib/admin/content";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/sections/section-heading";
import { FeaturedProject } from "@/components/sections/projects/featured-project";
import { ProjectCTA } from "@/components/sections/projects/project-cta";
import { ProjectDisciplines } from "@/components/sections/projects/project-disciplines";
import { ProjectGrid } from "@/components/sections/projects/project-grid";
import { ProjectProcess } from "@/components/sections/projects/project-process";
import { ProjectsHero } from "@/components/sections/projects/projects-hero";
import { TechnologyStack } from "@/components/sections/projects/technology-stack";
import { portfolioHero, portfolioProjects, projectCategories, type ProjectPreview } from "@/data/projects";

export const metadata: Metadata = pageMetadata("/projects", {
  title: "Projects & Portfolio",
  description: portfolioHero.description,
});

const previews: readonly ProjectPreview[] = portfolioProjects.map(
  ({ slug, title, label, categories, description, technologies, features, alt }) => ({
    slug, title, label, categories, description, technologies, features, alt,
  }),
);
const demonstrationTools = [...new Set(previews.flatMap(({ technologies }) => [...technologies]))].sort();

export const dynamic = "force-dynamic";
export default async function ProjectsPage({searchParams}: PageProps<"/projects">) {
  const {category}=await searchParams;
  const selected=projectCategories.find(item=>item.id===category)?.id ?? "all";
  const {entries,excluded}=await publicContent("projects");
  const visible=previews.filter(entry=>!excluded.has(entry.slug));
  return (
    <div className="corporate-main">
      <Breadcrumbs path="/projects" schemaOnly/>
      <ProjectsHero />
      {visible[0] && <FeaturedProject project={visible[0]} />}
      <ManagedListing kind="projects" entries={entries} title="Published Projects"/>
      <section id="project-portfolio" className="home-section bg-mist" aria-labelledby="project-portfolio-title">
        <Container>
          <SectionHeading id="project-portfolio-title" title="Project Portfolio"
            description="Browse demonstration projects and illustrative case studies by category, title, or technology." />
          <ProjectGrid key={selected} projects={visible} initialCategory={selected} />
        </Container>
      </section>
      <ProjectDisciplines projects={visible}/>
      <TechnologyStack demonstrationTools={demonstrationTools} />
      <ProjectProcess />
      <ProjectCTA />
    </div>
  );
}
