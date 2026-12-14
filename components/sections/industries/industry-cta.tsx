import { Container } from "@/components/ui/container";
import { quoteNavigation, routes } from "@/data/navigation";
import { HomeLink } from "../home-link";

export function IndustryCTA() {
  return (
    <section className="home-cta" aria-labelledby="industry-contact">
      <Container>
        <h2 id="industry-contact">Let&apos;s Build Smarter Industry Solutions Together</h2>
        <p>Tell us which business challenge you want to solve. We can discuss your workflow, the data available, and where technology may help.</p>
        <div className="home-actions">
          <HomeLink href={routes.contact.href} variant="primary">Contact Us</HomeLink>
          <HomeLink href={quoteNavigation.href} variant="light">{quoteNavigation.label}</HomeLink>
        </div>
      </Container>
    </section>
  );
}
