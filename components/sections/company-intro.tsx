import type { ReactNode } from "react";
import { Compass, Telescope } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";
import { HomeLink } from "./home-link";
import { SectionHeading } from "./section-heading";

export function CompanyIntro({children}: {children?:ReactNode}) {
  return (
    <section className="home-section bg-white" aria-labelledby="intro-title">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading id="intro-title" title="About AIML Labs"
            description={`${company.name} brings together AI, data analytics, product engineering, and design to help businesses create and improve digital products.`} />
          <HomeLink href={routes.about.href} variant="secondary">Learn More</HomeLink>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="home-card">
            <span className="home-icon"><Compass aria-hidden="true" /></span>
            <h3>Mission</h3>
            <p>Turn business requirements and data into practical software that people can use and teams can maintain.</p>
          </Card>
          <Card className="home-card">
            <span className="home-icon"><Telescope aria-hidden="true" /></span>
            <h3>Vision</h3>
            <p>Make intelligent technology a dependable part of how businesses work, make decisions, and serve people.</p>
          </Card>
        </div>
      </Container>
      {children}
    </section>
  );
}
