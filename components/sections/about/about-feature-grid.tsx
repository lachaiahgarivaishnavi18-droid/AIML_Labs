import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import type { AboutFeature } from "@/data/about";
import { SectionHeading } from "../section-heading";

export function AboutFeatureGrid({ id, title, features, tone = "white", dense = false }: {
  id: string;
  title: string;
  features: readonly AboutFeature[];
  tone?: "white" | "light" | "dark";
  dense?: boolean;
}) {
  const background = { white: "bg-white", light: "bg-mist", dark: "home-dark" }[tone];
  return (
    <section className={`home-section ${background}`} aria-labelledby={id}>
      <Container>
        <SectionHeading id={id} title={title} />
        <ul className={dense ? "home-four-grid" : "home-card-grid"}>
          {features.map(({ icon: Icon, title: featureTitle, description }) => (
            <li key={featureTitle}>
              <Card className={`home-card home-hover h-full ${tone === "dark" ? "about-dark-card" : ""}`}>
                <span className="home-icon"><Icon aria-hidden="true" /></span>
                <h3>{featureTitle}</h3>
                <p>{description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
