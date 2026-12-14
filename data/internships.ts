interface InternshipDomain {
  title: string;
  focus: string;
  project: string;
  skills: readonly string[];
}

export const internshipDomains: readonly InternshipDomain[] = [
  { title: "Python Development", focus: "Read, validate, and transform structured inputs.", project: "Build a tested CSV processing utility.", skills: ["Python", "Testing", "Data handling"] },
  { title: "Data Science", focus: "Investigate questions using sample datasets.", project: "Prepare an exploratory analysis and explain its limits.", skills: ["Pandas", "Statistics", "Data interpretation"] },
  { title: "Artificial Intelligence", focus: "Explore AI-assisted workflows and how to evaluate them.", project: "Prototype document search on a fictional collection.", skills: ["Evaluation", "Retrieval", "Documentation"] },
  { title: "Machine Learning", focus: "Build and evaluate simple predictive models.", project: "Compare regression models on sample usage data.", skills: ["Feature preparation", "Model validation", "Python"] },
  { title: "Data Analytics", focus: "Define metrics and communicate trends.", project: "Present a dashboard using a sample sales dataset.", skills: ["SQL", "Visualization", "Reporting"] },
  { title: "Web Development", focus: "Create responsive interfaces and test interactions.", project: "Build a keyboard-accessible task tracker.", skills: ["HTML", "CSS", "React"] },
  { title: "Cloud and Big Data", focus: "Practice data pipeline and deployment fundamentals.", project: "Containerize a sample batch-processing job.", skills: ["Containers", "Data pipelines", "Monitoring concepts"] },
];
