import { Container } from "@/components/ui/container";
import { SectionHeading } from "../section-heading";
import { ChevronDown } from "lucide-react";

const questions = [
  { question: "Which enquiry type should I choose for a job or internship?", answer: "Choose Career Enquiry to reach the HR team. You can also contact the team directly using the email or phone links above." },
  { question: "What should I share about a project?", answer: "Start with the problem, who it affects, any systems or data you already have, and the outcome you want. You can add budget and timeline details in the quote form if you have them." },
  { question: "Can I attach a project brief?", answer: "The quote form accepts one PNG or JPEG image. You can also ask the business team how they prefer to receive any other supporting material." },
];

export function ContactFAQ() {
  return (
    <section className="home-section bg-white" aria-labelledby="contact-faq-title">
      <Container className="grid gap-x-12 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading id="contact-faq-title" title="Frequently Asked Questions" />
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
