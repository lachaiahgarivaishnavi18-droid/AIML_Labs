import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { TeamMemberCard } from "@/components/sections/company/team-member-card";
import { HomeLink } from "@/components/sections/home-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { teamProfiles } from "@/data/about";
import { routes } from "@/data/navigation";

const description = "AIML Labs brings strategy, design, and engineering perspectives together to develop digital products and technology solutions.";
export const metadata: Metadata = pageMetadata("/team", { title: "Our Team", description });

export default function TeamPage() {
  return (
    <>
      <Breadcrumbs path="/team" schemaOnly/>
      <CompanyHero label="Our Team" title="Meet the People Behind AIML Labs" description={description} />
      <section className="home-section bg-white" aria-labelledby="team-profiles">
        <Container>
          <SectionHeading id="team-profiles" title="Team Profiles" />
          {teamProfiles.length ? (
            <ul className="home-card-grid">{teamProfiles.map((member) => (
              <li key={member.name}><TeamMemberCard member={member} /></li>
            ))}</ul>
          ) : <div className="max-w-2xl"><TeamMemberCard /></div>}
          <div className="mt-6"><HomeLink href={routes.leadership.href} variant="secondary">Explore Leadership</HomeLink></div>
        </Container>
      </section>
    </>
  );
}
