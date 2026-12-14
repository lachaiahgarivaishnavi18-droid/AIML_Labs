import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { values } from "@/data/about";
import { directionContent } from "@/data/company-content";
import { SectionHeading } from "../section-heading";
import { CompanyHighlight } from "./company-highlight";

export function MissionVision({ compact = false }: { compact?: boolean }) {
  const draft = directionContent.status === "draft";
  return (
    <section className="home-section bg-white" aria-labelledby="company-direction-title">
      <Container>
        {draft && <span className="project-label">Draft for Management Approval</span>}
        <div className="mt-4"><SectionHeading id="company-direction-title" title="Mission & Vision" /></div>
        <div className="project-technology-grid">
          {directionContent.statements.map(({ title, icon: Icon, description }) => (
            <Card className="home-card h-full" key={title}>
              <span className="home-icon"><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p>
            </Card>
          ))}
        </div>
        {!compact && <>
          <div className="company-philosophy">
            <h3>Company Philosophy</h3><p>{directionContent.philosophy}</p>
          </div>
          <h3 className="company-values-title">{draft ? "Proposed Core Values" : "Core Values"}</h3>
          <ul className="home-card-grid">{values.map((feature) => <li key={feature.title}><CompanyHighlight feature={feature} /></li>)}</ul>
        </>}
      </Container>
    </section>
  );
}
