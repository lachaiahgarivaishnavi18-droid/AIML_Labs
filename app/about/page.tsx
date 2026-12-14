import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { AboutCompanyInfo } from "@/components/sections/about/about-company-info";
import { AboutCta } from "@/components/sections/about/about-cta";
import { AboutDirection } from "@/components/sections/about/about-direction";
import { AboutFeatureGrid } from "@/components/sections/about/about-feature-grid";
import { AboutHero } from "@/components/sections/about/about-hero";
import { AboutJourney } from "@/components/sections/about/about-journey";
import { AboutOverview } from "@/components/sections/about/about-overview";
import { AboutPeople } from "@/components/sections/about/about-people";
import { about, approach, expertise, values } from "@/data/about";

export const metadata: Metadata = pageMetadata("/about", {
  title: "About Us",
  description: about.description,
});

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs path="/about" schemaOnly/>
      <div className="about-page corporate-main">
      <AboutHero />
      <AboutOverview />
      <AboutJourney title="Our Company Story" />
      <AboutDirection />
      <AboutFeatureGrid id="about-values" title="Our Core Values" features={values} />
      <AboutFeatureGrid id="about-expertise" title="Our Expertise" features={expertise} tone="light" dense />
      <AboutPeople />
      <AboutFeatureGrid id="about-approach" title="Why Choose AIML Labs" features={approach} tone="dark" />
      <AboutCompanyInfo />
      <AboutCta />
    </div>
    </>
  );
}
