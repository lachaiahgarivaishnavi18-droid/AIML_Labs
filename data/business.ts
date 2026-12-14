export const partnershipCategories = [
  { title: "Technology Collaboration", description: "Explore how complementary tools or engineering expertise could support a shared initiative." },
  { title: "Delivery Collaboration", description: "Discuss a project that would benefit from a clear division of delivery responsibilities." },
  { title: "Learning and Training Collaboration", description: "Explore a training or workshop idea around an agreed audience and learning objective." },
] as const;

export interface ApprovedPartner {
  name: string;
  category: (typeof partnershipCategories)[number]["title"];
  description: string;
  website?: `https://${string}`;
  approvedLogo?: { src: `/${string}`; alt: string };
}

export interface ApprovedTestimonial {
  quote: string;
  name: string;
  organization: string;
  designation?: string;
  approvedImage?: { src: `/${string}`; alt: string };
}

// Add records and media only when the company has documented permission to publish them.
export const approvedPartners: readonly ApprovedPartner[] = [];
export const approvedTestimonials: readonly ApprovedTestimonial[] = [];

export interface EngagementModel {
  title: string;
  overview: string;
  suitableFor: string;
  workflow: readonly string[];
}

export const engagementModels: readonly EngagementModel[] = [
  {
    title: "Project-Based Engagement",
    overview: "Define a bounded deliverable and plan delivery around agreed milestones.",
    suitableFor: "A prototype, pilot, integration, or application with a clear business objective.",
    workflow: ["Define scope, success criteria, and constraints.", "Plan delivery and review work at agreed checkpoints.", "Validate the deliverable and agree on handover."],
  },
  {
    title: "Dedicated Development Support",
    overview: "Plan ongoing engineering support around an existing product or roadmap.",
    suitableFor: "Teams that need continuity across releases or additional capacity for a defined backlog.",
    workflow: ["Agree on responsibilities, access, and working cadence.", "Prioritize the backlog and deliver in increments.", "Review work and adjust priorities as needs change."],
  },
  {
    title: "Consulting Engagement",
    overview: "Examine a decision or problem and document the practical options.",
    suitableFor: "Discovery, architecture planning, or assessing whether an AI or data initiative is viable.",
    workflow: ["Document the decision, current state, and assumptions.", "Review technical options and trade-offs.", "Present findings and agree on next steps."],
  },
  {
    title: "Training Engagement",
    overview: "Shape a learning activity around the needs and experience of a group.",
    suitableFor: "Organizations with a specific technical learning goal and an identified audience.",
    workflow: ["Identify participants and desired learning outcomes.", "Discuss content, format, and practical exercises.", "Confirm availability and how feedback would be collected."],
  },
  {
    title: "Customized Collaboration",
    overview: "Combine discovery, delivery, and knowledge transfer where a single model does not fit.",
    suitableFor: "Initiatives that span experimentation, product delivery, and coordination across teams.",
    workflow: ["Identify the teams, dependencies, and shared objective.", "Define responsibilities, phases, and decision points.", "Review progress and adapt the plan as priorities become clearer."],
  },
];
