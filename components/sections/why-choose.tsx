import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { principles } from "@/data/homepage";
import { SectionHeading } from "./section-heading";

export function WhyChoose({children}: {children?:ReactNode}) {
  return (
    <section className="home-section home-dark" aria-labelledby="why-title">
      <Container>
        <SectionHeading id="why-title" title="Why Choose AIML Labs"
          description="How we approach the work, from the first conversation to delivery." />
        <ul className="home-card-grid">
          {principles.map(({ icon: Icon, title, description }) => (
            <li className="principle" key={title}>
              <span className="home-icon"><Icon aria-hidden="true" /></span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </Container>
      {children}
    </section>
  );
}
