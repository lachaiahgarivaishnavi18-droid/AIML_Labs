import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Handshake } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { PartnerCard } from "@/components/sections/business/partner-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { HomeLink } from "@/components/sections/home-link";
import { approvedPartners, partnershipCategories } from "@/data/business";
import { routes } from "@/data/navigation";

const description = "Explore possible ways to collaborate with AIML Labs on technology, delivery, and learning initiatives.";
export const metadata: Metadata = pageMetadata("/partners", { title: "Our Partners", description });

export default function PartnersPage() {
  return (
    <>
      <Breadcrumbs path="/partners" schemaOnly/>
      <CompanyHero label="Our Partners" title="Building Stronger Connections Through Collaboration"
        description={description} parent={null} action={{ href: routes.become.href, label: "Discuss a Collaboration" }} />
      <section className="home-section bg-white" aria-labelledby="partnership-categories">
        <Container>
          <SectionHeading id="partnership-categories" title="Possible Partnership Categories"
            description="Use these categories to describe the collaboration you would like to discuss." />
          <ul className="home-card-grid">
            {partnershipCategories.map(({ title, description: copy }) => (
              <li key={title}><Card className="home-card home-hover h-full">
                <span className="home-icon"><Handshake aria-hidden="true" /></span>
                <h3>{title}</h3><p>{copy}</p>
              </Card></li>
            ))}
          </ul>
        </Container>
      </section>
      <section className="home-section bg-mist" aria-labelledby="confirmed-partners">
        <Container>
          <SectionHeading id="confirmed-partners" title="Partner Directory" />
          {approvedPartners.length ? (
            <ul className="home-card-grid">{approvedPartners.map((partner) => <li key={partner.name}><PartnerCard partner={partner} /></li>)}</ul>
          ) : (
            <Card className="home-card">
              <h3>No partner profiles have been published yet</h3>
              <p>Partner details and logos will appear here once approved for publication.</p>
              <HomeLink href={routes.become.href}>Become a Partner</HomeLink>
            </Card>
          )}
        </Container>
      </section>
    </>
  );
}
