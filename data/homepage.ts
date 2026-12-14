import { Activity, BarChart3, Blocks, BrainCircuit, Cloud, Code2, Database, Gauge, Lightbulb, ScanSearch, ShieldCheck, Target, Users } from "lucide-react";
import { routes } from "./navigation";

export const hero = {
  titleLines: ["Applied AI research", "and production-grade", "intelligent systems"],
  description: "A product studio combining strategy, experience design, and dependable engineering. We connect business context, user needs, and technical reality in one coherent delivery model.",
} as const;

export const services = [
  { icon: BrainCircuit, title: "Artificial Intelligence & Machine Learning", description: "Build and evaluate models for intelligent automation, computer vision, and enterprise knowledge workflows.", href: routes.ai.href },
  { icon: Activity, title: "Data Science & Analytics", description: "Explore patterns in business data and use analytical models to inform operational decisions.", href: routes.services.href },
  { icon: Database, title: "Big Data Engineering", description: "Build data platforms and pipelines that bring information from multiple sources into a usable foundation.", href: routes.data.href },
  { icon: BarChart3, title: "Data Visualization & Business Intelligence", description: "Present analytical findings in clear interfaces that help teams understand and act on business data.", href: routes.services.href },
  { icon: Code2, title: "Software & Application Development", description: "Design and engineer digital products and applications, from discovery through production.", href: routes.services.href },
  { icon: Cloud, title: "Cloud Computing & Solutions", description: "Build cloud foundations and automate deployments to support dependable software delivery.", href: routes.cloud.href },
] as const;

export const principles = [
  { icon: Blocks, title: "Technology-driven approach", description: "Select the architecture and tools based on the problem, constraints, and operating environment." },
  { icon: Users, title: "Skilled technical expertise", description: "Bring product strategy, design, data, and engineering into the same delivery process." },
  { icon: ShieldCheck, title: "Quality-focused development", description: "Plan for validation, accessibility, and maintainability as part of development." },
  { icon: Target, title: "Client-centric solutions", description: "Use business requirements and user feedback to guide decisions throughout the project." },
  { icon: Lightbulb, title: "Continuous innovation", description: "Evaluate emerging techniques against practical workflows and measurable needs." },
  { icon: Gauge, title: "Scalable solutions", description: "Consider performance and operational needs early so systems can grow with demand." },
] as const;

export const industries = [
  { title: "Healthcare", image: "healthcare", description: "Explore data integration and visibility into operational workflows." },
  { title: "Banking & Finance", image: "finance", description: "Explore anomaly detection, reporting, and risk workflows." },
  { title: "Education", image: "education", description: "Explore learning platforms, student support, and progress analytics." },
  { title: "Retail & E-commerce", image: "retail", description: "Explore demand insights, inventory planning, and digital commerce." },
  { title: "Manufacturing", image: "manufacturing", description: "Explore inspection, production monitoring, and quality workflows." },
  { title: "Logistics", image: "logistics", description: "Explore shipment visibility, network planning, and exception tracking." },
] as const;

export const technologyGroups = [
  { title: "Programming", icon: Code2, tools: ["Python", "Node.js"] },
  { title: "AI & Machine Learning", icon: BrainCircuit, tools: ["PyTorch", "OpenAI"] },
  { title: "Data Platforms", icon: Database, tools: ["Databricks", "Snowflake"] },
  { title: "Cloud Computing", icon: Cloud, tools: ["AWS", "Azure", "Google Cloud"] },
] as const;

export const process = [
  { icon: ScanSearch, title: "Understand Business Requirements", description: "Clarify the problem, users, data sources, constraints, and how success will be measured." },
  { icon: Target, title: "Plan the Solution", description: "Define the scope, architecture, and delivery plan with the people who will use and operate the solution." },
  { icon: Code2, title: "Develop & Implement", description: "Build in focused increments and validate the system against agreed requirements." },
  { icon: Gauge, title: "Deliver & Improve", description: "Support rollout, monitor performance, and use feedback to guide improvements." },
] as const;

export const projects = [
  {
    title: "Anomaly Review Workbench", category: "Risk intelligence", image: "anomaly",
    description: "A dashboard concept for reviewing unusual events in an operational data stream.",
    details: "The demonstration uses synthetic transactions. It shows how a reviewer could compare flagged events, see why they were prioritized, and record the outcome of an investigation.",
  },
  {
    title: "Enterprise Knowledge Assistant", category: "Applied AI", image: "knowledge",
    description: "A search and question-answering concept grounded in a sample document library.",
    details: "The demonstration retrieves passages from sample documents and shows the source alongside each answer. It illustrates how a system can make gaps in its evidence visible to a reviewer.",
  },
  {
    title: "Inventory Demand Planner", category: "Predictive analytics", image: "inventory",
    description: "A planning concept that compares forecasts with stock levels across locations.",
    details: "Using a fictional inventory dataset, the demonstration compares demand estimates with stock on hand and shows forecast ranges that planners can use to discuss replenishment.",
  },
] as const;

export const articles = [
  {
    title: "What to validate before deploying an AI model", image: "model", draftDate: "2026-12-14",
    description: "A checklist for deciding whether a model is ready for the workflow it will support.",
    details: "Start with representative examples and a baseline that reflects how the work is done today. Measure the errors that matter most to users, then define which results should trigger human review. Agree on monitoring and rollback before deploying.",
  },
  {
    title: "Designing data pipelines for reliable analytics", image: "pipeline", draftDate: "2026-12-14",
    description: "How data contracts and quality checks can make reporting easier to trust.",
    details: "Document the owner, update frequency, and expected shape of each source. Validate inputs early, retain enough context to replay a failed run, and alert downstream teams when fresh data is unavailable. Test what happens when a source changes.",
  },
  {
    title: "Choosing metrics for decision-ready dashboards", image: "dashboard", draftDate: "2026-12-14",
    description: "Start with the user’s decision and define the measures that support it.",
    details: "Ask what users do when a measure moves and how often they need it refreshed. Publish how the measure is calculated, show its reporting period, and add enough context for users to distinguish a real change from normal variation.",
  },
] as const;

