import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedListing } from "@/components/sections/managed-content";
import { publicContent } from "@/lib/admin/content";
import type { Metadata } from "next";
import { LearningCard } from "@/components/sections/learning/learning-card";
import { LearningEnquiry } from "@/components/sections/learning/learning-enquiry";
import { LearningHero } from "@/components/sections/learning/learning-hero";
import { LearningLinks } from "@/components/sections/learning/learning-links";
import { ProjectTags } from "@/components/sections/projects/project-tags";
import { SectionHeading } from "@/components/sections/section-heading";
import { Container } from "@/components/ui/container";
import { internshipDomains } from "@/data/internships";

const description = "Explore how a technology internship could connect technical learning with practical project work. Share your interests with HR for future consideration.";
export const metadata: Metadata = pageMetadata("/internships", { title: "Internship Opportunities", description });

export const dynamic = "force-dynamic";
export default async function InternshipsPage() {
  const {entries,excluded}=await publicContent("internships");
  return (
    <>
      <Breadcrumbs path="/internships" schemaOnly/>
      <LearningHero label="Internship Opportunities" title="Learn, Build, and Grow Through Practical Experience"
        description={description} actions={[{ href: "#internship-enquiry", label: "Share Your Interest" }]} />
      <section className="home-section bg-white" aria-labelledby="internship-domains">
        <Container>
          <SectionHeading id="internship-domains" title="Proposed Internship Domains"
            description="Domain examples and project activities are for planning. Internship availability and terms require company confirmation." />
          <ul className="home-card-grid">
            {internshipDomains.filter(({title})=>!excluded.has(title.toLowerCase().replace(/[^a-z0-9]+/g,"-"))).map(({ title, focus, project, skills }) => (
              <li key={title}>
                <LearningCard status="Proposed Domain" title={title} description={focus}
                  action={{ href: "#internship-enquiry", label: "Enquire" }}>
                  <p><strong>Example Activity</strong> {project}</p>
                  <ProjectTags items={skills} label="Skills that may be developed" />
                </LearningCard>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <ManagedListing kind="internships" entries={entries} title="Published Internship Opportunities"/>
      <LearningEnquiry id="internship-enquiry" title="Internship Interest Form" kind="internship-application"
        description="Share your background and preferred domain for future consideration. This form is an expression of interest." />
      <LearningLinks />
    </>
  );
}
