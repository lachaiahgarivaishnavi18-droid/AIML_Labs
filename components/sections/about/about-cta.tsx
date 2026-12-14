import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { HomeLink } from "../home-link";

export function AboutCta() {
  return (
    <section className="home-cta" aria-labelledby="about-cta">
      <Container>
        <h2 id="about-cta">Let&apos;s Innovate Together</h2>
        <p>Connect with our team to explore technology-driven business solutions.</p>
        <div className="home-actions">
          <HomeLink href={routes.services.href} variant="primary">Explore Services</HomeLink>
          <HomeLink href={routes.contact.href} variant="light">Contact Us</HomeLink>
        </div>
      </Container>
    </section>
  );
}
