export type PolicyStatus = "draft" | "approved";

export const policyApproval: Record<"privacy" | "terms" | "cookies", PolicyStatus> = {
  privacy: "draft",
  terms: "draft",
  cookies: "draft",
};
