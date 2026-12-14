import type { EnquiryKind } from "@/data/enquiry-forms";
import { company } from "@/data/company";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { ContactInfoCard } from "../contact/contact-info-card";
import { EnquiryForm } from "../contact/enquiry-form";
import { SectionHeading } from "../section-heading";

export function LearningEnquiry({ id, title, description, kind, topic, showContact = true }: {
  id: string; title: string; description: string;
  kind: Exclude<EnquiryKind, "contact" | "quote">;
  topic?: string;
  showContact?: boolean;
}) {
  return (
    <section id={id} className="home-section bg-mist" aria-labelledby={`${id}-title`}>
      <Container className={showContact?"grid items-start gap-7 lg:grid-cols-[1.65fr_1fr] lg:gap-10":"max-w-3xl"}>
        <Card className="enquiry-panel">
          <SectionHeading id={`${id}-title`} title={title} description={description} />
          <EnquiryForm kind={kind} initialValues={topic ? { topic } : undefined} />
        </Card>
        {showContact && <ContactInfoCard title="HR & Careers Enquiries" {...company.hr} careers />}
      </Container>
    </section>
  );
}
