import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { ManagedDetail, managedEntry, managedMetadata } from "@/components/sections/managed-content";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrainingDetailTemplate } from "@/components/sections/learning/training-detail-template";
import { trainingPrograms } from "@/data/training";

export const dynamic = "force-dynamic";

async function getProgram(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const program = trainingPrograms.find((program) => program.slug === slug);
  if (!program) notFound();
  return program;
}

export async function generateMetadata({ params }: PageProps<"/training/[slug]">): Promise<Metadata> {
  const entry=await managedEntry("training",params);
  if (entry) return pageMetadata(`/training/${(await params).slug}`, managedMetadata(entry));
  const program = await getProgram(params);
  return pageMetadata(`/training/${(await params).slug}`, { title: `${program.title} Training`, description: `Proposed program. ${program.description}` });
}

export default async function TrainingDetailPage({ params }: PageProps<"/training/[slug]">) {
  const entry=await managedEntry("training",params);
  if (entry) return <><Breadcrumbs path={`/training/${(await params).slug}`} label={entry.title}/>{<ManagedDetail kind="training" entry={entry}/>}</>;
  const program = await getProgram(params);
  return <><Breadcrumbs path={`/training/${(await params).slug}`} label={program.title} schemaOnly/>{<TrainingDetailTemplate program={program} />}</>;
}
