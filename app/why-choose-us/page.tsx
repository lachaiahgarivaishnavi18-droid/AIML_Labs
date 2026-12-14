import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { CompanyHighlight } from "@/components/sections/company/company-highlight";
import { SectionHeading } from "@/components/sections/section-heading";
import { companyHighlights } from "@/data/company-content";
import { routes } from "@/data/navigation";

const description = "Explore how AIML Labs approaches technology choices, data-driven problem solving, customized solutions, practical development, and continuous improvement.";
export const metadata: Metadata = pageMetadata("/why-choose-us", { title: "Why Choose AIML Labs", description });

export default function WhyChoosePage() {
  return (
    <>
      <Breadcrumbs path="/why-choose-us" schemaOnly/>
      <CompanyHero label="Why Choose Us" title="Why Choose AIML Labs" description={description}
        action={{ href: routes.contact.href, label: "Discuss Your Requirements" }} />
      <section className="home-section bg-white" aria-labelledby="delivery-approach">
        <Container>
          <SectionHeading id="delivery-approach" title="Our Approach to Delivery" />
          <ul className="home-card-grid">{companyHighlights.map((feature) => (
            <li key={feature.title}><CompanyHighlight feature={feature} /></li>
          ))}</ul>
        </Container>
      </section>
    </>
  );
}
