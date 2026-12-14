import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { DocumentViewer, policyMetadata } from "@/components/sections/corporate/document-viewer";
import { cookiePolicy } from "@/data/legal-policies";

export const metadata = pageMetadata("/cookie-policy", policyMetadata(cookiePolicy));

export default function PolicyPage() {
  return <><Breadcrumbs path="/cookie-policy" schemaOnly/><DocumentViewer policy={cookiePolicy}/></>;
}

