import { HomeMotionCard } from "./home-motion";
import { Container } from "@/components/ui/container";
import { services } from "@/data/homepage";
import { HomeLink } from "./home-link";
import { SectionHeading } from "./section-heading";

export function ServicesOverview() {
  return (
    <section id="expertise" className="home-section bg-mist" aria-labelledby="expertise-title">
      <Container>
        <SectionHeading id="expertise-title" title="Our Services"
          description="From data infrastructure to AI applications, explore how we can help you build and evolve digital systems." />
        <ul className="home-card-grid">
          {services.map(({ icon: Icon, title, description, href }) => (
            <li key={title}>
              <HomeMotionCard>
                <span className="home-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3><p>{description}</p>
                <HomeLink href={href}>Learn More<span className="sr-only"> about {title}</span></HomeLink>
              </HomeMotionCard>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
