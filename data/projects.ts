import { routes } from "./navigation";

export const projectCategories = [
  { id: "all", label: "All Projects" },
  { id: "artificial-intelligence", label: "Artificial Intelligence" },
  { id: "machine-learning", label: "Machine Learning" },
  { id: "data-science", label: "Data Science" },
  { id: "data-analytics", label: "Data Analytics" },
  { id: "web-applications", label: "Web Applications" },
  { id: "cloud-big-data", label: "Cloud & Big Data" },
  { id: "automation", label: "Automation" },
] as const;

export type ProjectFilter = (typeof projectCategories)[number]["id"];
type ProjectCategory = Exclude<ProjectFilter, "all">;

export interface ProjectPreview {
  slug: string;
  title: string;
  label: "Demo Project" | "Illustrative Case Study";
  categories: readonly ProjectCategory[];
  description: string;
  technologies: readonly string[];
  features: readonly string[];
  alt: string;
}

export interface PortfolioProject extends ProjectPreview {
  problem: string;
  objectives: readonly string[];
  dataset: string;
  solution: string;
  architecture: string;
  workflow: readonly string[];
  learnings: string;
  services: readonly ("ai" | "data" | "cloud")[];
  industries: readonly string[];
}

export const portfolioHero = {
  title: "Turning Ideas Into Intelligent Technology Solutions",
  description: "Explore how AI, machine learning, data science, analytics, and software development can turn business problems into practical technology solutions.",
};

