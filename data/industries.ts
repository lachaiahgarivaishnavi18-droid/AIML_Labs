import {
  BrainCircuit, ChartNoAxesCombined, Clapperboard, Cloud, Code2, Database, Factory,
  GraduationCap, HeartPulse, Landmark, RadioTower, Server, ShoppingBag, Sprout, Truck,
  Workflow, type LucideIcon,
} from "lucide-react";
import { routes } from "./navigation";

export interface IndustryQuestion {
  question: string;
  answer: string;
}

export interface Industry {
  slug: string;
  name: string;
  icon: LucideIcon;
  image: { src: string; alt: string };
  intro: string;
  overview: string;
  challenges: readonly [string, string];
  applications: { ml: string; analytics: string; automation: string };
  value: string;
  faq: IndustryQuestion;
  services: readonly ("ai" | "data" | "cloud")[];
}

export const industryHero = {
  title: "Intelligent Technology Solutions Across Industries",
  description: "Explore how AI, machine learning, data science, analytics, and software can help different sectors understand their data and improve everyday operations.",
};

export const industries: readonly Industry[] = [
  {
    slug: "healthcare-life-sciences", name: "Healthcare & Life Sciences", icon: HeartPulse,
    image: { src: "/images/home/healthcare.webp", alt: "Healthcare professional reviewing a tablet in a clinical setting" },
    intro: "Use operational data to plan capacity and coordinate administrative workflows.",
    overview: "Care providers and life sciences teams work across scheduling, inventory, and operational systems. Connecting selected data sources can help teams understand demand and plan staffing and resources.",
    challenges: ["Appointment and resource demand can vary across locations and shifts.", "Scheduling and supply data may be recorded in separate systems."],
    applications: {
      ml: "Forecast appointment volumes from historical scheduling data to support capacity planning.",
      analytics: "Compare wait times and resource utilization across departments using authorized operational data.",
      automation: "Automate reminders and route scheduling exceptions to the staff responsible for review.",
    },
    value: "Earlier visibility into capacity pressures and fewer manual scheduling handoffs.",
    faq: { question: "Can a pilot use de-identified data?", answer: "Aggregate operational data can be a starting point when it is authorized and contains the fields needed for the pilot." },
    services: ["data", "ai"],
  },
  {
    slug: "banking-financial-services", name: "Banking & Financial Services", icon: Landmark,
    image: { src: "/images/home/finance.webp", alt: "Financial analyst working at multiple monitors" },
    intro: "Help analysts investigate unusual activity and understand risk and customer behavior.",
    overview: "Financial teams often review information across transactions, service channels, and customer systems. Shared analytical views can help reviewers see why a case was prioritized.",
    challenges: ["High transaction volumes make it difficult to prioritize cases for review.", "Different source systems can give analysts incomplete context."],
    applications: {
      ml: "Score transaction patterns to prioritize unusual activity for staff review.",
      analytics: "Compare risk indicators and service trends across periods and customer segments.",
      automation: "Route cases to a reviewer and record their decisions and follow-up actions.",
    },
    value: "More focused reviews, better visibility into risk indicators, and clearer investigation records.",
    faq: { question: "Would a fraud score make a decision about a transaction?", answer: "A proposed pilot can surface signals for qualified reviewers and record their decisions through the existing review process." },
    services: ["ai", "data"],
  },
  {
    slug: "education-e-learning", name: "Education & E-Learning", icon: GraduationCap,
    image: { src: "/images/home/education.webp", alt: "Students collaborating in a classroom" },
    intro: "Connect learning activity with progress so instructors can focus their support.",
    overview: "Schools and learning platforms can combine course activity and assessment records to understand where learners may need support, subject to the institution’s permissions.",
    challenges: ["Course activity, assessment results, and attendance often sit in different tools.", "Standard learning paths can miss differences in pace and understanding."],
    applications: {
      ml: "Suggest practice material based on previous responses, with instructor oversight.",
      analytics: "Track progress and participation by course and identify where learners may need support.",
      automation: "Connect learning platform events to instructor alerts and follow-up workflows.",
    },
    value: "Earlier instructor intervention and better visibility into how learning materials are used.",
    faq: { question: "Can analytics help identify learners who may need support?", answer: "Authorized activity and assessment records can inform indicators that educators review alongside their knowledge of each learner." },
    services: ["ai", "data"],
  },
  {
    slug: "retail-e-commerce", name: "Retail & E-Commerce", icon: ShoppingBag,
    image: { src: "/images/home/retail.webp", alt: "Retail worker preparing products and parcels" },
    intro: "Use sales and inventory data to plan stock and understand shopping patterns.",
    overview: "Retail teams balance local demand, promotions, and stock availability. Connecting sales, inventory, and browsing data can give planners a fuller view of demand across channels.",
    challenges: ["Promotion and seasonality create demand swings that simple averages can miss.", "Inventory and customer activity may be tracked separately by channel."],
    applications: {
      ml: "Forecast demand by product and store using sales, stock, and promotion history.",
      analytics: "Compare inventory health and segment purchasing patterns across sales channels.",
      automation: "Route low-stock exceptions to replenishment teams for review.",
    },
    value: "Earlier replenishment decisions and clearer visibility into what drives demand.",
    faq: { question: "Can forecasting take promotions into account?", answer: "Promotion dates and comparable sales periods can be included when records are available. Forecast ranges help planners account for uncertainty." },
    services: ["ai", "data"],
  },
  {
    slug: "manufacturing-industrial-operations", name: "Manufacturing & Industrial Operations", icon: Factory,
    image: { src: "/images/home/manufacturing.webp", alt: "Robotic arms operating on a manufacturing line" },
    intro: "Use production and equipment data to help prioritize inspections and maintenance.",
    overview: "Factories can link machine readings, maintenance logs, and production shifts to see recurring issues and conditions that merit inspection.",
    challenges: ["Unplanned interruptions can be difficult to investigate without a shared event history.", "Production and maintenance teams may use different records for the same equipment."],
    applications: {
      ml: "Flag unusual equipment readings for inspection against agreed operating baselines.",
      analytics: "Analyze downtime reasons and production trends by line, shift, and asset.",
      automation: "Send equipment alerts to maintenance workflows and capture inspection outcomes.",
    },
    value: "Better maintenance prioritization and a clearer view of production interruptions.",
    faq: { question: "What data can start a predictive maintenance pilot?", answer: "Timestamped equipment readings and maintenance records can help establish a baseline, particularly where both sources use consistent asset identifiers." },
    services: ["data", "ai"],
  },
  {
    slug: "logistics-supply-chain", name: "Logistics & Supply Chain", icon: Truck,
    image: { src: "/images/home/logistics.webp", alt: "Distribution warehouse aisle with storage racks" },
    intro: "Use order, transport, and inventory signals to plan routes and manage exceptions.",
    overview: "Logistics teams coordinate orders across facilities, carriers, and delivery windows. Combining these events helps planners identify where a shipment may need attention.",
    challenges: ["Delivery plans change with capacity, location, and service commitments.", "Milestones from carriers can arrive in different formats and at different times."],
    applications: {
      ml: "Estimate shipment volumes and likely delays from prior orders and transport events.",
      analytics: "Compare lead times, route performance, and inventory availability across locations.",
      automation: "Suggest routes within delivery and capacity constraints for dispatch review.",
    },
    value: "Earlier exception handling and better-informed transport and inventory planning.",
    faq: { question: "Can suggested routes consider delivery windows?", answer: "Delivery windows, vehicle capacity, stop duration, and operating constraints can be included and validated with dispatchers." },
    services: ["data", "cloud"],
  },
  {
    slug: "information-technology", name: "Information Technology", icon: Server,
    image: { src: "/images/industries/information-technology.webp", alt: "Engineer walking among server racks in a technology workspace" },
    intro: "Connect operational signals and automate repeatable engineering workflows.",
    overview: "IT teams can combine telemetry, deployment history, and support data to trace incidents, compare recurring issues, and plan service improvements.",
    challenges: ["Alerts from several tools may refer to the same underlying incident.", "Operational context can be scattered across logs, dashboards, and tickets."],
    applications: {
      ml: "Group similar alerts or retrieve relevant runbook entries to assist engineering review.",
      analytics: "Compare incident patterns with deployment windows and service health indicators.",
      automation: "Automate ticket routing and capture actions in existing incident workflows.",
    },
    value: "Clearer incident context and fewer repetitive handoffs between support teams.",
    faq: { question: "Could this fit into existing operations tools?", answer: "A discovery phase can identify available APIs, event streams, and permission boundaries before integrations are scoped." },
    services: ["cloud", "ai"],
  },
  {
    slug: "telecommunications", name: "Telecommunications", icon: RadioTower,
    image: { src: "/images/industries/telecommunications.webp", alt: "Telecommunications towers on an urban rooftop at dusk" },
    intro: "Use network and customer signals to investigate service issues and understand churn.",
    overview: "Network operators can analyze service quality alongside support and usage data. Connecting these views helps teams investigate disruptions and prioritize follow-up.",
    challenges: ["Service degradation can be difficult to isolate across sites and equipment.", "Customer issues are often reported through multiple support channels."],
    applications: {
      ml: "Estimate churn signals from service and support history for staff review.",
      analytics: "Compare network performance indicators by site and time to surface recurring degradation.",
      automation: "Route grouped service incidents to the appropriate network team for investigation.",
    },
    value: "Faster identification of recurring service issues and better-informed customer follow-up.",
    faq: { question: "Can performance analysis start with network telemetry alone?", answer: "Network telemetry can support an initial performance study. Churn analysis usually needs separate customer and service history with appropriate access controls." },
    services: ["data", "ai"],
  },
  {
    slug: "agriculture-agritech", name: "Agriculture & Agritech", icon: Sprout,
    image: { src: "/images/industries/agriculture.webp", alt: "Survey drone above planted crop rows" },
    intro: "Combine field and seasonal data to support yield forecasting and planning.",
    overview: "Growers and agritech teams can compare field observations with weather and historical yields. This can help them prepare for variations across locations and seasons.",
    challenges: ["Field observations vary in coverage and timing.", "Weather changes make comparisons across seasons difficult."],
    applications: {
      ml: "Estimate yield ranges from historical observations, weather data, and field conditions.",
      analytics: "Compare crop indicators and field records across locations and growing periods.",
      automation: "Bring observations into a field dashboard and flag missing or late records.",
    },
    value: "Earlier planning discussions and better visibility into differences between fields.",
    faq: { question: "How much history is needed for a yield forecast?", answer: "Useful history depends on crop, region, and available observations. A study can compare sample quality across seasons before selecting a model." },
    services: ["data", "ai"],
  },
  {
    slug: "media-entertainment", name: "Media & Entertainment", icon: Clapperboard,
    image: { src: "/images/industries/media-entertainment.webp", alt: "Editor working at monitors in a media production suite" },
    intro: "Connect audience insights with content discovery and production planning.",
    overview: "Media teams can bring together engagement data and content metadata to understand audience behavior, improve navigation, and prioritize editorial workflows.",
    challenges: ["Engagement metrics can vary across services and platforms.", "Incomplete metadata makes it harder to find and reuse content."],
    applications: {
      ml: "Suggest related content based on engagement patterns and editorial rules.",
      analytics: "Compare audience retention and discovery patterns across content or channels.",
      automation: "Queue metadata checks and route gaps to editors for review.",
    },
    value: "Better insight into content discovery and less manual metadata review.",
    faq: { question: "Can editorial teams control recommendations?", answer: "A recommendation concept can use editorial rules and allow review of suggestions before those suggestions appear to audiences." },
    services: ["ai", "cloud"],
  },
];

