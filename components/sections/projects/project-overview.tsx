import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import type { PortfolioProject } from "@/data/projects";
import { SectionHeading } from "../section-heading";

export function ProjectOverview({ project }: { project: PortfolioProject }) {
  return (
    <section className="home-section bg-white" aria-labelledby="project-overview">
      <Container className="grid items-start gap-5 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading id="project-overview" title="Overview" description={project.description} />
          <p className="text-muted">This project outlines a possible implementation using sample data.</p>
        </div>
        <Card className="home-card">
          <h3>Business Problem</h3><p>{project.problem}</p>
          <h3>Project Objectives</h3>
          <ul className="project-feature-list">{project.objectives.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
      </Container>
    </section>
  );
}
