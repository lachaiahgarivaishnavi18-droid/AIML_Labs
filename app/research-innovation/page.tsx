import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { TechnologyDetail } from "@/components/sections/technology/technology-detail";
import { researchInnovation } from "@/data/technology";

export const metadata: Metadata = pageMetadata("/research-innovation", { title: researchInnovation.label, description: researchInnovation.description });

export default function TechnologyTopicPage() {
  return <>
      <Breadcrumbs path="/research-innovation" schemaOnly/>
      <TechnologyDetail content={researchInnovation} />
    </>;
}
