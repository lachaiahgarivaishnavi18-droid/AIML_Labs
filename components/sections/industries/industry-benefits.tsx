import { Target } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { Industry } from "@/data/industries";
import { SectionHeading } from "../section-heading";

export function IndustryBenefits({ industry }: { industry: Industry }) {
  return (
    <section className="home-section home-dark" aria-labelledby="industry-benefits">
      <Container className="grid items-start gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <SectionHeading id="industry-benefits" title="Potential Business Benefits" />
        <div className="principle">
          <span className="home-icon"><Target aria-hidden="true" /></span>
          <div><h3>What a Pilot Could Validate</h3><p>{industry.value}</p></div>
        </div>
      </Container>
    </section>
  );
}
