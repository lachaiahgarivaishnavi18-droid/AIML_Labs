import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { CorporateContact } from "@/components/sections/corporate/corporate-contact";
import { CorporatePageLayout } from "@/components/sections/corporate/corporate-page-layout";
import { DownloadCard } from "@/components/sections/corporate/download-card";
import { HomeLink } from "@/components/sections/home-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { company } from "@/data/company";
import { approvedDocuments } from "@/data/corporate-documents";
import { policyApproval } from "@/data/policy-status";
import { routes } from "@/data/navigation";
import { isAvailablePdf } from "@/lib/corporate-documents";
import { formatHomeDate } from "@/lib/home-date";

const description = "Find verified company information, public policy status, and approved corporate documents when available.";
export const metadata: Metadata = pageMetadata("/compliance", { title: "Compliance & Policies", description });

const websitePolicies = [
  { route: routes.privacy, status: policyApproval.privacy },
  { route: routes.terms, status: policyApproval.terms },
  { route: routes.cookies, status: policyApproval.cookies },
];

export default function CompliancePage() {
  const publicPolicies = approvedDocuments.filter(({ publicPolicy, file }) => publicPolicy && isAvailablePdf(file));
  return (
    <>
      <Breadcrumbs path="/compliance" schemaOnly/>
      <CorporatePageLayout title="Compliance & Policies" description={description}>
      <section className="home-section bg-mist" aria-labelledby="verified-company">
        <Container className="project-technology-grid">
          <div>
            <SectionHeading id="verified-company" title="Verified Company Information" />
            <dl className="about-facts">
              <div><dt>Company Name</dt><dd>{company.name}</dd></div>
              <div><dt>Incorporation Date</dt><dd><time dateTime={company.incorporatedOn}>{formatHomeDate(company.incorporatedOn)}</time></dd></div>
            </dl>
          </div>
          <Card className="home-card">
            <h3>Website Policy Status</h3>
            <ul className="corporate-policy-links">
              {websitePolicies.map(({ route, status }) => (
                <li key={route.href}><HomeLink href={route.href}>{route.label}</HomeLink>
                  <span className="project-label">{status === "draft" ? "Draft for Legal Review" : "Approved"}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Container>
      </section>
      <section className="home-section bg-white" aria-labelledby="corporate-policies">
        <Container>
          <SectionHeading id="corporate-policies" title="Public Corporate Policies" />
          {publicPolicies.length ? (
            <ul className="home-card-grid">{publicPolicies.map((document) => (
              <li key={document.file}><DownloadCard document={document} /></li>
            ))}</ul>
          ) : (
            <Card className="home-card">
              <span className="project-label">Awaiting Management Approval</span>
              <h3>No approved policy documents are available</h3>
              <p>Documents cleared for public release will appear here.</p>
              <HomeLink href={routes.downloads.href}>Browse Downloads</HomeLink>
            </Card>
          )}
        </Container>
      </section>
      <section className="home-section bg-mist" aria-labelledby="corporate-contact-title">
        <Container>
          <SectionHeading id="corporate-contact-title" title="Corporate Contacts" />
          <CorporateContact />
        </Container>
      </section>
    </CorporatePageLayout>
    </>
  );
}