export function industryHref(slug: string) {
  return `${routes.industries.href}/${slug}`;
}

export const relatedIndustryServices = {
  ai: { title: "AI Solutions", icon: BrainCircuit, href: routes.ai.href, description: "Explore intelligent workflows, model evaluation, and AI applications." },
  data: { title: "Data Engineering", icon: Database, href: routes.data.href, description: "Bring fragmented information together through reliable data platforms and analytics." },
  cloud: { title: "Cloud Solutions", icon: Cloud, href: routes.cloud.href, description: "Build cloud foundations and automate software delivery." },
};

export const capabilityGroups = [
  { title: "AI & Machine Learning", icon: BrainCircuit, description: "Apply AI where patterns, search, or predictions can support an existing decision or workflow." },
  { title: "Data Science & Predictive Analytics", icon: ChartNoAxesCombined, description: "Analyze historical behavior, test hypotheses, and assess where forecasts could inform decisions." },
  { title: "Business Intelligence & Data Engineering", icon: Database, description: "Connect data sources and present defined measures that teams can use to monitor operations." },
  { title: "Cloud Solutions", icon: Cloud, description: "Plan infrastructure and deployment around operating needs, integrations, and expected use." },
  { title: "Software Development", icon: Code2, description: "Design applications and interfaces around the people and systems they need to support." },
  { title: "Business Process Automation", icon: Workflow, description: "Automate repeatable steps and send exceptions to the people responsible for review." },
] as const;