export const portfolioProjects = [
  {
    slug: "traffic-telligence",
    title: "TrafficTelligence – Traffic Volume Estimation",
    label: "Demo Project",
    categories: ["machine-learning","cloud-big-data"],
    description: "Traffic and weather data support a regression-based estimate of traffic volume at a monitored location.",
    technologies: ["Python","Pandas","Scikit-learn","PySpark"],
    features: ["Weather and traffic feature analysis","Regression model comparison","Estimated versus observed volume charts"],
    alt: "Illustration of overhead highway lanes with blue traffic trails at dusk",
    problem: "Traffic operators need a way to anticipate busy periods when weather, holidays, and time of day affect demand.",
    objectives: ["Combine traffic and weather observations by timestamp.","Compare regression approaches with a time-of-week baseline.","Show the gap between estimates and observed volumes."],
    dataset: "Use a sample schema with hourly traffic counts, temperature, precipitation, and calendar fields. A proof of concept can use synthetic records or an appropriately licensed public dataset.",
    solution: "A regression workflow would estimate hourly volume and show observed versus estimated patterns for review.",
    architecture: "Hourly records → feature table → time-based validation → regression estimates → analyst chart.",
    workflow: ["Align timestamps and check for missing intervals.","Create weather and calendar features and split observations chronologically.","Compare the model with a baseline and inspect errors by time of day and weather."],
    learnings: "Chronological testing helps expose whether a model holds up outside the periods it was fitted on. Estimate quality and operating impact remain unmeasured.",
    services: ["ai","data"],
    industries: ["logistics-supply-chain"],
  },
  {
    slug: "customer-churn-prediction",
    title: "Customer Churn Prediction",
    label: "Demo Project",
    categories: ["machine-learning","data-science"],
    description: "A classification concept for exploring churn signals in a sample subscription business.",
    technologies: ["Python","Pandas","Scikit-learn","FastAPI"],
    features: ["Retention cohort analysis","Churn likelihood classification","Review of influential behavior signals"],
    alt: "Illustration of connected data groups and branching customer retention paths",
    problem: "Retention teams may have limited context for deciding which accounts warrant a follow-up.",
    objectives: ["Define churn and the observation window.","Compare a simple classifier against a baseline.","Show reviewable account signals alongside predicted likelihood."],
    dataset: "Use synthetic subscription histories with tenure, usage changes, service events, and a churn label. Keep events after the prediction date out of the inputs.",
    solution: "Create a model that ranks sample accounts for review and explains which available signals contributed.",
    architecture: "Subscription events → account features → classifier → scoring endpoint → review list.",
    workflow: ["Define forecast and outcome windows.","Build the features without using future events.","Compare thresholds against representative review capacity."],
    learnings: "A useful threshold depends on review capacity and the cost of missed cases. No retention or classification performance has been verified.",
    services: ["ai","data"],
    industries: ["telecommunications"],
  },
  {
    slug: "sales-forecasting-dashboard",
    title: "Sales Forecasting Dashboard",
    label: "Demo Project",
    categories: ["data-analytics","web-applications","cloud-big-data"],
    description: "A dashboard concept that compares historical sales and demand forecasts by product and location.",
    technologies: ["Python","SQL","React","Next.js","PostgreSQL"],
    features: ["Historical trend views","Product and location filters","Forecast ranges for planning"],
    alt: "Illustration of a laptop displaying a blue sales trend chart",
    problem: "Planners need to interpret demand changes across locations, products, and promotion periods.",
    objectives: ["Explore sales and promotion trends on the same timeline.","Compare forecast methods with a seasonal baseline.","Present uncertainty alongside the forecast."],
    dataset: "Use synthetic transactions with dates, sales quantities, store identifiers, products, and offers. Derive consistent daily totals before modeling.",
    solution: "Combine historical reporting and forecast ranges in a filterable planning interface.",
    architecture: "Synthetic transactions → PostgreSQL reporting tables → Python forecast job → Next.js dashboard.",
    workflow: ["Clean transactions and aggregate daily sales.","Generate baselines and forecasts for held-out periods.","Expose aligned chart views and record assumptions."],
    learnings: "Missing sales may reflect stock availability rather than demand. Forecast quality and planning impact remain unmeasured.",
    services: ["data","cloud"],
    industries: ["retail-e-commerce"],
  },
  {
    slug: "student-performance-prediction",
    title: "Student Performance Prediction",
    label: "Demo Project",
    categories: ["data-science","machine-learning"],
    description: "An academic demonstration concept for exploring patterns in sample coursework and assessment activity.",
    technologies: ["Python","Pandas","NumPy","Scikit-learn"],
    features: ["Assessment trend visualization","Exploratory feature analysis","Reviewable indicators for instructors"],
    alt: "Illustration of a notebook and laptop showing academic progress charts",
    problem: "Instructors may need to see which topics or learners warrant additional support across several activity sources.",
    objectives: ["Combine sample activity and assessment data.","Explore associations without inferring causes.","Design indicators that educators can review with context."],
    dataset: "Use fictional learner records with weekly activities and assessment results. A real pilot would require appropriate access and institution approval.",
    solution: "Build a baseline model to explore possible patterns and present the contributing observations for instructor review.",
    architecture: "Synthetic learning events → weekly aggregates → baseline model → charts and instructor review.",
    workflow: ["Define the observation and outcome periods.","Check missing activity and compare features by course.","Inspect the signals by cohort and include limitations alongside charts."],
    learnings: "Incomplete participation records can distort indicators. Model quality and educational outcomes have not been evaluated.",
    services: ["data","ai"],
    industries: ["education-e-learning"],
  },
  {
    slug: "healthcare-data-analytics",
    title: "Healthcare Data Analytics",
    label: "Illustrative Case Study",
    categories: ["data-analytics","automation"],
    description: "An operational reporting concept for exploring appointment demand and administrative workflow patterns.",
    technologies: ["Python","SQL","Pandas","PostgreSQL","Power BI"],
    features: ["Appointment volume by period","Department-level operations reporting","Data-quality and missing-record checks"],
    alt: "Illustration of a clinical floor layout with abstract operations data cards",
    problem: "Operations teams may need a consistent view of appointment activity across locations and reporting periods.",
    objectives: ["Consolidate sample scheduling records.","Define consistent capacity and activity measures.","Flag reporting gaps for administrative review."],
    dataset: "Use synthetic appointment counts, department codes, and time blocks. The demonstration design excludes individual patient information.",
    solution: "Design a reporting flow that aggregates scheduling activity and highlights exceptions in source records.",
    architecture: "Synthetic scheduling records → SQL validation → aggregate reporting tables → operations dashboard.",
    workflow: ["Standardize department codes and time fields.","Validate totals and flag incomplete periods.","Prototype views for trends and recurring administrative exceptions."],
    learnings: "Consistent definitions are necessary before comparing teams or periods. No clinical or operational outcomes were measured.",
    services: ["data","cloud"],
    industries: ["healthcare-life-sciences"],
  },
  {
    slug: "e-commerce-recommendation-system",
    title: "E-Commerce Recommendation System",
    label: "Demo Project",
    categories: ["artificial-intelligence","web-applications","automation"],
    description: "A product discovery concept that explores recommendations from sample catalog and interaction records.",
    technologies: ["Python","Scikit-learn","FastAPI","React"],
    features: ["Similar-product suggestions","Popularity fallback for sparse histories","API-driven recommendations"],
    alt: "Illustration of online store product tiles connected by a recommendation graph",
    problem: "A large catalog can make it difficult for shoppers to find related items, especially with limited browsing history.",
    objectives: ["Compare similarity-based recommendations with a popularity baseline.","Plan a fallback for new users and products.","Apply inventory and merchandising constraints before displaying items."],
    dataset: "Use fictional products with category and attribute labels, plus synthetic browsing interactions. Keep a time-based split for evaluation.",
    solution: "Rank candidate items based on catalog similarity or observed interactions, then apply business rules and serve the list through an API.",
    architecture: "Sample catalog and interactions → candidate ranking → availability rules → recommendation API → storefront.",
    workflow: ["Create catalog and behavior features.","Compare candidate generation methods and check coverage.","Integrate a fallback list and allow rules to remove unsuitable suggestions."],
    learnings: "Sparse histories and unavailable items affect what a ranking system can show. Engagement and sales outcomes have not been measured.",
    services: ["ai","cloud"],
    industries: ["retail-e-commerce"],
  },
] as const satisfies readonly PortfolioProject[];

export function projectHref(slug: string) {
  return `${routes.projects.href}/${slug}`;
}

export function projectImage(slug: string) {
  return `/images/projects/${slug}.webp`;
}

export function projectCategoryLabels(categories: readonly ProjectCategory[]) {
  return projectCategories.filter(({ id }) => categories.some((category) => category === id)).map(({ label }) => label);
}

export const projectWorkflow = [
  { title: "Requirement Analysis", description: "Define the business problem, intended users, and success criteria." },
  { title: "Data Collection", description: "Identify authorized sources and gather representative records." },
  { title: "Data Cleaning and Preparation", description: "Check completeness, reconcile fields, and create usable inputs." },
  { title: "Model or Application Development", description: "Build a baseline, test alternatives, and document design decisions." },
  { title: "Testing and Validation", description: "Evaluate results and behavior against representative scenarios." },
  { title: "Deployment and Maintenance", description: "Plan rollout, ownership, monitoring, and updates." },
] as const;
