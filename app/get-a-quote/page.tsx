import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactInfoCard } from "@/components/sections/contact/contact-info-card";
import { EnquiryForm } from "@/components/sections/contact/enquiry-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";

const description = "Tell us about your business requirements, project goals, and technology needs. Our team can review your enquiry and discuss possible next steps.";

export const metadata: Metadata = pageMetadata("/get-a-quote", { title: "Get a Quote", description });

export default function QuotePage() {
  return (
    <>
      <Breadcrumbs path="/get-a-quote" schemaOnly/>
      <ContactHero label="Get a Quote" title="Let's Discuss Your Project" description={description}
        action={{ href: "#quote-form", label: "Go to Quote Form" }} />
      <section id="quote-form" className="home-section bg-mist" aria-labelledby="quote-form-title">
        <Container className="grid items-start gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
          <Card className="enquiry-panel">
            <SectionHeading id="quote-form-title" title="Request a Quote" description="Share the problem you want to solve and what you want the project to deliver." />
            <EnquiryForm kind="quote" />
          </Card>
          <ContactInfoCard title="Business Enquiries" {...company.business} />
        </Container>
      </section>
    </>
  );
}
