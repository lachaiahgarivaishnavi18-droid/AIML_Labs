import { pageMetadata } from "@/lib/seo";
import { StructuredData } from "@/components/seo/structured-data";
import { siteUrl } from "@/lib/seo";
import type { Metadata } from "next";
import { BlogInsights } from "@/components/sections/blog-insights";
import { CareersPromo } from "@/components/sections/careers-promo";
import { CompanyHighlights } from "@/components/sections/company-highlights";
import { CompanyIntro } from "@/components/sections/company-intro";
import { DeliveryProcess } from "@/components/sections/delivery-process";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { HomeCallToAction } from "@/components/sections/home-call-to-action";
import { HomeSectionMotion } from "@/components/sections/home-motion";
import { HomeHero } from "@/components/sections/home-hero";
import { IndustriesOverview } from "@/components/sections/industries-overview";
import { SolutionsOverview } from "@/components/sections/solutions-overview";
import { ServicesOverview } from "@/components/sections/services-overview";
import { TechnologyExpertise } from "@/components/sections/technology-expertise";
import { Testimonials } from "@/components/sections/testimonials";
import { WhyChoose } from "@/components/sections/why-choose";
import { company } from "@/data/company";
import { hero } from "@/data/homepage";

export const metadata: Metadata = pageMetadata("/", {
  title: { absolute: `${company.name} | AI, Data & Software Engineering` },
  description: hero.description,
});

export default function HomePage() {
  return (
    <>
      <StructuredData data={[
        {"@context":"https://schema.org","@type":"Organization","@id":siteUrl("/#organization"),name:company.name,url:siteUrl("/"),foundingDate:company.incorporatedOn},
        {"@context":"https://schema.org","@type":"WebSite",name:company.brand,url:siteUrl("/"),publisher:{"@id":siteUrl("/#organization")}},
      ]}/>
      <div className="home-content premium-home">
        <HomeHero />
        <CompanyIntro><CompanyHighlights /></CompanyIntro>
        <ServicesOverview />
        <SolutionsOverview />
        <IndustriesOverview />
        <FeaturedProjects />
        <HomeSectionMotion><TechnologyExpertise /></HomeSectionMotion>
        <WhyChoose><Testimonials /></WhyChoose>
        <DeliveryProcess />
        <HomeCallToAction><BlogInsights /><CareersPromo /></HomeCallToAction>
      </div>
    </>
  );
}
