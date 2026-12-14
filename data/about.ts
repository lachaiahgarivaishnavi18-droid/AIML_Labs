import {
  BarChart3, BookOpen, BrainCircuit, ChartNoAxesCombined, Cloud, Code2, Compass,
  Database, Gauge, Handshake, Lightbulb, ScanSearch, ShieldCheck, Sparkles, Target,
  Telescope, Users, Workflow, type LucideIcon,
} from "lucide-react";
import { company } from "@/data/company";

export interface AboutFeature {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface Milestone {
  title: string;
  description: string;
  date?: string;
}

export interface CompanyProfile {
  name: string;
  designation: string;
  biography: string;
  expertise?: readonly string[];
  responsibilities?: readonly string[];
  image?: string;
  background?: string;
  linkedIn?: `https://www.linkedin.com/${string}`;
  contact?: `mailto:${string}`;
}

export const about = {
  title: "About AIML Labs",
  description: "Driving innovation through Artificial Intelligence, Machine Learning, Data Science, and technology-driven solutions.",
  overview: [
    `${company.name} is a technology and product engineering company that brings together strategy, design, and software development. We help businesses turn operational needs into digital products, data platforms, and AI-enabled workflows.`,
    "Our work starts with the business problem and the people who will use the solution. From discovery through delivery, we use that context to guide architecture, implementation, and how the team measures and improves the result.",
  ],
  focus: ["AI & data engineering", "Digital product development", "Cloud & delivery"],
  direction: [
    { title: "Our Mission", icon: Compass, description: "Help organizations solve business problems with practical technology and better use of data. Build systems their teams can use, maintain, and improve." },
    { title: "Our Vision", icon: Telescope, description: "Make intelligent technology a dependable part of how organizations work, make decisions, and develop new products and services." },
  ],
} as const;

export const milestones: readonly Milestone[] = [
  { date: company.incorporatedOn, title: "Company incorporation", description: `${company.name} was incorporated.` },
  // Replace this entry or add dated milestones when approved for public display.
  { title: "Additional milestones pending", description: "Further milestones will be added after verification." },
];

export const values: readonly AboutFeature[] = [
  { icon: Lightbulb, title: "Innovation", description: "Test emerging ideas against real problems and adopt them when they offer practical value." },
  { icon: ShieldCheck, title: "Integrity", description: "Communicate scope, trade-offs, and progress plainly so teams can make informed decisions." },
  { icon: Target, title: "Excellence", description: "Pay attention to reliability, usability, and maintainability throughout delivery." },
  { icon: Users, title: "Collaboration", description: "Bring business, design, and engineering perspectives together when decisions are made." },
  { icon: Handshake, title: "Customer Focus", description: "Let user needs and business priorities guide what gets built and how it is evaluated." },
  { icon: BookOpen, title: "Continuous Learning", description: "Apply feedback and lessons from delivery to improve the next iteration." },
];

export const expertise: readonly AboutFeature[] = [
  { icon: Sparkles, title: "Artificial Intelligence", description: "AI applications for knowledge workflows and business automation." },
  { icon: BrainCircuit, title: "Machine Learning", description: "Model training, evaluation, deployment, and monitoring." },
  { icon: ScanSearch, title: "Data Science", description: "Applied research and predictive methods to investigate business questions." },
  { icon: ChartNoAxesCombined, title: "Data Analytics", description: "Analysis of operational data to inform business decisions." },
  { icon: Database, title: "Big Data", description: "Data engineering and platforms that bring multiple sources together." },
  { icon: BarChart3, title: "Data Visualization", description: "Communicate analytical findings through clear product interfaces." },
  { icon: Code2, title: "Software Development", description: "Design and development of digital products from discovery through production." },
  { icon: Cloud, title: "Cloud Technology", description: "Cloud architecture and automated delivery workflows." },
];

export const approach: readonly AboutFeature[] = [
  { icon: Workflow, title: "Technology-driven approach", description: "Match the architecture and tools to the data, users, and operating environment." },
  { icon: Target, title: "Practical solutions", description: "Frame work around a clear business need and validate it in the intended workflow." },
  { icon: ShieldCheck, title: "Quality-focused development", description: "Build validation, accessibility, and maintainability into delivery." },
  { icon: Users, title: "Collaborative working", description: "Align priorities and review progress with the people who will use and operate the solution." },
  { icon: Lightbulb, title: "Continuous innovation", description: "Use feedback to improve existing systems and assess new methods against practical needs." },
  { icon: Gauge, title: "Scalable solutions", description: "Plan for performance and operating needs as usage, data, and requirements grow." },
];

export const teamProfiles: readonly CompanyProfile[] = [];
export const leadershipProfiles: readonly CompanyProfile[] = [];
