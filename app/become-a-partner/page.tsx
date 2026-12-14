import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { BusinessFormPage } from "@/components/sections/business/business-form-page";
import { PartnershipForm } from "@/components/sections/business/partnership-form";
import { routes } from "@/data/navigation";

const description = "Tell the AIML Labs business team about your organization and the type of collaboration you would like to explore.";
export const metadata: Metadata = pageMetadata("/become-a-partner", { title: "Become a Partner", description });

export default function BecomeAPartnerPage() {
  return (
    <>
      <Breadcrumbs path="/become-a-partner"/>
      <BusinessFormPage label="Become a Partner" title="Start a Partnership Conversation" description={description}
      formId="partnership-enquiry" formTitle="Partnership Enquiry"
      formDescription="Describe what you want to collaborate on and what each organization could bring to the work."
      alternate={routes.partners}>
      <PartnershipForm />
    </BusinessFormPage>
    </>
  );
}
