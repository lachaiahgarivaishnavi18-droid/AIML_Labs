import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { about } from "@/data/about";

export function AboutDirection() {
  return (
    <div className="home-section about-direction">
      <Container className="grid gap-5 md:grid-cols-2 lg:gap-7">
        {about.direction.map(({ icon: Icon, title, description }, index) => (
          <section key={title} aria-labelledby={`about-direction-${index}`}>
            <Card className="about-direction-card h-full">
              <span className="home-icon"><Icon aria-hidden="true" /></span>
              <h2 id={`about-direction-${index}`}>{title}</h2>
              <p>{description}</p>
            </Card>
          </section>
        ))}
      </Container>
    </div>
  );
}
