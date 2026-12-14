import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedListing } from "@/components/sections/managed-content";
import { publicContent } from "@/lib/admin/content";
import type { Metadata } from "next";
import { IndustriesHero } from "@/components/sections/industries/industries-hero";
import { IndustryApproach } from "@/components/sections/industries/industry-approach";
import { IndustryCTA } from "@/components/sections/industries/industry-cta";
import { IndustryFAQ } from "@/components/sections/industries/industry-faq";
import { IndustryGrid } from "@/components/sections/industries/industry-grid";
import { IndustryRelatedServices } from "@/components/sections/industries/industry-related-services";
import { IndustrySolutions } from "@/components/sections/industries/industry-solutions";
import { industryFAQs, industryHero } from "@/data/industries";

export const metadata: Metadata = pageMetadata("/industries", {
  title: "Industries | AI, Data & Software Solutions",
  description: industryHero.description,
});

export const dynamic = "force-dynamic";
export default async function IndustriesPage() {
  const {entries,excluded}=await publicContent("industries");
  return (
    <div className="corporate-main">
      <Breadcrumbs path="/industries" schemaOnly/>
      <IndustriesHero />
      <IndustryGrid excluded={excluded}/>
      <ManagedListing kind="industries" entries={entries} title="Published Industry Solutions"/>
      <IndustrySolutions />
      <IndustryApproach />
      <IndustryRelatedServices />
      <IndustryFAQ questions={industryFAQs} />
      <IndustryCTA />
    </div>
  );
}
