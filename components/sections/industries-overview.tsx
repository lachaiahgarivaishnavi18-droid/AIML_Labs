import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { industries } from "@/data/homepage";
import { CardImage } from "./card-image";
import { SectionHeading } from "./section-heading";

export function IndustriesOverview() {
  return (
    <section className="home-section bg-white" aria-labelledby="industries-title">
      <Container>
        <SectionHeading id="industries-title" title="Industries We Serve"
          description="Examples of where data, software, and AI can support sector-specific needs." />
        <ul className="home-card-grid">
          {industries.map(({ title, image, description }) => (
            <li key={title}>
              <Card className="home-media-card home-hover h-full">
                <CardImage image={image} />
                <div className="home-media-copy"><h3>{title}</h3><p>{description}</p></div>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
