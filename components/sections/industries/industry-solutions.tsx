import { BrainCircuit, ChartNoAxesCombined, Workflow } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { capabilityGroups, type Industry } from "@/data/industries";
import { SectionHeading } from "../section-heading";

const applicationCategories = [
  { key: "ml", title: "AI and Machine Learning", icon: BrainCircuit },
  { key: "analytics", title: "Data Analytics Opportunities", icon: ChartNoAxesCombined },
  { key: "automation", title: "Software and Automation", icon: Workflow },
] as const;

export function IndustrySolutions({ industry }: { industry?: Industry }) {
  const items = industry
    ? applicationCategories.map(({ key, ...category }) => ({ ...category, description: industry.applications[key] }))
    : capabilityGroups;

  return (
    <section className="home-section bg-mist" aria-labelledby="industry-solutions">
      <Container>
        <SectionHeading id="industry-solutions"
          title={industry ? "Technology-Based Solutions" : "How We Help Different Industries"}
          description={industry ? "Illustrative applications to explore during discovery." : "Select an approach based on the workflow, the data available, and what business teams need to decide or do."} />
        <ul className="home-card-grid">
          {items.map(({ icon: Icon, title, description }) => (
            <li key={title}>
              <Card className="home-card home-hover h-full">
                <span className="home-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3><p>{description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
