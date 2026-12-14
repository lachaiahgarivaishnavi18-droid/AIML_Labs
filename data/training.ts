import { routes } from "./navigation";

export interface TrainingProgram {
  slug: string;
  title: string;
  description: string;
  audience: string;
  prerequisites: string;
  topics: readonly string[];
  objectives: readonly string[];
  activity: string;
  tools: readonly string[];
}

export const trainingPrograms: readonly TrainingProgram[] = [
  {
    slug: "python-programming", title: "Python Programming",
    description: "Build a foundation in writing, testing, and organizing Python programs.",
    audience: "Beginning programmers and learners switching to Python.",
    prerequisites: "Basic computer literacy.",
    topics: ["Variables and control flow", "Functions and collections", "Files, exceptions, and tests"],
    objectives: ["Write reusable functions", "Read and validate structured input"],
    activity: "Build a command-line utility that summarizes a sample CSV and reports invalid rows.",
    tools: ["Python", "pytest"],
  },
  {
    slug: "data-science", title: "Data Science",
    description: "Work through a data question from exploration to an evidence-based conclusion.",
    audience: "Students and technical learners interested in data exploration.",
    prerequisites: "Basic Python and familiarity with descriptive statistics.",
    topics: ["Exploratory analysis", "Data preparation", "Statistical reasoning"],
    objectives: ["Profile a dataset", "Explain limitations in an analysis"],
    activity: "Compare groups in a sample dataset and write a short findings report.",
    tools: ["Python", "Pandas", "Jupyter"],
  },
  {
    slug: "artificial-intelligence", title: "Artificial Intelligence",
    description: "Explore AI approaches and evaluate where they fit a practical workflow.",
    audience: "Learners interested in how AI systems are designed and assessed.",
    prerequisites: "Basic programming helps with the suggested exercises.",
    topics: ["Search and rules", "Model-based approaches", "Evaluation and human review"],
    objectives: ["Compare approaches for a task", "Define evaluation criteria"],
    activity: "Prototype a search assistant using fictional documents and review its failure cases.",
    tools: ["Python", "Jupyter"],
  },
  {
    slug: "machine-learning", title: "Machine Learning",
    description: "Build and compare baseline models for prediction tasks.",
    audience: "Learners with basic Python who want model-building practice.",
    prerequisites: "Python, basic probability, and comfort reading tables.",
    topics: ["Regression and classification", "Feature preparation", "Validation and leakage"],
    objectives: ["Train a baseline model", "Select a suitable evaluation measure"],
    activity: "Compare two models on a held-out sample and record common error patterns.",
    tools: ["Python", "Pandas", "scikit-learn"],
  },
  {
    slug: "data-analytics", title: "Data Analytics",
    description: "Translate business questions into queries, measures, and clear summaries.",
    audience: "Students and professionals interested in reporting and analysis.",
    prerequisites: "Familiarity with spreadsheets and basic arithmetic.",
    topics: ["Business metrics", "Data quality", "Trend analysis and reporting"],
    objectives: ["Define a consistent metric", "Communicate a finding with context"],
    activity: "Build a sales summary from sample transactions with documented metric definitions.",
    tools: ["SQL", "Python", "Pandas"],
  },
  {
    slug: "sql-database-management", title: "SQL and Database Management",
    description: "Design relational data structures and query them using SQL.",
    audience: "Aspiring analysts and developers working with relational data.",
    prerequisites: "Basic understanding of tabular data.",
    topics: ["Tables and relationships", "Joins and aggregations", "Indexes and transactions"],
    objectives: ["Design related tables", "Write and explain a multi-table query"],
    activity: "Model a sample inventory database and write queries for stock and order reporting.",
    tools: ["PostgreSQL", "SQL"],
  },
  {
    slug: "power-bi-data-visualization", title: "Power BI and Data Visualization",
    description: "Design reports that communicate trends and support a user's decisions.",
    audience: "Learners interested in dashboards and business intelligence.",
    prerequisites: "Comfort working with tables and basic aggregations.",
    topics: ["Data modeling", "Chart selection", "Measures and interactive reports"],
    objectives: ["Build a readable report", "Explain the source and meaning of each metric"],
    activity: "Create a sample dashboard showing demand by product and location.",
    tools: ["Power BI", "Power Query"],
  },
  {
    slug: "web-development", title: "Web Development",
    description: "Build responsive web interfaces that are usable by keyboard and on small screens.",
    audience: "Developers beginning frontend work.",
    prerequisites: "Basic programming concepts are helpful.",
    topics: ["Semantic HTML and CSS", "JavaScript and React", "Forms and accessibility"],
    objectives: ["Build a responsive page", "Validate and test form behavior"],
    activity: "Create a small project tracker and test its layout and keyboard interactions.",
    tools: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    slug: "cloud-computing", title: "Cloud Computing",
    description: "Understand cloud services and plan an application deployment.",
    audience: "Developers and students interested in application infrastructure.",
    prerequisites: "Basic command-line and networking knowledge.",
    topics: ["Compute and storage", "Identity and access", "Deployment and monitoring"],
    objectives: ["Map components to cloud services", "Describe a deployment and rollback plan"],
    activity: "Design an example web deployment and test configuration in a local container.",
    tools: ["Docker", "AWS concepts"],
  },
  {
    slug: "big-data-technologies", title: "Big Data Technologies",
    description: "Explore how batch processing and distributed data tools handle collections that outgrow a single workflow.",
    audience: "Learners familiar with Python or SQL and interested in data engineering.",
    prerequisites: "Basic SQL and comfort with structured datasets.",
    topics: ["Ingestion and partitioning", "Batch transformations", "Pipeline validation"],
    objectives: ["Describe a partition strategy", "Build and validate a sample transformation"],
    activity: "Transform partitioned sample event data and compare totals before and after processing.",
    tools: ["Python", "Apache Spark", "Parquet"],
  },
];

export function trainingHref(slug: string) {
  return `${routes.training.href}/${slug}`;
}
