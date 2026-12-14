import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { quoteNavigation, routes } from "@/data/navigation";
import { HomeLink } from "./home-link";

export function HomeCallToAction({children}: {children?:ReactNode}) {
  return (
    <section className="home-cta" aria-labelledby="home-cta-title">
      {children && <div className="home-cta-related">{children}</div>}
      <Container>
        <h2 id="home-cta-title">Let&apos;s Build Something Intelligent Together</h2>
        <p>Connect with AIML Labs to explore innovative technology and data-driven solutions for your business.</p>
        <div className="home-actions">
          <HomeLink href={routes.contact.href} variant="primary">Talk to Our Team</HomeLink>
          <HomeLink href={quoteNavigation.href} variant="light">{quoteNavigation.label}</HomeLink>
        </div>
      </Container>
    </section>
  );
}
