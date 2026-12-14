import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { TechnologyTopic } from "@/data/technology";
import { SectionHeading } from "../section-heading";

export function InnovationSection({ id, title, topics }: {
  id: string; title: string; topics: readonly TechnologyTopic[];
}) {
  return (
    <section className="home-section bg-mist" aria-labelledby={id}>
      <Container className="grid gap-x-10 lg:grid-cols-[0.9fr_1.1fr]">
        <SectionHeading id={id} title={title} />
        <div className="industry-faq-list bg-white">
          {topics.map(({ title: topicTitle, description, example }) => (
            <details key={topicTitle}>
              <summary>{topicTitle}<ChevronDown aria-hidden="true" size={18} /></summary>
              <div className="resource-faq-answer">
                <p>{description}</p>
                {example && <p className="mt-2"><strong>Example</strong> {example}</p>}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
