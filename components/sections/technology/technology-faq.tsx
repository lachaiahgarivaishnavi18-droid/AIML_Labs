import { Container } from "@/components/ui/container";
import type { ResourceFAQ } from "@/data/faqs";
import { FAQAccordion } from "../resources/faq-accordion";
import { SectionHeading } from "../section-heading";

export function TechnologyFAQ({ questions }: { questions: readonly ResourceFAQ[] }) {
  return (
    <section className="home-section bg-white" aria-labelledby="technology-faq">
      <Container className="grid gap-x-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="technology-faq" title="Frequently Asked Questions" />
        <FAQAccordion questions={questions} />
      </Container>
    </section>
  );
}
