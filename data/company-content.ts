import { BookOpen, Braces, ChartNoAxesCombined, Handshake, Lightbulb, RefreshCw, Settings2, ShieldCheck, Target, Users } from "lucide-react";
import { about, type AboutFeature } from "./about";
import { routes } from "./navigation";

interface CompanyDirectionContent {
  status: "draft" | "approved";
  statements: typeof about.direction | readonly { title: string; description: string; icon: AboutFeature["icon"] }[];
  philosophy: string;
}

export const directionContent: CompanyDirectionContent = {
  status: "draft",
  statements: about.direction,
  philosophy: "Start with the problem and the people who experience it. Choose technology that fits the work, test assumptions early, and use feedback to guide each improvement.",
};

export const cultureContent: { status: "draft" | "approved"; principles: readonly AboutFeature[] } = {
  status: "draft",
  principles: [
    { title: "Innovation", icon: Lightbulb, description: "Explore ideas by testing them against a practical problem and a clear definition of value." },
    { title: "Collaboration", icon: Users, description: "Invite business, design, and engineering perspectives early, while decisions can still be changed." },
    { title: "Continuous Learning", icon: BookOpen, description: "Make time to reflect on what worked, what changed, and what the next iteration could improve." },
    { title: "Technical Excellence", icon: Braces, description: "Treat testing, accessibility, documentation, and maintainability as part of delivery." },
    { title: "Responsibility", icon: ShieldCheck, description: "Consider the people affected by a solution and make ownership, limitations, and trade-offs clear." },
    { title: "Knowledge Sharing", icon: Handshake, description: "Record useful decisions and share what others need to understand, operate, and improve the work." },
  ],
};

export const companyHighlights: readonly AboutFeature[] = [
  { title: "Technology-Focused Approach", icon: Braces, description: "Choose tools and architecture around the workflow, available data, and systems already in use." },
  { title: "Data-Driven Problem Solving", icon: ChartNoAxesCombined, description: "Define the decision to support and check which records can provide reliable evidence." },
  { title: "Customized Solutions", icon: Settings2, description: "Use discovery to account for existing integrations, user needs, and operational constraints." },
  { title: "Practical Development", icon: Target, description: "Start with a deliverable teams can test, assess its fit, and plan the next increment from what they learn." },
  { title: "Continuous Improvement", icon: RefreshCw, description: "Use feedback and operating evidence to decide what to change after delivery." },
];

export interface ApprovedLeadershipMessage {
  quote: string;
  author: string;
  designation: string;
}

export interface CompanyPublication {
  leadershipMessage?: ApprovedLeadershipMessage;
  profilePdf?: `/downloads/${string}.pdf`;
}

// Add the approved leadership message or public PDF path when available.
export const companyPublication: CompanyPublication = {};

export const companyServiceAreas = [
  { label: "AI & Machine Learning", href: routes.ai.href },
  { label: "Data Engineering & Analytics", href: routes.data.href },
  { label: "Software & Product Development", href: routes.services.href },
  { label: "Cloud & Technology Delivery", href: routes.cloud.href },
] as const;
