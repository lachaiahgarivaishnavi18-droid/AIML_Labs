import type { EnquiryField } from "./enquiry-forms";
import { engagementModels, partnershipCategories } from "./business";

export const budgetOptions = ["Below ₹1 lakh", "₹1 lakh to under ₹5 lakh", "₹5 lakh to under ₹15 lakh", "₹15 lakh or more", "Not decided"] as const;
export const timelineOptions = ["Within a month", "1–3 months", "3–6 months", "More than 6 months", "Flexible"] as const;

const organizationContact = [
  { name: "fullName", label: "Full Name", required: true, maxLength: 100, autoComplete: "name" },
  { name: "company", label: "Company or Organization", required: true, maxLength: 150, autoComplete: "organization" },
  { name: "email", label: "Business Email", type: "email", required: true, maxLength: 254, autoComplete: "email" },
  { name: "phone", label: "Phone", type: "tel", maxLength: 32, autoComplete: "tel" },
  { name: "website", label: "Organization Website", type: "url", maxLength: 500, autoComplete: "url" },
] as const satisfies readonly EnquiryField[];

const consent = { name: "consent", label: "Privacy consent", type: "checkbox", required: true, wide: true } as const;

export const partnershipFields: readonly EnquiryField[] = [
  ...organizationContact,
  { name: "partnershipType", label: "Partnership Type", type: "select", required: true,
    options: [...partnershipCategories.map(({ title }) => title), "Other or unsure"] },
  { name: "message", label: "Message", type: "textarea", required: true, maxLength: 3000, wide: true },
  consent,
];

export const businessEnquiryFields: readonly EnquiryField[] = [
  ...organizationContact,
  { name: "serviceInterest", label: "Service of Interest", type: "select", required: true, options: [
    "Artificial Intelligence or Machine Learning", "Data Engineering or Analytics", "Software Development",
    "Cloud Technology", "Training", "Other or unsure",
  ] },
  { name: "engagementModel", label: "Engagement Model", type: "select", options: engagementModels.map(({ title }) => title) },
  { name: "requirements", label: "Project Requirements", type: "textarea", required: true, maxLength: 4000, wide: true },
  consent,
];

export const proposalRequestFields: readonly EnquiryField[] = [
  ...organizationContact,
  { name: "services", label: "Required Services", type: "textarea", required: true, maxLength: 1200, wide: true },
  { name: "scope", label: "Project Scope", type: "textarea", required: true, maxLength: 4000, wide: true },
  { name: "budget", label: "Indicative Budget Range (INR)", type: "select", options: budgetOptions },
  { name: "timeline", label: "Expected Timeline", type: "select", options: timelineOptions },
  { name: "additional", label: "Additional Requirements", type: "textarea", maxLength: 2000, wide: true },
  consent,
];
