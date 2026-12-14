import type { ResourceFAQ } from "./faqs";
import { routes } from "./navigation";
import type { portfolioProjects } from "./projects";

export interface TechnologyTopic {
  title: string;
  description: string;
  example?: string;
}

export interface TechnologyFlow {
  title: string;
  caption: string;
  steps: readonly TechnologyTopic[];
}

interface TopicSection {
  title: string;
  topics: readonly TechnologyTopic[];
}

export interface TechnologyPageContent {
  label: string;
  title: string;
  description: string;
  overview: string;
  sections: readonly TopicSection[];
  flow?: TechnologyFlow;
  related: readonly { label: string; href: string }[];
  projects: readonly (typeof portfolioProjects)[number]["slug"][];
  questions: readonly ResourceFAQ[];
  source?: { label: string; href: string };
}

export const artificialIntelligence: TechnologyPageContent = {
  label: "Artificial Intelligence",
  title: "Artificial Intelligence for Business Workflows",
  description: "Explore AI approaches for understanding language, interpreting images, forecasting outcomes, and assisting people with repetitive work.",
  overview: "An AI system can apply rules, learn patterns from examples, or combine both. Start by identifying the task, the evidence needed to evaluate it, and who will review uncertain outputs.",
  sections: [
    { title: "Types of AI", topics: [
      { title: "Rules-Based Systems", description: "Follow explicit conditions that are practical when decisions can be described with stable rules.", example: "Route requests based on a submitted category and known business rules." },
      { title: "Predictive AI", description: "Use historical observations to estimate a future value or the likelihood of an outcome.", example: "Estimate the number of orders likely to arrive during a planning period." },
      { title: "Generative AI", description: "Produce content such as text or images from learned patterns. Evaluation should check for unsupported outputs.", example: "Draft a summary for a reviewer who can inspect the source material." },
    ] },
    { title: "Illustrative Business Applications", topics: [
      { title: "Intelligent Automation", description: "Combine repeatable rules or model outputs with review steps at points where judgment is needed.", example: "Group similar enquiries and suggest an assignment for a team member to confirm." },
      { title: "Natural Language Processing", description: "Process language for tasks such as classification, retrieval, and summarization.", example: "Show relevant sections of a document alongside an answer draft." },
      { title: "Computer Vision", description: "Analyze images or video within the conditions represented in an evaluation dataset.", example: "Flag unusual images of parts in a controlled inspection setup." },
      { title: "Predictive Applications", description: "Use estimates to inform planning and express uncertainty alongside predictions.", example: "Compare demand estimates by location and flag unusually uncertain periods." },
    ] },
  ],
  related: [routes.services, routes.ml, routes.data],
  projects: ["e-commerce-recommendation-system", "customer-churn-prediction"],
  questions: [
    { question: "How can I choose a candidate AI workflow?", answer: "Start with a recurring task and an observable output. Identify the existing baseline, representative inputs, and a clear way to review errors." },
    { question: "What should a pilot measure?", answer: "Measure how outputs compare with an agreed baseline, which cases need review, and what happens when required information is missing." },
  ],
};

