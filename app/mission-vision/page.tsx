import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { MissionVision } from "@/components/sections/company/mission-vision";

const description = "Read the proposed mission, vision, core values, and company philosophy of AIML Labs.";
export const metadata: Metadata = pageMetadata("/mission-vision", { title: "Mission & Vision", description });

export default function MissionVisionPage() {
  return (
    <>
      <Breadcrumbs path="/mission-vision" schemaOnly/>
      <CompanyHero label="Mission & Vision" title="Our Mission & Vision" description={description} />
      <MissionVision />
    </>
  );
}
