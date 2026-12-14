import { Container } from "@/components/ui/container";
import { technologyGroups } from "@/data/homepage";
import { SectionHeading } from "./section-heading";

export function TechnologyExpertise() {
  return (
    <section className="home-section bg-mist" aria-labelledby="technology-title">
      <Container>
        <SectionHeading id="technology-title" title="Technologies We Use"
          description="Selected tools and platforms from our published engineering stack." />
        <ul className="home-four-grid">
          {technologyGroups.map(({ icon: Icon, title, tools }) => (
            <li className="technology-card" key={title}>
              <span className="home-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <ul>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