export const machineLearning: TechnologyPageContent = {
  label: "Machine Learning",
  title: "Machine Learning for Predictive Decisions",
  description: "Learn how models use examples to classify records, estimate numerical outcomes, and surface patterns.",
  overview: "Machine learning fits a model to examples so it can perform a task on new inputs. The model's usefulness depends on the quality of the available records and how closely evaluation matches future use.",
  sections: [
    { title: "Learning Approaches", topics: [
      { title: "Supervised Learning", description: "Train with examples that include known outcomes.", example: "Use sample retention records labeled with the eventual outcome." },
      { title: "Unsupervised Learning", description: "Explore structure in data without preassigned outcome labels.", example: "Investigate groups of records that have similar usage patterns." },
    ] },
    { title: "Modeling and Evaluation", topics: [
      { title: "Classification", description: "Estimate a category or its probability.", example: "Flag records that may need review." },
      { title: "Regression", description: "Predict a number from relevant inputs.", example: "Estimate traffic volume from past observations and weather." },
      { title: "Clustering", description: "Group observations using a defined measure of similarity, then assess how meaningful the groups are.", example: "Explore common patterns in sample transaction history." },
      { title: "Model Evaluation", description: "Compare performance on representative held-out records with a simple baseline. Choose measures that reflect the task and review errors by group and operating condition." },
    ] },
  ],
  flow: { title: "Example Model Evaluation Workflow", caption: "Illustrative workflow using sample data.", steps: [
    { title: "Prepare Examples", description: "Define the target and document inputs." },
    { title: "Separate Data", description: "Reserve representative records for evaluation." },
    { title: "Train a Baseline", description: "Fit a simple model for comparison." },
    { title: "Test and Review", description: "Compare results and inspect failures." },
  ] },
  related: [routes.services, routes.ai, routes.data],
  projects: ["traffic-telligence", "customer-churn-prediction"],
  source: { label: "Google’s Introduction to Machine Learning", href: "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml" },
  questions: [
    { question: "How do classification and regression differ?", answer: "Classification predicts a category. Regression estimates a number. Both can use labeled examples and should be tested on unseen data." },
    { question: "Why compare against a baseline?", answer: "A baseline gives you a clear reference point and helps determine whether a more complex model earns its added cost." },
  ],
};

export const dataEngineering: TechnologyPageContent = {
  label: "Data Engineering",
  title: "Data Engineering for Analytics-Ready Information",
  description: "Follow the path from data collection and ingestion to reliable, query-ready datasets.",
  overview: "Data engineering connects sources to useful outputs. It defines how records move, what quality checks apply, and which teams own each dataset.",
  sections: [
    { title: "From Source Data to Useful Datasets", topics: [
      { title: "Collection and Ingestion", description: "Identify source systems, expected record formats, and access rules. Ingest on a schedule or as events arrive, depending on the required freshness." },
      { title: "Transformation and Processing", description: "Standardize field types and identifiers, remove unintended duplicates, and apply traceable business rules to prepare records." },
      { title: "Pipelines and Storage", description: "Coordinate processing steps and record their status. Choose storage according to access patterns, volume, retention, and recovery needs." },
      { title: "Data Quality", description: "Check schema, completeness, freshness, and reconciliation totals. Route unexpected records for review instead of silently changing reported results." },
      { title: "Analytics-Ready Data", description: "Publish documented datasets and definitions so analysts can interpret measures consistently and understand when the data was last refreshed." },
    ] },
  ],
  flow: { title: "Example Data Pipeline Architecture", caption: "Illustrative architecture for sample sales data.", steps: [
    { title: "Source Systems", description: "Sales application, product catalog, and sample files." },
    { title: "Ingestion", description: "Scheduled imports record arrival times." },
    { title: "Raw Storage", description: "Retain source records for traceability and agreed retention." },
    { title: "Transform and Validate", description: "Align identifiers, apply rules, and reconcile totals." },
    { title: "Curated Datasets", description: "Publish documented tables for analysis." },
    { title: "Reporting", description: "Show measures with refresh status and definitions." },
  ] },
  related: [routes.services, routes.cloud, routes.ml],
  projects: ["sales-forecasting-dashboard", "healthcare-data-analytics"],
  questions: [
    { question: "When should a pipeline use streaming?", answer: "Consider streaming when decisions depend on recent events and the operating team can support it. A scheduled batch may meet many reporting needs." },
    { question: "How can teams identify a broken report?", answer: "Expose source freshness, validation results, and ownership. Compare outputs with agreed reference totals before publishing them." },
  ],
};

