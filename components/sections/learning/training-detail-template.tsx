import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { routes } from "@/data/navigation";
import type { TrainingProgram } from "@/data/training";
import { IndustryFAQ } from "../industries/industry-faq";
import { ProjectTags } from "../projects/project-tags";
import { SectionHeading } from "../section-heading";
import { LearningList } from "./learning-card";
import { LearningEnquiry } from "./learning-enquiry";
import { LearningHero } from "./learning-hero";
import { LearningLinks } from "./learning-links";

export function TrainingDetailTemplate({ program }: { program: TrainingProgram }) {
  const questions = [
    { question: "What should I know before starting?", answer: program.prerequisites },
    { question: "Is this program open for registration?", answer: "The program is proposed. You can enquire about the topic while availability, delivery format, and fees are being confirmed." },
  ];
  return (
    <>
      <LearningHero label={program.title} title={program.title} parent={{ href: routes.training.href, label: "Training" }}
        description={program.description} actions={[{ href: "#training-enquiry", label: "Enquire About This Program" }]} />
      <section className="home-section bg-white" aria-labelledby="program-overview">
        <Container>
          <span className="project-label">Proposed Program</span>
          <div className="mt-4"><SectionHeading id="program-overview" title="Program Overview" description={program.description} /></div>
          <div className="project-technology-grid">
            <Card className="home-card">
              <h3>Learning Objectives</h3><LearningList items={program.objectives} />
              <h3>Topics Covered</h3><LearningList items={program.topics} />
            </Card>
            <Card className="home-card">
              <h3>Intended Audience</h3><p>{program.audience}</p>
              <h3>Prerequisites</h3><p>{program.prerequisites}</p>
              <h3>Practical Learning Activity</h3><p>{program.activity}</p>
              <h3>Suggested Tools and Technologies</h3><ProjectTags items={program.tools} label="Suggested tools" />
            </Card>
          </div>
        </Container>
      </section>
      <IndustryFAQ questions={questions} />
      <LearningEnquiry id="training-enquiry" title="Training Enquiry" kind="training-enquiry" topic={program.title}
        description="Tell us what you would like to learn and ask about the proposed program." />
      <LearningLinks />
    </>
  );
}
