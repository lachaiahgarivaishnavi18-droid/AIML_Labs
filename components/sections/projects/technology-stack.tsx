import { Container } from "@/components/ui/container";
import { technologyGroups } from "@/data/homepage";
import { SectionHeading } from "../section-heading";
import { ProjectTags } from "./project-tags";

export function TechnologyStack({ demonstrationTools }: { demonstrationTools: readonly string[] }) {
  return (
    <section className="home-section bg-mist" aria-labelledby="project-technology">
      <Container>
        <SectionHeading id="project-technology" title="Technologies Behind Our Solutions" />
        <div className="project-technology-grid">
          <div className="surface-card">
            <h3>Published AIML Labs Stack</h3>
            <ProjectTags items={technologyGroups.flatMap(({ tools }) => [...tools])} label="Published technologies" />
          </div>
          <div className="surface-card">
            <h3>Proposed Demonstration Tools</h3>
            <ProjectTags items={demonstrationTools} label="Example technologies" />
          </div>
        </div>
      </Container>
    </section>
  );
}
