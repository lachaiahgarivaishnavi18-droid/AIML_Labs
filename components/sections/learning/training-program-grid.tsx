import { Container } from "@/components/ui/container";
import { trainingPrograms } from "@/data/training";
import { SectionHeading } from "../section-heading";
import { TrainingProgramCard } from "./training-program-card";

export function TrainingProgramGrid({excluded=new Set<string>()}: {excluded?:Set<string>} = {}) {
  return (
    <section id="programs" className="home-section bg-white" aria-labelledby="programs-title">
      <Container>
        <SectionHeading id="programs-title" title="Proposed Training Programs"
          description="Explore draft topics and register your interest. Course schedules, fees, and delivery formats are pending company confirmation." />
        <ul className="home-card-grid">
          {trainingPrograms.filter(entry=>!excluded.has(entry.slug)).map((program) => <li key={program.slug}><TrainingProgramCard program={program} /></li>)}
        </ul>
      </Container>
    </section>
  );
}
