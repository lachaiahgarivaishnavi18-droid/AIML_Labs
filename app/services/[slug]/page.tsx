import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { ManagedDetail, managedEntry, managedMetadata } from "@/components/sections/managed-content";
import { notFound } from "next/navigation";
export const dynamic = "force-dynamic";
async function entry(params: Promise<{slug:string}>) {
  const value=await managedEntry("services",params,true);
  if (!value) notFound();
  return value;
}
export async function generateMetadata({params}: PageProps<"/services/[slug]">) { return pageMetadata(`/services/${(await params).slug}`, managedMetadata(await entry(params))); }
export default async function Page({params}: PageProps<"/services/[slug]">) {
  const item = await entry(params);
  return <><Breadcrumbs path={`/services/${item.slug}`} label={item.title}/><ManagedDetail kind="services" entry={item}/></>;
}
