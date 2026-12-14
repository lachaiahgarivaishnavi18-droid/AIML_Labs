import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import type { Industry } from "@/data/industries";
import { SectionHeading } from "../section-heading";

export function IndustryDetailOverview({ industry }: { industry: Industry }) {
  return (
    <section className="home-section bg-white" aria-labelledby="industry-overview">
      <Container className="grid items-start gap-5 lg:grid-cols-2 lg:gap-12">
        <SectionHeading id="industry-overview" title="Industry Overview" description={industry.overview} />
        <Card className="home-card">
          <h3>Key Challenges</h3>
          <ul className="space-y-3 pl-5 text-muted marker:text-royal">
            {industry.challenges.map((challenge) => <li key={challenge} className="list-disc">{challenge}</li>)}
          </ul>
        </Card>
      </Container>
    </section>
  );
}
