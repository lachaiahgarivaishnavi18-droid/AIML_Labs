import { Container } from "@/components/ui/container";
import { industryApproach } from "@/data/industries";
import { SectionHeading } from "../section-heading";

export function IndustryApproach() {
  return (
    <section className="home-section home-dark" aria-labelledby="industry-approach">
      <Container>
        <SectionHeading id="industry-approach" title="Our Approach"
          description="A proposed six-step workflow to guide an industry engagement." />
        <ol className="industry-workflow">
          {industryApproach.map(({ title, description }, index) => (
            <li key={title}>
              <span className="industry-step-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3><p>{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
