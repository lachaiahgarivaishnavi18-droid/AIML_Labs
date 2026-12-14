import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { TechnologyDetail } from "@/components/sections/technology/technology-detail";
import { machineLearning } from "@/data/technology";

export const metadata: Metadata = pageMetadata("/machine-learning", { title: machineLearning.label, description: machineLearning.description });

export default function TechnologyTopicPage() {
  return <>
      <Breadcrumbs path="/machine-learning" schemaOnly/>
      <TechnologyDetail content={machineLearning} />
    </>;
}
