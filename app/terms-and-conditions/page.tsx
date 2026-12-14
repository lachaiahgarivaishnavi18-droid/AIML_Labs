import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { DocumentViewer, policyMetadata } from "@/components/sections/corporate/document-viewer";
import { termsPolicy } from "@/data/legal-policies";

export const metadata = pageMetadata("/terms-and-conditions", policyMetadata(termsPolicy));

export default function PolicyPage() {
  return <><Breadcrumbs path="/terms-and-conditions" schemaOnly/><DocumentViewer policy={termsPolicy}/></>;
}

