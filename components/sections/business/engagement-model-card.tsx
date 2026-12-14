import { Card } from "@/components/ui/card";
import type { EngagementModel } from "@/data/business";
import { routes } from "@/data/navigation";
import { HomeLink } from "../home-link";

export function EngagementModelCard({ model }: { model: EngagementModel }) {
  return (
    <Card className="home-card home-hover h-full">
      <span className="project-label">Proposed Model</span>
      <h3>{model.title}</h3><p>{model.overview}</p>
      <div className="business-model-detail">
        <h4>Suitable Requirements</h4><p>{model.suitableFor}</p>
      </div>
      <div className="business-model-detail">
        <h4>General Workflow</h4>
        <ol>{model.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
      </div>
      <HomeLink href={`${routes.enquiries.href}#business-enquiry`}>Enquire<span className="sr-only"> about {model.title}</span></HomeLink>
    </Card>
  );
}
