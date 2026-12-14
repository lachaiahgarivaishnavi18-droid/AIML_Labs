import { Container } from "@/components/ui/container";
import { portfolioProjects } from "@/data/projects";
import { routes } from "@/data/navigation";
import type { TechnologyPageContent } from "@/data/technology";
import { CompanyHero } from "../company/company-hero";
import { HomeLink } from "../home-link";
import { ProjectCard } from "../projects/project-card";
import { SectionHeading } from "../section-heading";
import { ArchitectureDiagram } from "./architecture-diagram";
import { InnovationSection } from "./innovation-section";
import { TechnologyFAQ } from "./technology-faq";

export function TechnologyDetail({ content }: { content: TechnologyPageContent }) {
  const projects = portfolioProjects.filter(({ slug }) => content.projects.includes(slug));
  return (
    <>
      <CompanyHero title={content.title} label={content.label} description={content.description}
        parent={routes.stack} action={{ href: routes.contact.href, label: "Discuss Your Requirements" }} />
      <section className="home-section bg-white" aria-labelledby="technology-overview">
        <Container>
          <SectionHeading id="technology-overview" title="Overview" description={content.overview} />
          {content.source && <HomeLink href={content.source.href}>{content.source.label}</HomeLink>}
        </Container>
      </section>
      {content.sections.map(({ title, topics }, index) => (
        <InnovationSection key={title} id={`technology-topics-${index + 1}`} title={title} topics={topics} />
      ))}
      {content.flow && <ArchitectureDiagram flow={content.flow} />}
      <section className="home-section bg-white" aria-labelledby="technology-related">
        <Container>
          <SectionHeading id="technology-related" title="Related Services and Topics" />
          <ul className="home-card-grid">
            {content.related.map(({ label, href }) => (
              <li key={href} className="surface-card"><HomeLink href={href}>{label}</HomeLink></li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="home-section bg-mist" aria-labelledby="technology-examples">
        <Container>
          <SectionHeading id="technology-examples" title="Related Demonstration Projects" />
          <ul className="home-card-grid">{projects.map((project) => <li key={project.slug}><ProjectCard project={project} /></li>)}</ul>
        </Container>
      </section>
      <TechnologyFAQ questions={content.questions} />
      <section className="home-cta" aria-labelledby="technology-contact">
        <Container>
          <h2 id="technology-contact">Explore a Technology Solution</h2>
          <p>Tell us about your workflow, requirements, and what you want to evaluate.</p>
          <div className="home-actions"><HomeLink href={routes.contact.href} variant="primary">Contact Us</HomeLink></div>
        </Container>
      </section>
    </>
  );
}
