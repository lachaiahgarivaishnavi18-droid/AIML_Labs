export interface NewsUpdate {
  title: string;
  summary: string;
  publishedOn: string;
  href?: string;
}

// Add entries after the company approves the announcement and date.
export const newsUpdates: readonly NewsUpdate[] = [];
