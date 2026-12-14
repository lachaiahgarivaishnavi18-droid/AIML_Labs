interface WorkshopTopic {
  title: string;
  overview: string;
  audience: string;
  objectives: readonly string[];
}

export const workshopTopics: readonly WorkshopTopic[] = [
  { title: "Introduction to Artificial Intelligence", overview: "Explore common AI approaches and when they may fit a workflow.", audience: "Students and professionals new to AI.", objectives: ["Recognize common AI tasks", "Identify where human review matters"] },
  { title: "Python for Data Science", overview: "Use Python to inspect, clean, and summarize a small dataset.", audience: "Beginning programmers and aspiring analysts.", objectives: ["Load tabular data", "Summarize and visualize patterns"] },
  { title: "Machine Learning Fundamentals", overview: "Compare a predictive model with a simple baseline.", audience: "Learners with basic Python.", objectives: ["Set up a train/test split", "Interpret model errors"] },
  { title: "Data Visualization", overview: "Design charts that help someone answer a specific question.", audience: "Students and reporting professionals.", objectives: ["Choose appropriate charts", "Provide clear labels and context"] },
  { title: "Generative AI Fundamentals", overview: "Explore language-model outputs and assess them against a task.", audience: "Technology learners and practitioners evaluating AI tools.", objectives: ["Write testable prompts", "Review unsupported or incomplete answers"] },
  { title: "Practical Data Analytics", overview: "Turn a sample business question into measures and a concise report.", audience: "Students and professionals learning to work with data.", objectives: ["Define a useful metric", "Explain findings and assumptions"] },
];
