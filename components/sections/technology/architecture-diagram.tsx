import { ArrowDown, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { TechnologyFlow } from "@/data/technology";
import { SectionHeading } from "../section-heading";

export function ArchitectureDiagram({ flow }: { flow: TechnologyFlow }) {
  return (
    <section className="home-section home-dark" aria-labelledby="technology-architecture">
      <Container>
        <SectionHeading id="technology-architecture" title={flow.title} />
        <figure>
          <ol className="technology-flow">
            {flow.steps.map(({ title, description }, index) => (
              <li className="technology-flow-step" key={title}>
                <div>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                {index < flow.steps.length - 1 && <>
                  <ArrowRight size={19} className="technology-flow-arrow hidden lg:block" aria-hidden="true" />
                  <ArrowDown size={19} className="technology-flow-arrow lg:hidden" aria-hidden="true" />
                </>}
              </li>
            ))}
          </ol>
          <figcaption className="mt-4 text-sm text-slate-300">{flow.caption}</figcaption>
        </figure>
      </Container>
    </section>
  );
}
