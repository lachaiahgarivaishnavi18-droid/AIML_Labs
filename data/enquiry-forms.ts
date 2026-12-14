import { budgetOptions, businessEnquiryFields, partnershipFields, proposalRequestFields, timelineOptions } from "./business-forms";
import { careerFields, internshipFields, trainingEnquiryFields, workshopEnquiryFields } from "./learning-forms";

export type EnquiryKind = "contact" | "quote" | "training-enquiry" | "internship-application" | "career-application" | "workshop-enquiry" | "partnership-enquiry" | "business-enquiry" | "proposal-request";
export type FieldErrors = Record<string, string>;
export type EnquiryResponse =
  | { ok: true }
  | { ok: false; message: string; errors?: FieldErrors };

export interface EnquiryField {
  name: string;
  label: string;
  type?: "email" | "tel" | "url" | "textarea" | "select" | "checkbox";
  options?: readonly string[];
  required?: boolean;
  maxLength?: number;
  autoComplete?: string;
  wide?: boolean;
}

export const careerEnquiry = "Career Enquiry";

export const contactFields: readonly EnquiryField[] = [
  { name: "fullName", label: "Full Name", required: true, maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Email Address", type: "email", required: true, maxLength: 254, autoComplete: "email" },
  { name: "phone", label: "Phone Number", type: "tel", maxLength: 32, autoComplete: "tel" },
  { name: "company", label: "Company Name", maxLength: 120, autoComplete: "organization" },
  { name: "enquiryType", label: "Enquiry Type", type: "select", required: true, wide: true,
    options: ["General Enquiry", "Business Enquiry", "Service Enquiry", "Project Discussion", "Training Enquiry", careerEnquiry, "Other"] },
  { name: "subject", label: "Subject", required: true, maxLength: 150, wide: true },
  { name: "message", label: "Message", type: "textarea", required: true, maxLength: 4000, wide: true },
];

const quotePersonalFields: readonly EnquiryField[] = [
  { name: "fullName", label: "Full Name", required: true, maxLength: 100, autoComplete: "name" },
  { name: "email", label: "Business Email", type: "email", required: true, maxLength: 254, autoComplete: "email" },
  { name: "phone", label: "Phone Number", type: "tel", required: true, maxLength: 32, autoComplete: "tel" },
  { name: "company", label: "Company Name", maxLength: 120, autoComplete: "organization" },
  { name: "jobRole", label: "Job Role", maxLength: 100, autoComplete: "organization-title" },
];

const quoteProjectFields: readonly EnquiryField[] = [
  { name: "service", label: "Service Required", type: "select", required: true, options: [
    "Artificial Intelligence", "Machine Learning", "Data Science", "Data Analytics", "Big Data Engineering",
    "Software Development", "Web Application Development", "Cloud Solutions", "Business Automation", "Other",
  ] },
  { name: "title", label: "Project Title", required: true, maxLength: 150 },
  { name: "description", label: "Project Description", type: "textarea", required: true, maxLength: 4000, wide: true },
  { name: "budget", label: "Indicative Budget (INR)", type: "select", options: budgetOptions },
  { name: "timeline", label: "Expected Timeline", type: "select", options: timelineOptions },
  { name: "contactMethod", label: "Preferred Contact Method", type: "select", required: true, options: ["Email", "Phone"] },
];

const quoteAdditionalFields: readonly EnquiryField[] = [
  { name: "additional", label: "Additional Requirements", type: "textarea", maxLength: 2000, wide: true },
  { name: "consent", label: "Privacy consent", type: "checkbox", required: true, wide: true },
];

export const quoteFieldGroups = [
  { title: "Personal Information", fields: quotePersonalFields },
  { title: "Project Information", fields: quoteProjectFields },
  { title: "Additional Information", fields: quoteAdditionalFields },
] as const;

export const enquiryFields: Record<EnquiryKind, readonly EnquiryField[]> = {
  contact: contactFields,
  quote: quoteFieldGroups.flatMap(({ fields }) => fields),
  "training-enquiry": trainingEnquiryFields,
  "internship-application": internshipFields,
  "career-application": careerFields,
  "workshop-enquiry": workshopEnquiryFields,
  "partnership-enquiry": partnershipFields,
  "business-enquiry": businessEnquiryFields,
  "proposal-request": proposalRequestFields,
};

export interface AttachmentRule {
  format: "image" | "resume";
  required: boolean;
  limit: number;
  accept: string;
  label: string;
  hint: string;
  invalidContent: string;
}

const resumeRule: AttachmentRule = {
  format: "resume", required: true, limit: 256 * 1024, accept: ".txt,text/plain",
  label: "Resume", hint: "One UTF-8 plain-text resume (.txt), up to 256 KB.",
  invalidContent: "Choose a valid UTF-8 plain-text resume.",
};

export const attachmentRules: Partial<Record<EnquiryKind, AttachmentRule>> = {
  quote: {
    format: "image", required: false, limit: 3 * 1024 * 1024, accept: "image/jpeg,image/png",
    label: "Attachment", hint: "One PNG or JPEG image, up to 3 MB and 12 megapixels.",
    invalidContent: "This image could not be accepted. Choose a valid PNG or JPEG (up to 12 megapixels).",
  },
  "internship-application": resumeRule,
  "career-application": resumeRule,
};
