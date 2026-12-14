import { company } from "./company";
import { routes } from "./navigation";

export interface ResourceFAQ {
  question: string;
  answer: string;
  link?: { label: string; href: string };
}
export interface FAQCategory {
  id: string;
  title: string;
  questions: readonly ResourceFAQ[];
}
export const faqCategories: readonly FAQCategory[] = [
  { id: "company", title: "Company Information", questions: [
    { question: "What does AIML Labs do?", answer: "AIML Labs works across AI, data engineering, product development, and cloud technology.", link: routes.about },
    { question: "When was AIML Labs incorporated?", answer: `${company.name} was incorporated on 26 March 2022.` },
  ] },
  { id: "services", title: "Services", questions: [
    { question: "Where can I explore technology services?", answer: "Start with the Services navigation and review how the technology could fit your team's workflow.", link: routes.services },
    { question: "Can I discuss an existing system?", answer: "Yes. Share the systems involved, the workflow you want to improve, and any known constraints.", link: routes.contact },
  ] },
  { id: "projects", title: "Projects", questions: [
    { question: "What do the project demonstrations show?", answer: "They illustrate possible approaches, technology choices, and design considerations using sample scenarios.", link: routes.projects },
    { question: "Where can I read the challenge and implementation approach?", answer: "The Case Studies section links to illustrative examples and their proposed solutions.", link: routes.studies },
  ] },
  { id: "training", title: "Training", questions: [
    { question: "How can I enquire about a training topic?", answer: "Use the training form to share your subject of interest and what you would like to learn.", link: routes.training },
    { question: "Where can I confirm dates and fees?", answer: "Ask HR about confirmed availability, dates, fees, and delivery formats. The catalog labels proposed programs.", link: routes.training },
  ] },
  { id: "internships", title: "Internships", questions: [
    { question: "How can I express interest in an internship?", answer: "You can share your background and preferred domain for future consideration using the Internship Interest Form.", link: routes.internships },
    { question: "What resume format does the form accept?", answer: "Attach a UTF-8 plain-text (.txt) resume up to 256 KB.", link: routes.internships },
  ] },
  { id: "careers", title: "Careers", questions: [
    { question: "Where can I find published openings?", answer: "The Careers page shows confirmed openings when available and includes a general profile form for future opportunities.", link: routes.careers },
    { question: "Who handles career enquiries?", answer: "The HR team handles career enquiries.", link: { label: "Email HR", href: `mailto:${company.hr.email}` } },
  ] },
  { id: "business", title: "Business Enquiries", questions: [
    { question: "How do I request a quote?", answer: "Use Get a Quote to describe the project, service, and priorities. A budget range and timeline are optional.", link: routes.quote },
    { question: "How can I reach the business team directly?", answer: "Use the verified email and phone links on the Contact Us page.", link: routes.contact },
  ] },
  { id: "technology", title: "Technology", questions: [
    { question: "How should I choose a technology stack?", answer: "Start with the task, data, integrations, operating needs, and the people who will maintain the system.", link: routes.knowledge },
    { question: "What should I prepare for an AI discussion?", answer: "Describe the decision or workflow, which examples are available, and what matters when you evaluate the result.", link: routes.contact },
  ] },
];
