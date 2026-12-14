import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { TechnologyDetail } from "@/components/sections/technology/technology-detail";
import { dataEngineering } from "@/data/technology";

export const metadata: Metadata = pageMetadata("/data-engineering", { title: dataEngineering.label, description: dataEngineering.description });

export default function TechnologyTopicPage() {
  return <>
      <Breadcrumbs path="/data-engineering" schemaOnly/>
      <TechnologyDetail content={dataEngineering} />
    </>;
}
