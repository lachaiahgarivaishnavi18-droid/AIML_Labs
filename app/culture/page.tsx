import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { CompanyHero } from "@/components/sections/company/company-hero";
import { CultureSection } from "@/components/sections/company/culture-section";
import { routes } from "@/data/navigation";

const description = "Explore proposed principles for innovation, collaboration, learning, technical excellence, responsibility, and knowledge sharing.";
export const metadata: Metadata = pageMetadata("/culture", { title: "Our Culture", description });

export default function CulturePage() {
  return (
    <>
      <Breadcrumbs path="/culture" schemaOnly/>
      <CompanyHero label="Our Culture" title="Building a Culture of Learning and Innovation" description={description}
        action={{ href: routes.careers.href, label: "Explore Careers" }} />
      <CultureSection />
    </>
  );
}
