import type { EnquiryField } from "./enquiry-forms";
import { internshipDomains } from "./internships";
import { trainingPrograms } from "./training";
import { workshopTopics } from "./workshops";

const personal = [
  { name: "fullName", label: "Full Name", required: true, maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Email", type: "email", required: true, maxLength: 254, autoComplete: "email" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, maxLength: 32, autoComplete: "tel" },
] as const satisfies readonly EnquiryField[];

const consent = { name: "consent", label: "Privacy consent", type: "checkbox", required: true, wide: true } as const;

export const internshipFields: readonly EnquiryField[] = [
  ...personal,
  { name: "institution", label: "College or University", required: true, maxLength: 150 },
  { name: "degree", label: "Degree or Course", required: true, maxLength: 120 },
  { name: "studyYear", label: "Current Year of Study", type: "select", required: true,
    options: ["Year 1", "Year 2", "Year 3", "Year 4", "Year 5 or later", "Recently graduated", "Other"] },
  { name: "domain", label: "Preferred Internship Domain", type: "select", required: true, options: internshipDomains.map(({ title }) => title) },
  { name: "skills", label: "Skills", type: "textarea", required: true, maxLength: 1000, wide: true },
  { name: "introduction", label: "Short Introduction", type: "textarea", required: true, maxLength: 2000, wide: true },
  consent,
];

export const careerFields: readonly EnquiryField[] = [
  ...personal,
  { name: "position", label: "Position of Interest", required: true, maxLength: 150 },
  { name: "experience", label: "Experience Level", type: "select", required: true,
    options: ["Student or recent graduate", "Less than 2 years", "2–5 years", "More than 5 years"] },
  { name: "skills", label: "Technical Skills", type: "textarea", required: true, maxLength: 1000, wide: true },
  { name: "linkedin", label: "LinkedIn Profile", type: "url", maxLength: 500 },
  { name: "portfolio", label: "Portfolio or GitHub URL", type: "url", maxLength: 500 },
  { name: "coverLetter", label: "Cover Letter", type: "textarea", maxLength: 3000, wide: true },
  consent,
];

function topicFields(label: string, options: readonly string[]): readonly EnquiryField[] {
  return [
    ...personal,
    { name: "topic", label, type: "select", required: true, options: [...options, "Other or unsure"] },
    { name: "message", label: "What would you like to learn?", type: "textarea", required: true, maxLength: 2000, wide: true },
    consent,
  ];
}

export const trainingEnquiryFields = topicFields("Program of Interest", trainingPrograms.map(({ title }) => title));
export const workshopEnquiryFields = topicFields("Workshop Topic", workshopTopics.map(({ title }) => title));
