import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import Link from "next/link";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { FAQAccordion } from "@/components/sections/resources/faq-accordion";
import { Container } from "@/components/ui/container";
import { faqCategories } from "@/data/faqs";

const description = "Find answers about AIML Labs, services, projects, training, internships, technology, and business enquiries.";
export const metadata: Metadata = pageMetadata("/faqs", { title: "Frequently Asked Questions", description });

export default function FAQsPage() {
  return (
    <>
      <Breadcrumbs path="/faqs" schemaOnly/>
      <ResourceHero tag="FAQs" title="Frequently Asked Questions" description={description} />
      <div className="home-section bg-white">
        <Container className="article-layout">
          <nav className="surface-card article-toc" aria-label="FAQ categories">
            <h2>Browse by Topic</h2>
            <ul>{faqCategories.map(({ id, title }) => <li key={id}><Link href={`#${id}`}>{title}</Link></li>)}</ul>
          </nav>
          <div className="resource-faq-groups">
            {faqCategories.map(({ id, title, questions }) => (
              <section key={id} id={id} aria-labelledby={`${id}-heading`}>
                <h2 id={`${id}-heading`}>{title}</h2>
                <FAQAccordion questions={questions} />
              </section>
            ))}
          </div>
        </Container>
      </div>
    </>
  );
}
