import { Container } from "@/components/ui/container";
import { industries, industryHref, relatedIndustryServices } from "@/data/industries";
import { routes } from "@/data/navigation";
import { portfolioProjects, type PortfolioProject, projectHref } from "@/data/projects";
import { HomeLink } from "../home-link";
import { SectionHeading } from "../section-heading";

export function ProjectRelated({ project }: { project: PortfolioProject }) {
  const others = portfolioProjects.filter(({ slug }) => slug !== project.slug);
  const related = others.filter(({ categories }) => categories.some((category) => project.categories.includes(category)));
  const suggested = [...related, ...others.filter((candidate) => !related.includes(candidate))].slice(0, 2);

  return (
    <section className="home-section bg-white" aria-labelledby="project-related">
      <Container>
        <SectionHeading id="project-related" title="Related Projects and Services" />
        <div className="home-card-grid">
          <div className="surface-card project-related-card">
            <h3>Related Projects</h3>
            {suggested.map(({ slug, title }) => <HomeLink key={slug} href={projectHref(slug)}>{title}</HomeLink>)}
          </div>
          <div className="surface-card project-related-card">
            <h3>Related Services</h3>
            {project.services.map((id) => {
              const service = relatedIndustryServices[id];
              return <HomeLink key={id} href={service.href}>{service.title}</HomeLink>;
            })}
            <HomeLink href={routes.services.href}>All Services</HomeLink>
          </div>
          <div className="surface-card project-related-card">
            <h3>Related Industries</h3>
            {industries.filter(({ slug }) => project.industries.includes(slug)).map(({ slug, name }) => (
              <HomeLink key={slug} href={industryHref(slug)}>{name}</HomeLink>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
