import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import type { LegalPolicy } from "@/data/legal-policies";
import { TableOfContents } from "../resources/table-of-contents";
import { CorporatePageLayout } from "./corporate-page-layout";
import { PolicySection } from "./policy-section";

export function policyMetadata(policy: LegalPolicy): Metadata {
  return {
    title: policy.label,
    description: policy.description,
    robots: policy.status === "draft" ? { index: false, follow: true } : undefined,
  };
}

export function DocumentViewer({ policy }: { policy: LegalPolicy }) {
  return (
    <CorporatePageLayout title={policy.label} description={policy.description}>
      <Container className="home-section">
        {policy.status === "draft" && (
          <aside className="corporate-review" aria-label="Document approval status">
            <span className="project-label">Draft for Legal Review</span>
            <p>Company approval is pending. An approved version and effective date will be added after review.</p>
          </aside>
        )}
        <div className="article-layout">
          <TableOfContents sections={policy.sections} />
          <article aria-label={policy.label} className="article-copy corporate-policy">
            {policy.sections.map((topic) => <PolicySection key={topic.id} topic={topic} />)}
          </article>
        </div>
      </Container>
    </CorporatePageLayout>
  );
}
