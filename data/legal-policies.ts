import { routes } from "./navigation";
import { policyApproval } from "./policy-status";

export interface PolicyTopic {
  id: string;
  title: string;
  paragraphs: readonly string[];
  items?: readonly string[];
  links?: readonly { label: string; href: string }[];
  contact?: boolean;
}

export interface LegalPolicy {
  label: string;
  description: string;
  status: "draft" | "approved";
  sections: readonly PolicyTopic[];
}

export const privacyPolicy: LegalPolicy = {
  label: "Privacy Policy",
  description: "A review draft describing the information handled by this website and the proposed purposes and controls for its use.",
  status: policyApproval.privacy,
  sections: [
    { id: "information-collected", title: "Information Collected", paragraphs: [
      "When you request a page, the hosting infrastructure may receive technical details such as the connection address and request time. The enquiry handlers can use a client IP supplied by a trusted gateway for rate limiting when that option is configured.",
    ] },
    { id: "form-information", title: "Information Submitted Through Forms", paragraphs: [
      "The information submitted depends on the form you choose. Examples include contact details, company or education information, enquiry text, project requirements, and information relevant to a career or internship enquiry.",
      "Quote forms can accept an image, and career or internship forms can accept a plain-text resume. Forms that ask for consent include the submitted consent response. Supply only information relevant to your request.",
    ] },
    { id: "processing-purpose", title: "Purpose of Processing", paragraphs: [
      "The proposed purposes are to receive and respond to enquiries, evaluate requests for collaboration or services, and review training, workshop, career, and internship interest. Technical request information can help detect excessive or duplicate submissions.",
    ] },
    { id: "use-of-information", title: "How Information Is Used", paragraphs: [
      "When email delivery is configured, the application forwards validated form details to the relevant configured contact, business, or HR inbox. The submitted email address is used as the reply address for follow-up.",
    ], links: [routes.contact] },
    { id: "data-sharing", title: "Data Sharing", paragraphs: [
      "Hosting and configured email providers may process information as needed to deliver the site and its forms. Company review should confirm the deployment providers, mailbox access arrangements, and any other disclosures before publication.",
    ] },
    { id: "data-retention", title: "Data Retention", paragraphs: [
      "The website forwards enquiries by email. Where the administrative database is enabled, it records submitted information, delivery status, and internal follow-up notes. Enquiry attachments are forwarded with the submission email.",
      "Confirm retention periods and deletion procedures for the enquiry database, backups, mailboxes, and hosting logs before adopting this policy.",
    ] },
    { id: "security", title: "Security Practices", paragraphs: [
      "The application validates form inputs on the server, applies submission limits, and restricts uploads by size and type. Production SMTP delivery is configured to use encrypted transport. Operational access controls and the final hosting configuration require company review.",
    ] },
    { id: "user-requests", title: "User Rights and Requests", paragraphs: [
      "You can contact AIML Labs about information you submitted or ask about access, correction, or deletion. The company should review requests against the rules and retention obligations that apply and may need to verify the requester’s identity.",
    ] },
    { id: "privacy-contact", title: "Contact Details", paragraphs: [
      "Use the business contact for website privacy enquiries. Use the HR contact for questions relating to a career or internship submission.",
    ], contact: true },
    { id: "privacy-updates", title: "Policy Updates", paragraphs: [
      "Review this document when collection, purposes, providers, or retention arrangements change. The company should record the effective date when an approved version is published.",
    ] },
  ],
};

export const termsPolicy: LegalPolicy = {
  label: "Terms and Conditions",
  description: "Draft website terms covering use, content, intellectual property, external links, and responsibility for review.",
  status: policyApproval.terms,
  sections: [
    { id: "website-use", title: "Website Usage", paragraphs: [
      "The site provides company information, learning resources, illustrative project material, and ways to submit enquiries. An enquiry or quotation request begins a discussion. Commercial commitments should be recorded in a separate agreement.",
    ] },
    { id: "intellectual-property", title: "Intellectual Property", paragraphs: [
      "Materials may be owned by AIML Labs or provided by other rights holders. Use and redistribution should follow any stated licence and required permissions. Company review should confirm ownership and the terms for reuse before publication.",
    ] },
    { id: "user-responsibilities", title: "User Responsibilities", paragraphs: [
      "Provide accurate enquiry information, submit material you are authorized to share, and use the site without disrupting other users or attempting to bypass its controls.",
    ] },
    { id: "content-accuracy", title: "Content Accuracy", paragraphs: [
      "Some site content is labeled as a draft, demonstration, or example. For decisions that depend on current availability, project details, or commercial terms, confirm the information with the company.",
    ] },
    { id: "third-party-links", title: "Third-Party Links", paragraphs: [
      "External links may point to resources provided by other organizations. Review each destination’s terms and privacy information before relying on its content or submitting information.",
    ] },
    { id: "liability", title: "Limitation of Liability", paragraphs: [
      "Proposed clause for legal review: the website provides general information. Any limits on responsibility for relying on it or for interruptions and external content must be defined in approved terms and remain subject to applicable rules and any separate written agreement.",
    ] },
    { id: "changes-to-terms", title: "Changes to Terms", paragraphs: [
      "The company should record the effective date and describe significant changes when it publishes an approved revision.",
    ] },
    { id: "terms-contact", title: "Contact Information", paragraphs: [
      "Contact the business team for questions about website usage, permissions, or commercial discussions.",
    ], contact: true },
  ],
};

export const cookiePolicy: LegalPolicy = {
  label: "Cookie Policy",
  description: "A review draft explaining cookie categories, the current website implementation, and ways to manage browser settings.",
  status: policyApproval.cookies,
  sections: [
    { id: "essential-cookies", title: "Essential Cookies", paragraphs: [
      "Essential cookies can support a feature such as remembering a sign-in session. The administration area uses an essential cookie to maintain administrator sign-in. Check the deployed hosting and gateway settings for any additional cookies before approving this policy.",
    ] },
    { id: "analytics-cookies", title: "Analytics and Advertising Cookies", paragraphs: [
      "The reviewed website code includes no analytics or advertising cookie integrations. Review the policy and confirm which controls are appropriate before adding either type of service.",
    ] },
    { id: "preference-cookies", title: "Preference Cookies", paragraphs: [
      "Preference cookies can remember a choice across visits, such as language or display settings. The reviewed application does not store these preferences in cookies.",
    ] },
    { id: "third-party-cookies", title: "Third-Party Cookies", paragraphs: [
      "The site links to some external services. When you follow a link, the destination may use its own cookies under its own policy. Confirm any cookies introduced by hosting services or future embedded content before publishing an inventory.",
    ] },
    { id: "manage-cookies", title: "Managing Cookies", paragraphs: [
      "Use your browser settings to view, block, or remove cookies. Choices are generally managed per browser and device. Blocking a cookie can affect features on a site that relies on it.",
    ], links: [{ label: "Browser Cookie Guidance", href: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies" }, routes.privacy] },
  ],
};
