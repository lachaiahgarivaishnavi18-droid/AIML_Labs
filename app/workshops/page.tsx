import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { LearningCard, LearningList } from "@/components/sections/learning/learning-card";
import { LearningEnquiry } from "@/components/sections/learning/learning-enquiry";
import { LearningHero } from "@/components/sections/learning/learning-hero";
import { LearningLinks } from "@/components/sections/learning/learning-links";
import { SectionHeading } from "@/components/sections/section-heading";
import { Container } from "@/components/ui/container";
import { workshopTopics } from "@/data/workshops";

const description = "Explore proposed workshop topics in AI, Python, machine learning, visualization, and practical data analytics.";
export const metadata: Metadata = pageMetadata("/workshops", { title: "Workshops", description });

export default function WorkshopsPage() {
  return (
    <>
      <Breadcrumbs path="/workshops" schemaOnly/>
      <LearningHero label="Workshops" title="Learn Emerging Technologies Through Workshops" description={description}
        actions={[{ href: "#workshop-enquiry", label: "Enquire About Workshops" }]} />
      <section className="home-section bg-white" aria-labelledby="workshop-topics">
        <Container>
          <SectionHeading id="workshop-topics" title="Proposed Workshop Topics"
            description="Workshop schedules are awaiting confirmation. Enquire about a topic or tell us what your group would like to learn." />
          <ul className="home-card-grid">
            {workshopTopics.map(({ title, overview, audience, objectives }) => (
              <li key={title}>
                <LearningCard status="Proposed Workshop" title={title} description={overview}
                  action={{ href: "#workshop-enquiry", label: "Enquire" }}>
                  <dl className="learning-card-details">
                    <div><dt>Intended Audience</dt><dd>{audience}</dd></div>
                    <div><dt>Learning Objectives</dt><dd><LearningList items={objectives} /></dd></div>
                  </dl>
                </LearningCard>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <LearningEnquiry id="workshop-enquiry" title="Workshop Enquiry" kind="workshop-enquiry"
        description="Describe your audience, the topic you are interested in, and what you want the workshop to cover." />
      <LearningLinks />
    </>
  );
}
