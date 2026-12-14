import type { CompanyProfile } from "@/data/about";
import { CompanyProfileCard } from "../about/company-profile-card";

export function LeadershipCard({ leader }: { leader?: CompanyProfile }) {
  return <CompanyProfileCard profile={leader} placeholderTitle="Leadership profiles" />;
}
