export interface StudentProjectIdea {
  title: string;
  domain: string;
  description: string;
  tools: readonly string[];
  objectives: readonly string[];
  difficulty: "Beginner" | "Intermediate";
  exercise: string;
}

export const studentProjectIdeas: readonly StudentProjectIdea[] = [
  { title: "Traffic Volume Prediction", domain: "Machine Learning", description: "Estimate hourly traffic volume from sample traffic and weather observations.", tools: ["Python", "scikit-learn"], objectives: ["Build a regression baseline", "Test on later time periods"], difficulty: "Intermediate", exercise: "Group errors by time of day and compare the model with a time-of-week average." },
  { title: "Customer Churn Prediction", domain: "Data Science", description: "Explore which patterns precede churn in fictional subscription records.", tools: ["Python", "Pandas"], objectives: ["Define an observation window", "Compare outcomes across cohorts"], difficulty: "Intermediate", exercise: "Build a cohort summary and document which fields would leak future information into the model." },
  { title: "Student Performance Analysis", domain: "Python Development", description: "Build a utility that summarizes synthetic assessments and participation records.", tools: ["Python", "Pandas", "pytest"], objectives: ["Validate input rows", "Summarize results by topic"], difficulty: "Beginner", exercise: "Add tests for missing scores and show how the report handles incomplete records." },
  { title: "Sales Forecasting", domain: "Data Analytics", description: "Compare sales trends over time and test a simple planning forecast.", tools: ["SQL", "Python", "Matplotlib"], objectives: ["Aggregate daily sales", "Compare a forecast with a seasonal baseline"], difficulty: "Intermediate", exercise: "Hold out a recent period and use a chart to show where the forecast diverges from observed sales." },
  { title: "Sentiment Analysis", domain: "Artificial Intelligence", description: "Explore sentiment labels using fictional product comments.", tools: ["Python", "scikit-learn"], objectives: ["Compare a keyword baseline and a classifier", "Identify ambiguous examples"], difficulty: "Intermediate", exercise: "Review examples with mixed sentiment and explain where a human review step would help." },
  { title: "Product Recommendation System", domain: "Web Applications", description: "Build a small storefront that shows related products from a fictional catalog.", tools: ["React", "JavaScript", "JSON"], objectives: ["Rank products using catalog attributes", "Build accessible recommendation cards"], difficulty: "Intermediate", exercise: "Add a popularity fallback for new products without enough matching attributes." },
];
