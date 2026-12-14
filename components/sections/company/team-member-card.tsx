import type { CompanyProfile } from "@/data/about";
import { CompanyProfileCard } from "../about/company-profile-card";

export function TeamMemberCard({ member }: { member?: CompanyProfile }) {
  return <CompanyProfileCard profile={member} placeholderTitle="Team profiles" />;
}
