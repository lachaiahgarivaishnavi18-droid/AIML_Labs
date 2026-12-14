import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { BusinessFormPage } from "@/components/sections/business/business-form-page";
import { ProposalRequestForm } from "@/components/sections/business/proposal-request-form";
import { routes } from "@/data/navigation";

const description = "Share your project scope, required services, and optional budget and timeline with the AIML Labs business team.";
export const metadata: Metadata = pageMetadata("/request-proposal", { title: "Request a Proposal", description });

export default function ProposalRequestPage() {
  return (
    <>
      <Breadcrumbs path="/request-proposal"/>
      <BusinessFormPage label="Request a Proposal" title="Request a Proposal" description={description}
      formId="proposal-request" formTitle="Project Requirements"
      formDescription="Describe the deliverables and constraints that matter. Add a budget range or timeline if you already have one."
      alternate={routes.quote}>
      <ProposalRequestForm />
    </BusinessFormPage>
    </>
  );
}
