import { BrainCircuit, Code2, Database } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ContactFAQ } from "@/components/sections/contact/contact-faq";
import { ContactHero } from "@/components/sections/contact/contact-hero";
import { ContactInfoCard } from "@/components/sections/contact/contact-info-card";
import { EnquiryForm } from "@/components/sections/contact/enquiry-form";
import { MainCards, MainCTA, MainSection } from "@/components/sections/main-section";
import { HomeLink } from "@/components/sections/home-link";
import { Card } from "@/components/ui/card";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo";

const description="Have a question, business requirement, or technology idea? Connect with AIML Labs to discuss how intelligent technology solutions can support your goals.";
export const metadata=pageMetadata(routes.contact.href,{title:"Contact Us",description});

export default function ContactPage() {
  return <div className="corporate-main">
    <Breadcrumbs path="/contact" schemaOnly/>
    <ContactHero label="Contact Us" title="Let’s Start a Conversation" description={description}
      action={{href:"#contact-form",label:"Go to Contact Form"}}/>
    <MainSection id="contact-information" title="Contact Information" description={`Reach the right team at ${company.name}.`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <ContactInfoCard title="Business Contact" {...company.business}/>
        <ContactInfoCard title="HR Contact" {...company.hr} careers/>
      </div>
    </MainSection>
    <MainSection id="business-enquiries" title="Business Enquiries" description="For service enquiries, partnerships, or a project discussion, share the goal, users, and current systems involved.">
      <MainCards items={[
        {title:"Discuss a Business Requirement",description:"Send a focused brief about your organization and how you’d like to work together.",href:routes.enquiries.href},
        {title:"Request a Proposal",description:"Use the proposal form when you have a defined scope, timeline, or evaluation process.",href:routes.proposal.href},
      ]}/>
    </MainSection>
    <MainSection id="hr-enquiries" title="HR Enquiries" description="For jobs, internships, and training, contact HR or use the relevant enquiry form.">
      <MainCards items={[
        {title:"Career Opportunities",description:"See published roles, if available, or share your profile for future consideration.",href:routes.careers.href},
        {title:"Internship Enquiries",description:"Explore application information and share your areas of interest.",href:routes.internships.href},
        {title:"Training Questions",description:"Review proposed topics and ask about prerequisites or delivery options.",href:routes.training.href},
      ]}/>
    </MainSection>
    <MainSection id="contact-form" title="Contact Form" description="Send a general message and select the enquiry type that best fits your question.">
      <Card className="enquiry-panel max-w-3xl">
        <EnquiryForm kind="contact"/>
      </Card>
    </MainSection>
    <MainSection id="contact-services" title="Our Services" description="Find the right service area before starting your enquiry.">
      <MainCards items={[
        {title:"AI & Machine Learning",description:"Explore model-assisted search, decision support, or workflow automation.",href:"/services#ai-machine-learning",icon:BrainCircuit},
        {title:"Data Engineering",description:"Explore how to connect sources, validate information, and improve reporting readiness.",href:"/services#big-data-engineering",icon:Database},
        {title:"Software & Web Development",description:"Explore options for applications, user interfaces, and integrations.",href:"/services#software-development",icon:Code2},
      ]}/>
      <div className="mt-5"><HomeLink href={routes.services.href}>View All Services</HomeLink></div>
    </MainSection>
    <ContactFAQ/>
    <MainCTA id="contact-quote" title="Get in Touch" description="If you have a project brief, send it with your requirements. For a general question, use the contact form."
      links={[routes.quote,{href:"#contact-form",label:"Send a Message"}]}/>
  </div>;
}

