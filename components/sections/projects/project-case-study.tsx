import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import type { PortfolioProject } from "@/data/projects";
import { SectionHeading } from "../section-heading";
import { ProjectTags } from "./project-tags";

export function ProjectCaseStudy({ project, learningsTitle = "Results and Learnings" }: { project: PortfolioProject; learningsTitle?: string }) {
  return (
    <section className="home-section bg-mist" aria-labelledby="project-case-study">
      <Container>
        <SectionHeading id="project-case-study" title="Case Study" />
        <div className="project-technology-grid">
          <Card className="home-card">
            <h3>Proposed Solution</h3><p>{project.solution}</p>
            <h3>Dataset &amp; Inputs</h3><p>{project.dataset}</p>
            <h3>Technical Architecture</h3><p>{project.architecture}</p>
          </Card>
          <Card className="home-card">
            <h3>Implementation Workflow</h3>
            <ol className="project-implementation">
              {project.workflow.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <h3>Technology Stack</h3>
            <ProjectTags items={project.technologies} label="Proposed technologies" />
            <h3>Key Features</h3>
            <ul className="project-feature-list">{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </Card>
        </div>
        <Card className="home-card mt-5">
          <h3>{learningsTitle}</h3><p>{project.learnings}</p>
        </Card>
      </Container>
    </section>
  );
}
