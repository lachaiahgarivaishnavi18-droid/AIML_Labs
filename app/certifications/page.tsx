import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { CertificationCard } from "@/components/sections/corporate/certification-card";
import { CorporatePageLayout } from "@/components/sections/corporate/corporate-page-layout";
import { HomeLink } from "@/components/sections/home-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { approvedCertifications } from "@/data/corporate-documents";
import { routes } from "@/data/navigation";

const description = "Review current AIML Labs certifications when approved for public display.";
export const metadata: Metadata = pageMetadata("/certifications", { title: "Certifications", description });
export const dynamic = "force-dynamic";

export default function CertificationsPage() {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date());
  const current = approvedCertifications.filter(({ issuedOn, validUntil }) =>
    issuedOn <= today && (!validUntil || today <= validUntil));
  return (
    <>
      <Breadcrumbs path="/certifications" schemaOnly/>
      <CorporatePageLayout title="Certifications" description={description}>
      <section className="home-section bg-mist" aria-labelledby="published-certifications">
        <Container>
          <SectionHeading id="published-certifications" title="Published Certifications" />
          {current.length ? (
            <ul className="home-card-grid">{current.map((certification) => (
              <li key={`${certification.name}-${certification.issuer}`}><CertificationCard certification={certification} /></li>
            ))}</ul>
          ) : (
            <Card className="home-card">
              <h3>No certifications have been published</h3>
              <p>Current certifications will appear here after verification and approval for public display.</p>
              <HomeLink href={routes.compliance.href}>View Compliance &amp; Policies</HomeLink>
            </Card>
          )}
        </Container>
      </section>
    </CorporatePageLayout>
    </>
  );
}
