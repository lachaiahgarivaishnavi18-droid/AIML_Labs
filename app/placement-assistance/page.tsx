import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { IndustryFAQ } from "@/components/sections/industries/industry-faq";
import { LearningCard } from "@/components/sections/learning/learning-card";
import { LearningHero } from "@/components/sections/learning/learning-hero";
import { LearningLinks } from "@/components/sections/learning/learning-links";
import { SectionHeading } from "@/components/sections/section-heading";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { placementFaq, preparationTopics } from "@/data/placement";

const description = "Explore possible career preparation topics and understand how skills practice and portfolio guidance differ from employment decisions.";
export const metadata: Metadata = pageMetadata("/placement-assistance", { title: "Placement Assistance", description });

export default function PlacementPage() {
  return (
    <>
      <Breadcrumbs path="/placement-assistance" schemaOnly/>
      <LearningHero label="Placement Assistance" title="Prepare for Your Next Career Step" description={description}
        actions={[{ href: "#preparation", label: "Explore Preparation Topics" }]} />
      <section id="preparation" className="home-section bg-mist" aria-labelledby="preparation-title">
        <Container>
          <SectionHeading id="preparation-title" title="Career Preparation Topics"
            description="These are suggested areas for preparation. Any company-provided support depends on confirmation." />
          <ul className="home-card-grid">
            {preparationTopics.map(({ title, description: copy }) => (
              <li key={title}><LearningCard title={title} description={copy} /></li>
            ))}
          </ul>
          <a className="home-text-link mt-5" href={`mailto:${company.hr.email}`}>Ask HR About Career Preparation</a>
        </Container>
      </section>
      <IndustryFAQ questions={placementFaq} />
      <LearningLinks />
    </>
  );
}
