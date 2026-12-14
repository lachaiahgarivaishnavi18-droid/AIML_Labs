import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedDetail, managedEntry, managedMetadata } from "@/components/sections/managed-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryBenefits } from "@/components/sections/industries/industry-benefits";
import { IndustryCTA } from "@/components/sections/industries/industry-cta";
import { IndustryDetailHero } from "@/components/sections/industries/industry-detail-hero";
import { IndustryDetailOverview } from "@/components/sections/industries/industry-detail-overview";
import { IndustryFAQ } from "@/components/sections/industries/industry-faq";
import { IndustryRelatedServices } from "@/components/sections/industries/industry-related-services";
import { IndustrySolutions } from "@/components/sections/industries/industry-solutions";
import { industries, industryGettingStartedFAQ } from "@/data/industries";

export const dynamic = "force-dynamic";

async function getIndustry(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const industry = industries.find((item) => item.slug === slug);
  if (!industry) notFound();
  return industry;
}

export async function generateMetadata({ params }: PageProps<"/industries/[slug]">): Promise<Metadata> {
  const entry=await managedEntry("industries",params);
  if (entry) return pageMetadata(`/industries/${(await params).slug}`, managedMetadata(entry));
  const industry = await getIndustry(params);
  return pageMetadata(`/industries/${(await params).slug}`, { title: `${industry.name} Technology Solutions`, description: industry.intro });
}

export default async function IndustryPage({ params }: PageProps<"/industries/[slug]">) {
  const entry=await managedEntry("industries",params);
  if (entry) return <><Breadcrumbs path={`/industries/${(await params).slug}`} label={entry.title}/>{<ManagedDetail kind="industries" entry={entry}/>}</>;
  const industry = await getIndustry(params);

  return (
    <><Breadcrumbs path={`/industries/${(await params).slug}`} label={industry.name} schemaOnly/>{<>
      <IndustryDetailHero industry={industry} />
      <IndustryDetailOverview industry={industry} />
      <IndustrySolutions industry={industry} />
      <IndustryBenefits industry={industry} />
      <IndustryRelatedServices industry={industry} />
      <IndustryFAQ questions={[industry.faq, industryGettingStartedFAQ]} />
      <IndustryCTA />
    </>}</>
  );
}
