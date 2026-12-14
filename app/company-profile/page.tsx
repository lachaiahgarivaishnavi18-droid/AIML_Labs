import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { CompanyProfile } from "@/components/sections/company/company-profile";
import { routes } from "@/data/navigation";

const description = "Explore AIML Labs Private Limited’s company information, incorporation date, service areas, and HR and business contacts.";
export const metadata: Metadata = pageMetadata("/company-profile", { title: "Company Profile", description });

export default function CompanyProfilePage() {
  return (
    <>
      <Breadcrumbs path="/company-profile" schemaOnly/>
      <CompanyHero label="Company Profile" title="Company Profile" description={description}
        action={{ href: routes.contact.href, label: "Contact AIML Labs" }} />
      <CompanyProfile />
    </>
  );
}
