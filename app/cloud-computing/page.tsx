import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { TechnologyDetail } from "@/components/sections/technology/technology-detail";
import { cloudComputing } from "@/data/technology";

export const metadata: Metadata = pageMetadata("/cloud-computing", { title: cloudComputing.label, description: cloudComputing.description });

export default function TechnologyTopicPage() {
  return <>
      <Breadcrumbs path="/cloud-computing" schemaOnly/>
      <TechnologyDetail content={cloudComputing} />
    </>;
}
