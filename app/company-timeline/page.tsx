import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { CompanyTimeline } from "@/components/sections/company/company-timeline";
import { routes } from "@/data/navigation";

const description = "See the verified incorporation milestone for AIML Labs Private Limited and its company timeline.";
export const metadata: Metadata = pageMetadata("/company-timeline", { title: "Company Timeline", description });

export default function TimelinePage() {
  return (
    <>
      <Breadcrumbs path="/company-timeline" schemaOnly/>
      <CompanyHero label="Timeline" title="Company Timeline" description={description}
        action={{ href: routes.profile.href, label: "View Company Profile" }} />
      <CompanyTimeline />
    </>
  );
}
