import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { company } from "@/data/company";
import { CompanyHero } from "../company/company-hero";
import { ContactInfoCard } from "../contact/contact-info-card";
import { HomeLink } from "../home-link";
import { SectionHeading } from "../section-heading";

export function BusinessFormPage({ label, title, description, formId, formTitle, formDescription, alternate, children }: {
  label: string;
  title: string;
  description: string;
  formId: string;
  formTitle: string;
  formDescription: string;
  alternate: { href: string; label: string };
  children: ReactNode;
}) {
  return (
    <>
      <CompanyHero label={label} title={title} description={description} parent={null}
        action={{ href: `#${formId}`, label: "Go to Form" }} />
      <section id={formId} className="home-section bg-mist" aria-labelledby={`${formId}-title`}>
        <Container className="grid items-start gap-8 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
          <Card className="enquiry-panel">
            <SectionHeading id={`${formId}-title`} title={formTitle} description={formDescription} />
            {children}
          </Card>
          <aside className="grid min-w-0 gap-4" aria-label="Business contact and related page">
            <ContactInfoCard title="Business Enquiries" {...company.business} />
            <Card className="home-card"><HomeLink href={alternate.href}>{alternate.label}</HomeLink></Card>
          </aside>
        </Container>
      </section>
    </>
  );
}
