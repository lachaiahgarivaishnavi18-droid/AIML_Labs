import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { TechnologyDetail } from "@/components/sections/technology/technology-detail";
import { artificialIntelligence } from "@/data/technology";

export const metadata: Metadata = pageMetadata("/artificial-intelligence", { title: artificialIntelligence.label, description: artificialIntelligence.description });

export default function TechnologyTopicPage() {
  return <>
      <Breadcrumbs path="/artificial-intelligence" schemaOnly/>
      <TechnologyDetail content={artificialIntelligence} />
    </>;
}
