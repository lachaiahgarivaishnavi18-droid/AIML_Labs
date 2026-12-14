import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { ManagedDetail, managedEntry, managedMetadata } from "@/components/sections/managed-content";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
async function entry(params: Promise<{slug:string}>) {
  const value=await managedEntry("careers",params,true);
  if (!value) notFound();
  return value;
}
export async function generateMetadata({params}: PageProps<"/careers/[slug]">) { return pageMetadata(`/careers/${(await params).slug}`, managedMetadata(await entry(params))); }
export default async function Page({params}: PageProps<"/careers/[slug]">) {
  const item = await entry(params);
  return <><Breadcrumbs path={`/careers/${item.slug}`} label={item.title}/><ManagedDetail kind="careers" entry={item}/></>;
}
