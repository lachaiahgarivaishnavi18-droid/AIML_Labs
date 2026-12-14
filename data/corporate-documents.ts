export const documentCategories = [
  "Company Profile", "Brochures", "Service Information",
  "Training Brochures", "Whitepapers", "Corporate Documents",
] as const;

export type CorporatePdfPath = `/downloads/${string}.pdf`;

export interface ApprovedDocument {
  title: string;
  description: string;
  category: (typeof documentCategories)[number];
  file: CorporatePdfPath;
  publicPolicy?: boolean;
}

export interface ApprovedCertification {
  name: string;
  issuer: string;
  issuedOn: string;
  validUntil?: string;
  evidence?: CorporatePdfPath;
}

// Add only company-approved public files and current certifications with supporting evidence.
export const approvedDocuments: readonly ApprovedDocument[] = [];
export const approvedCertifications: readonly ApprovedCertification[] = [];
