import { BookOpen, Code2, GraduationCap, Handshake, Mail, Search, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedListing } from "@/components/sections/managed-content";
import { JobCard } from "@/components/sections/learning/job-card";
import { LearningEnquiry } from "@/components/sections/learning/learning-enquiry";
import { LearningHero } from "@/components/sections/learning/learning-hero";
import { MainCards, MainCTA, MainSection } from "@/components/sections/main-section";
import { Card } from "@/components/ui/card";
import { company } from "@/data/company";
import { publishedJobs } from "@/data/jobs";
import { routes } from "@/data/navigation";
import { publicContent } from "@/lib/admin/content";
import { pageMetadata } from "@/lib/seo";

const description="Explore the work at AIML Labs, where strategy, design, and engineering come together to build technology products. Share your profile with HR for future opportunities.";
export const metadata=pageMetadata(routes.careers.href,{title:"Career Opportunities",description});
export const dynamic="force-dynamic";

export default async function CareersPage() {
  const {entries,excluded}=await publicContent("careers");
  const visible=publishedJobs.filter(job=>!excluded.has(job.slug));

  return <div className="corporate-main">
    <Breadcrumbs path={routes.careers.href} schemaOnly/>
    <LearningHero label="Careers" title="Grow Your Career with AIML Labs" description={description}
      actions={[{href:"#career-enquiry",label:"Make a Career Enquiry"},{href:"#job-openings",label:"View Job Openings"}]}/>
    <MainSection id="career-work" title="Why Work With Us" description="AIML Labs brings together business strategy, experience design, and engineering to develop digital products.">
      <MainCards items={[
        {title:"Explore the Whole Workflow",description:"See how a problem moves from discovery and design to implementation and validation.",href:routes.projects.href,icon:Code2},
        {title:"Bring Your Technical Interests",description:"Tell us where your interests in AI, data engineering, or software development meet the work you want to do.",href:"#career-enquiry",icon:Handshake},
        {title:"Explore Our Service Areas",description:"See the types of engineering and data problems you could discuss with our team.",href:routes.services.href,icon:Code2},
      ]}/>
    </MainSection>
    <MainSection id="career-culture" title="Our Work Culture" description="Explore the ways we approach collaboration, shared decisions, and continuous learning.">
      <MainCards items={[{title:"How We Work Together",description:"Learn about the team values and practices that guide our work.",href:routes.culture.href,icon:Users}]}/>
    </MainSection>
    <MainSection id="career-learning" title="Learning Opportunities" description="Review proposed topics and workshop formats to find an area you want to learn more about.">
      <MainCards items={[
        {title:"Training Programs",description:"Explore proposed learning paths, prerequisites, and practical activities.",href:routes.training.href,label:"Proposed programs",icon:BookOpen},
        {title:"Workshops",description:"Find example session topics across AI, Python, visualization, and analytics.",href:routes.workshops.href,label:"Proposed workshops",icon:GraduationCap},
      ]}/>
    </MainSection>
    <MainSection id="career-internships" title="Internship Programs" description="Learn how to express interest and what information to include when contacting HR.">
      <MainCards items={[{title:"Internship Enquiries",description:"Read about the areas of interest and share your profile for future consideration.",href:routes.internships.href,icon:GraduationCap}]}/>
    </MainSection>
    <MainSection id="job-openings" title="Career Opportunities" description="Current vacancies appear here when published.">
      {visible.length>0 ? <ul className="home-card-grid">{visible.map(job=><li key={job.slug}><JobCard job={job}/></li>)}</ul> : null}
      {visible.length===0 && entries.length===0 && <Card className="home-card"><p>There are currently no published job openings. You can still share your profile for future opportunities.</p></Card>}
      <ManagedListing kind="careers" entries={entries} title="Published Job Openings"/>
    </MainSection>
    <MainSection id="career-application-process" title="Application Process" description="Use the following steps to submit an enquiry or respond to a published opportunity.">
      <MainCards items={[
        {title:"Review Opportunities",description:"Check any published vacancies and read the scope and requirements before applying.",href:"#job-openings",icon:Search},
        {title:"Prepare Your Profile",description:"Summarize your experience, technical skills, and what kind of role you are seeking.",icon:Users},
        {title:"Send an Enquiry",description:"Submit your details using the career enquiry form. HR can follow up where there is a relevant opportunity.",href:"#career-enquiry",icon:Mail},
      ]}/>
    </MainSection>
    <LearningEnquiry id="career-enquiry" title="General Career Enquiry" kind="career-application"
      description="Tell the HR team about your experience, technical skills, and the kind of role you’re interested in." showContact={false}/>
    <MainCTA id="career-hr" title="Contact HR" description="Ask about published roles, internship enquiries, or sharing your profile for future opportunities."
      links={[{href:"#career-enquiry",label:"Make a Career Enquiry"},{href:`mailto:${company.hr.email}`,label:"Email HR"}]}/>
  </div>;
}

