import { GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import { HomeLink } from "./home-link";
import { SectionHeading } from "./section-heading";

export function CareersPromo() {
  return (
    <section className="home-section bg-white" aria-labelledby="careers-title">
      <Container className="grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div>
          <SectionHeading id="careers-title" title="Build Your Future With AIML Labs"
            description="Interested in working where software, data, and AI meet? Explore career paths or connect with our HR team about your interests." />
          <HomeLink href={routes.careers.href} variant="primary">Explore Careers</HomeLink>
        </div>
        <Card className="home-card internship-card">
          <span className="home-icon"><GraduationCap aria-hidden="true" /></span>
          <h3>Internship Opportunities</h3>
          <p>Students and early-career candidates can enquire about potential opportunities with the HR team.</p>
          <HomeLink href={routes.internships.href}>Explore Internships</HomeLink>
        </Card>
      </Container>
    </section>
  );
}
