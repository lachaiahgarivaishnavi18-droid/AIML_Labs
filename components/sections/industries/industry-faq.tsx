import { ChevronDown } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { IndustryQuestion } from "@/data/industries";
import { SectionHeading } from "../section-heading";

export function IndustryFAQ({ questions }: { questions: readonly IndustryQuestion[] }) {
  return (
    <section className="home-section bg-white" aria-labelledby="industry-faq">
      <Container className="grid gap-x-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="industry-faq" title="Frequently Asked Questions" />
        <div className="industry-faq-list">
          {questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
