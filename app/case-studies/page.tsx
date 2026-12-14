import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CaseStudyCard } from "@/components/sections/resources/case-study-card";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { SectionHeading } from "@/components/sections/section-heading";
import { caseStudies } from "@/data/case-studies";

const description = "Explore illustrative technology case studies, from the initial business challenge to proposed implementation and practical learnings.";
export const metadata: Metadata = pageMetadata("/case-studies", { title: "Case Studies", description });

export default function CaseStudiesPage() {
  return (
    <>
      <Breadcrumbs path="/case-studies" schemaOnly/>
      <ResourceHero title="Case Studies" description={description} />
      <section className="home-section bg-mist" aria-labelledby="illustrative-studies">
        <Container>
          <SectionHeading id="illustrative-studies" title="Illustrative Case Studies"
            description="Each example presents a proposed approach using a sample scenario." />
          <ul className="home-card-grid">{caseStudies.map((study, index) => <li key={study.slug}><CaseStudyCard study={study} eager={index < 3} /></li>)}</ul>
        </Container>
      </section>
    </>
  );
}
