import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { BusinessFormPage } from "@/components/sections/business/business-form-page";
import { BusinessEnquiryForm } from "@/components/sections/business/business-enquiry-form";
import { routes } from "@/data/navigation";

const description = "Tell the AIML Labs business team about your organization, required services, and the problem you want to solve.";
export const metadata: Metadata = pageMetadata("/business-enquiries", { title: "Business Enquiries", description });

export default function BusinessEnquiriesPage() {
  return (
    <>
      <Breadcrumbs path="/business-enquiries"/>
      <BusinessFormPage label="Business Enquiries" title="Discuss Your Business Requirements" description={description}
      formId="business-enquiry" formTitle="Business Enquiry"
      formDescription="Share the workflow or opportunity, the services you are interested in, and what you want to achieve."
      alternate={routes.proposal}>
      <BusinessEnquiryForm />
    </BusinessFormPage>
    </>
  );
}
