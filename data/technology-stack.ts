export const technologySource = "https://www.ai-mllabs.com/";

export interface StackGroup {
  id: string;
  title: string;
  description: string;
  published: readonly string[];
  examples: readonly string[];
}

export const stackGroups: readonly StackGroup[] = [
  { id: "programming", title: "Programming Languages & Runtimes", description: "Languages and runtimes for application logic, scripting, and services.",
    published: ["Python", "Go", "Java", "Node.js"], examples: ["JavaScript", "TypeScript"] },
  { id: "data-science", title: "Data Science Libraries", description: "Libraries for preparing data, numerical analysis, and baseline modeling.",
    published: [], examples: ["Pandas", "NumPy", "scikit-learn"] },
  { id: "ai-ml", title: "AI & Machine Learning", description: "Frameworks and platforms for building, training, or integrating models.",
    published: ["PyTorch", "OpenAI"], examples: ["TensorFlow", "Other machine learning frameworks"] },
  { id: "web", title: "Web Development Technologies", description: "Frameworks for digital interfaces, full-stack applications, and APIs.",
    published: ["React", "Next.js"], examples: ["Flask", "FastAPI"] },
  { id: "databases-analytics", title: "Databases & Analytics Tools", description: "Systems for storing structured data, querying it, and presenting analytical findings.",
    published: [], examples: ["PostgreSQL", "MySQL", "SQL", "Power BI", "Tableau"] },
  { id: "data-engineering", title: "Data Engineering", description: "Platforms and processing patterns for bringing data together, transforming it, and supporting analytics.",
    published: ["Databricks", "Snowflake"], examples: ["Hadoop", "Distributed data technologies"] },
  { id: "cloud", title: "Cloud Technologies", description: "Platforms and tooling for hosting, infrastructure automation, and deployment.",
    published: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Terraform"], examples: [] },
];