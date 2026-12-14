import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { LeadershipCard } from "@/components/sections/company/leadership-card";
import { HomeLink } from "@/components/sections/home-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { leadershipProfiles } from "@/data/about";
import { companyPublication } from "@/data/company-content";
import { routes } from "@/data/navigation";

const description = "Explore the leadership and direction of AIML Labs, with a focus on aligning product work, technology decisions, and business priorities.";
export const metadata: Metadata = pageMetadata("/leadership", { title: "Leadership & Direction", description });

export default function LeadershipPage() {
  const message = companyPublication.leadershipMessage;
  return (
    <>
      <Breadcrumbs path="/leadership" schemaOnly/>
      <CompanyHero label="Leadership" title="Leadership & Direction" description={description} />
      <section className="home-section bg-white" aria-labelledby="leadership-profiles">
        <Container>
          <SectionHeading id="leadership-profiles" title="Leadership Profiles" />
          <div className="project-technology-grid">
            {leadershipProfiles.length
              ? leadershipProfiles.map((leader) => <LeadershipCard key={leader.name} leader={leader} />)
              : <LeadershipCard />}
            <Card className="home-card">
              <h3>Leadership Message</h3>
              {message ? (
                <figure><blockquote>{message.quote}</blockquote><figcaption className="mt-3">{message.author} · {message.designation}</figcaption></figure>
              ) : <><span className="project-label">Awaiting Approval</span><p>The leadership message will be added after company approval.</p></>}
            </Card>
          </div>
          <div className="mt-6"><HomeLink href={routes.mission.href} variant="secondary">View Mission &amp; Vision</HomeLink></div>
        </Container>
      </section>
    </>
  );
}
