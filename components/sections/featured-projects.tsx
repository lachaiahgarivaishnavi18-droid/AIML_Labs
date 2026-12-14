import { Container } from "@/components/ui/container";
import { projects } from "@/data/homepage";
import { FeatureCard } from "./feature-card";
import { SectionHeading } from "./section-heading";

export function FeaturedProjects() {
  return (
    <section className="home-section bg-mist" aria-labelledby="projects-title">
      <Container>
        <SectionHeading id="projects-title" title="Featured Projects"
          description="Demonstration concepts for common business and engineering problems." />
        <div className="home-card-grid">
          {projects.map(({ category, ...project }) => (
            <FeatureCard key={project.title} {...project} label={`Demonstration · ${category}`} action="View Project" />
          ))}
        </div>
      </Container>
    </section>
  );
}
