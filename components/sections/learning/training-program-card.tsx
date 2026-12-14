import { type TrainingProgram, trainingHref } from "@/data/training";
import { HomeLink } from "../home-link";
import { LearningCard, LearningList } from "./learning-card";

export function TrainingProgramCard({ program }: { program: TrainingProgram }) {
  const href = trainingHref(program.slug);
  return (
    <LearningCard status="Proposed Program" title={program.title} description={program.description}>
      <dl className="learning-card-details">
        <div><dt>Topics</dt><dd>{program.topics.join(" · ")}</dd></div>
        <div><dt>Intended Audience</dt><dd>{program.audience}</dd></div>
        <div><dt>Learning Objectives</dt><dd><LearningList items={program.objectives} /></dd></div>
      </dl>
      <div className="learning-card-links">
        <HomeLink href={href}>Program Details<span className="sr-only"> for {program.title}</span></HomeLink>
        <HomeLink href={`${href}#training-enquiry`}>Enquire<span className="sr-only"> about {program.title}</span></HomeLink>
      </div>
    </LearningCard>
  );
}