export const cloudComputing: TechnologyPageContent = {
  label: "Cloud Computing",
  title: "Cloud Computing for Digital Products and Data",
  description: "Compare cloud service and deployment models, and explore what goes into planning a cloud workload.",
  overview: "Cloud computing gives teams access to configurable computing resources that can be provisioned as needed. The right setup depends on the workload, who operates it, and the organization's requirements.",
  sections: [
    { title: "Cloud Service and Deployment Models", topics: [
      { title: "Infrastructure, Platform, and Software as a Service", description: "IaaS provides infrastructure to configure. PaaS manages more of the runtime so teams can focus on applications. SaaS delivers a complete application over a network." },
      { title: "Public, Private, Community, and Hybrid Cloud", description: "Public cloud serves broad use. Private cloud is dedicated to one organization, community cloud serves a defined community, and hybrid cloud combines distinct cloud environments." },
    ] },
    { title: "Cloud Architecture and Applications", topics: [
      { title: "Architecture Concepts", description: "Identify application components, network boundaries, identity controls, and their dependencies. Consider what happens when a dependency is slow or unavailable." },
      { title: "Data Storage and Processing", description: "Choose storage by access pattern and format. Match scheduled processing, interactive queries, or event processing to the workload." },
      { title: "Scalability and Security", description: "Assess how capacity changes under load. Document access, monitoring, backup, and recovery responsibilities for the service model you choose." },
      { title: "Business Applications", description: "Potential applications include running web products, processing periodic imports, and maintaining shared analytics environments." },
    ] },
  ],
  related: [routes.services, routes.stack, routes.data],
  projects: ["sales-forecasting-dashboard"],
  source: { label: "NIST Definition of Cloud Computing", href: "https://doi.org/10.6028/NIST.SP.800-145" },
  questions: [
    { question: "What should guide a choice of cloud deployment?", answer: "Compare data location, integrations, required control, performance, cost, and the responsibility your team can take for operating the environment." },
    { question: "What changes when a service is managed?", answer: "Responsibility for some infrastructure tasks shifts to the provider. Review the provider's responsibilities and your team's application, data, and access duties." },
  ],
};

export const researchInnovation: TechnologyPageContent = {
  label: "Research & Innovation",
  title: "Research and Innovation in Intelligent Technology",
  description: "Explore published practice areas and illustrative ways to evaluate emerging technology through small, measurable prototypes.",
  overview: "The AIML Labs website describes practice areas in applied AI, language-model engineering, computer vision, model platforms, governance, and automation.",
  sections: [
    { title: "Published Practice Areas", topics: [
      { title: "Applied AI and Language Models", description: "The company describes research-led development and language-model systems evaluated against enterprise knowledge tasks." },
      { title: "Computer Vision and Model Platforms", description: "Published practice areas include image and video analysis and repeatable workflows for model training, evaluation, and monitoring." },
      { title: "AI Governance and Automation", description: "The published practice overview includes accountable AI processes and automation across business workflows." },
    ] },
    { title: "Illustrative Experiment Topics", topics: [
      { title: "Emerging Technology", description: "Compare retrieval and generation approaches on a fictional document library, then review outputs against the source passages." },
      { title: "AI and ML Experimentation", description: "Compare a baseline and an alternative model with the same synthetic dataset and review when each approach fails." },
      { title: "Data-Driven Innovation", description: "Define a testable question, gather suitable sample data, and describe which observations would change the decision." },
      { title: "Educational Prototypes", description: "Build a small demonstration with sample inputs, a repeatable evaluation, and notes on limitations." },
    ] },
  ],
  related: [routes.services, routes.ai, routes.knowledge],
  projects: ["student-performance-prediction", "e-commerce-recommendation-system"],
  source: { label: "Published AIML Labs practice areas", href: "https://www.ai-mllabs.com/" },
  questions: [
    { question: "What is the purpose of an educational prototype?", answer: "It helps a team test a narrow idea and document what worked or failed under the stated conditions." },
    { question: "What evidence is useful after an experiment?", answer: "Keep the dataset description, baseline, acceptance criteria, error examples, and limitations alongside your conclusion." },
  ],
};
