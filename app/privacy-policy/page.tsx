import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { DocumentViewer, policyMetadata } from "@/components/sections/corporate/document-viewer";
import { privacyPolicy } from "@/data/legal-policies";

export const metadata = pageMetadata("/privacy-policy", policyMetadata(privacyPolicy));

export default function PolicyPage() {
  return <><Breadcrumbs path="/privacy-policy" schemaOnly/><DocumentViewer policy={privacyPolicy}/></>;
}

