import { Container } from "@/components/ui/container";
import { quoteNavigation, routes } from "@/data/navigation";
import { HomeLink } from "../home-link";

export function ProjectCTA() {
  return (
    <section className="home-cta" aria-labelledby="project-contact">
      <Container>
        <h2 id="project-contact">Have an Idea? Let&apos;s Build It Together.</h2>
        <p>Tell us what you want to build and which problem it should solve. We can discuss the data, systems, and requirements that will shape your project.</p>
        <div className="home-actions">
          <HomeLink href={routes.contact.href} variant="primary">Discuss Your Project</HomeLink>
          <HomeLink href={quoteNavigation.href} variant="light">{quoteNavigation.label}</HomeLink>
        </div>
      </Container>
    </section>
  );
}
