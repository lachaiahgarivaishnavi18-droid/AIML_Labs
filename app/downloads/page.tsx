import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { FileText } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { CorporatePageLayout } from "@/components/sections/corporate/corporate-page-layout";
import { DownloadCard } from "@/components/sections/corporate/download-card";
import { HomeLink } from "@/components/sections/home-link";
import { SectionHeading } from "@/components/sections/section-heading";
import { approvedDocuments, documentCategories } from "@/data/corporate-documents";
import { routes } from "@/data/navigation";
import { isAvailablePdf } from "@/lib/corporate-documents";

const description = "Find approved AIML Labs company documents, brochures, and publications as they become available.";
export const metadata: Metadata = pageMetadata("/downloads", { title: "Downloads", description });

export default function DownloadsPage() {
  const documents = approvedDocuments.filter(({ file }) => isAvailablePdf(file));
  return (
    <>
      <Breadcrumbs path="/downloads" schemaOnly/>
      <CorporatePageLayout title="Downloads" description={description}>
      <section className="home-section bg-mist" aria-labelledby="document-library">
        <Container>
          <SectionHeading id="document-library" title="Document Library" />
          {documents.length === 0 && (
            <Card className="home-card mb-6">
              <h3>No approved downloads are available</h3>
              <p>Contact the company to request available information.</p>
              <HomeLink href={routes.contact.href}>Request a Document</HomeLink>
            </Card>
          )}
          <ul className="home-card-grid">
            {documentCategories.map((category) => {
              const entries = documents.filter((document) => document.category === category);
              return (
                <li key={category}>
                  {entries.length ? (
                    <section aria-label={category} className="grid gap-4">
                      <h3 className="text-lg font-semibold">{category}</h3>
                      {entries.map((document) => <DownloadCard key={document.file} document={document} />)}
                    </section>
                  ) : (
                    <Card className="home-card h-full">
                      <span className="home-icon"><FileText aria-hidden="true" /></span>
                      <h3>{category}</h3>
                      <p>Availability pending approval.</p>
                    </Card>
                  )}
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </CorporatePageLayout>
    </>
  );
}
