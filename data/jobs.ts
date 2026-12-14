export interface PublishedJob {
  slug: string;
  title: string;
  department: string;
  location?: string;
  employmentType?: string;
  experience: string;
  description: string;
  skills: readonly string[];
}

// Add entries after HR approves the vacancy and its public details.
export const publishedJobs: readonly PublishedJob[] = [];