export const industryApproach = [
  { title: "Understand the Industry", description: "Map the sector context, users, and operating constraints." },
  { title: "Identify Business Challenges", description: "Choose a workflow and agree what improvement would look like." },
  { title: "Analyze Data and Requirements", description: "Assess sources, access, quality, and system requirements." },
  { title: "Design the Solution", description: "Define what the pilot should do and how it will be evaluated." },
  { title: "Develop and Test", description: "Build in increments and validate against representative scenarios." },
  { title: "Deploy and Improve", description: "Plan rollout, gather feedback, and monitor the agreed measures." },
] as const;

export const featuredIndustries = industries.filter(({ slug }) =>
  ["healthcare-life-sciences", "retail-e-commerce", "manufacturing-industrial-operations"].includes(slug),
);

export const industryGettingStartedFAQ: IndustryQuestion = { question: "How can businesses get started with AIML Labs?", answer: "Share the problem, the people affected, the systems in use, and the outcome you want. An initial discussion can help identify a useful next step." };

export const industryFAQs: readonly IndustryQuestion[] = [
  { question: "How can AI help different industries?", answer: "AI can help teams identify patterns, prioritize work, and retrieve information. Its value depends on the workflow, data, and how staff review the output." },
  { question: "Can AIML Labs develop customized industry solutions?", answer: "AIML Labs offers product engineering, AI solutions, and data engineering. Discovery helps determine the scope based on your users, systems, and requirements." },
  { question: "How can machine learning improve business operations?", answer: "A model can forecast demand or flag unusual patterns so staff can focus their attention. A pilot can compare results with the current process." },
  { question: "Can existing business data be used for analytics?", answer: "Often it can. The first step is to assess data access, completeness, consistency, and whether the records answer the business question." },
  industryGettingStartedFAQ,
];

