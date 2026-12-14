import { ChevronDown } from "lucide-react";
import type { StudentProjectIdea } from "@/data/student-projects";
import { ProjectTags } from "../projects/project-tags";
import { LearningCard, LearningList } from "./learning-card";

export function StudentProjectCard({ project }: { project: StudentProjectIdea }) {
  return (
    <LearningCard status="Project Idea" title={project.title} description={project.description}>
      <dl className="learning-card-details">
        <div><dt>Domain</dt><dd>{project.domain}</dd></div>
        <div><dt>Indicative Difficulty</dt><dd>{project.difficulty}</dd></div>
        <div><dt>Learning Objectives</dt><dd><LearningList items={project.objectives} /></dd></div>
      </dl>
      <ProjectTags items={project.tools} label="Suggested tools" />
      <details className="feature-details">
        <summary className="home-text-link">Explore Project<span className="sr-only"> {project.title}</span><ChevronDown size={16} aria-hidden="true" /></summary>
        <p>{project.exercise}</p>
      </details>
    </LearningCard>
  );
}
