import { ChevronDown } from "lucide-react";
import type { ResourceFAQ } from "@/data/faqs";
import { HomeLink } from "../home-link";

export function FAQAccordion({ questions }: { questions: readonly ResourceFAQ[] }) {
  return (
    <div className="industry-faq-list">
      {questions.map(({ question, answer, link }) => (
        <details key={question}>
          <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
          <div className="resource-faq-answer">
            <p>{answer}</p>
            {link && <HomeLink href={link.href}>{link.label}</HomeLink>}
          </div>
        </details>
      ))}
    </div>
  );
}
