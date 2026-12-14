import type { ReactNode } from "react";
import { CompanyHero } from "../company/company-hero";

export function CorporatePageLayout({ title, description, children }: {
  title: string; description: string; children: ReactNode;
}) {
  return (
    <>
      <CompanyHero label={title} title={title} description={description} parent={null} />
      {children}
    </>
  );
}
