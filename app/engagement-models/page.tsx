import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { EngagementModelCard } from "@/components/sections/business/engagement-model-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { engagementModels } from "@/data/business";
import { routes } from "@/data/navigation";

const description = "Compare proposed ways to structure development, consulting, training, or a collaboration tailored to your requirements.";
export const metadata: Metadata = pageMetadata("/engagement-models", { title: "Engagement Models", description });

export default function EngagementModelsPage() {
  return (
    <>
      <Breadcrumbs path="/engagement-models" schemaOnly/>
      <CompanyHero label="Engagement Models" title="Engagement Models" description={description}
        parent={null} action={{ href: routes.enquiries.href, label: "Discuss Your Requirements" }} />
      <section className="home-section bg-mist" aria-labelledby="proposed-engagement-models">
        <Container>
          <SectionHeading id="proposed-engagement-models" title="Proposed Engagement Models"
            description="Use these approaches to frame an initial discussion. Scope, availability, and terms require company confirmation." />
          <ul className="home-card-grid">
            {engagementModels.map((model) => <li key={model.title}><EngagementModelCard model={model} /></li>)}
          </ul>
        </Container>
      </section>
    </>
  );
}
