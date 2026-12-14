import { Container } from "@/components/ui/container";
import { projectWorkflow } from "@/data/projects";
import { SectionHeading } from "../section-heading";

export function ProjectProcess() {
  return (
    <section className="home-section home-dark" aria-labelledby="project-process">
      <Container>
        <SectionHeading id="project-process" title="Project Development Process"
          description="A general development workflow for planning and evaluating data and software projects." />
        <ol className="project-process-grid">
          {projectWorkflow.map(({ title, description }, index) => (
            <li key={title} className="principle">
              <span className="home-icon" aria-hidden="true">{index + 1}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
