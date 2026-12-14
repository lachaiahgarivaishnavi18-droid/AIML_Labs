import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedListing } from "@/components/sections/managed-content";
import { publicContent } from "@/lib/admin/content";
import type { Metadata } from "next";
import { LearningEnquiry } from "@/components/sections/learning/learning-enquiry";
import { LearningHero } from "@/components/sections/learning/learning-hero";
import { LearningLinks } from "@/components/sections/learning/learning-links";
import { TrainingProgramGrid } from "@/components/sections/learning/training-program-grid";

const description = "Explore learning opportunities in artificial intelligence, machine learning, data science, analytics, and software development.";
export const metadata: Metadata = pageMetadata("/training", { title: "Training Programs", description });

export const dynamic = "force-dynamic";
export default async function TrainingPage() {
  const {entries,excluded}=await publicContent("training");
  return (
    <>
      <Breadcrumbs path="/training" schemaOnly/>
      <LearningHero label="Training" title="Build Your Future with Technology Skills" description={description}
        actions={[{ href: "#programs", label: "Explore Programs" }, { href: "#training-enquiry", label: "Enquire Now" }]} />
      <TrainingProgramGrid excluded={excluded}/>
      <ManagedListing kind="training" entries={entries} title="Published Training Programs"/>
      <LearningEnquiry id="training-enquiry" kind="training-enquiry" title="Training Enquiry"
        description="Share the topic you are interested in and what you would like to learn." />
      <LearningLinks />
    </>
  );
}
