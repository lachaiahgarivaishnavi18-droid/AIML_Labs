import { Container } from "@/components/ui/container";
import { process } from "@/data/homepage";
import { SectionHeading } from "./section-heading";

export function DeliveryProcess({title="Our Development Process"}: {title?:string} = {}) {
  return (
    <section className="home-section bg-white" aria-labelledby="process-title">
      <Container>
        <SectionHeading id="process-title" title={title} />
        <ol className="home-four-grid process-grid">
          {process.map(({ icon: Icon, title, description }, index) => (
            <li className="process-step" key={title}>
              <span className="process-node"><Icon size={21} aria-hidden="true" /></span>
              <span className="process-number">Step {index + 1}</span>
              <h3>{title}</h3><p>{description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
