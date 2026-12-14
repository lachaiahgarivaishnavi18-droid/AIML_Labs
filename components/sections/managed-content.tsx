import Image from "next/image";
import { notFound } from "next/navigation";
import type { ContentKind, PublicEntry } from "@/data/admin";
import { contentSections } from "@/data/admin";
import { publicItem } from "@/lib/admin/content";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { HomeLink } from "./home-link";
import { SectionHeading } from "./section-heading";

export function ManagedListing({kind,entries,title}: {kind:ContentKind;entries:PublicEntry[];title?:string}) {
  if (!entries.length) return null;
  const id = `cms-${kind}`;
  return <section className="home-section bg-mist" aria-labelledby={id}><Container>
    <SectionHeading id={id} title={title ?? contentSections[kind]}/>
    <ul className="home-card-grid">{entries.map(entry=><li key={entry.slug}><Card className="home-card home-hover h-full">
      {entry.image && <Image className="w-full rounded-lg object-cover" unoptimized src={entry.image} alt={entry.imageAlt} width={640} height={360}/>}
      {entry.category && <p>{entry.category}</p>}<h3>{entry.title}</h3><p>{entry.summary}</p>
      <HomeLink href={`/${kind}/${entry.slug}`}>View details<span className="sr-only"> for {entry.title}</span></HomeLink>
    </Card></li>)}</ul>
  </Container></section>;
}
export async function managedEntry(kind:ContentKind,params:Promise<{slug:string}>,required=false) {
  const result=await publicItem(kind,(await params).slug);
  if ((result.overridden || required) && !result.entry) notFound();
  return result.entry;
}
export function managedMetadata(entry:PublicEntry) {
  return {title:entry.seoTitle || entry.title,description:entry.seoDescription || entry.summary};
}
export function ManagedDetail({entry,kind}:{entry:PublicEntry;kind:ContentKind}) {
  return <article className="home-section"><Container className="max-w-4xl">
    <HomeLink href={`/${kind}`}>Back to {contentSections[kind]}</HomeLink>
    <header className="my-6 space-y-3">{entry.category && <p className="font-semibold text-blue-700">{entry.category}</p>}
      <h1 className="text-4xl font-semibold sm:text-5xl">{entry.title}</h1><p className="text-lg">{entry.summary}</p>
    </header>
    {entry.image && <Image className="my-6 w-full rounded-xl" unoptimized src={entry.image} alt={entry.imageAlt} width={960} height={540}/>}
    <div className="mb-8 whitespace-pre-wrap break-words">{entry.body}</div>
    <HomeLink href={kind==="careers" ? "/careers#career-enquiry" : kind==="internships" ? "/internships#internship-enquiry" : kind==="training" ? "/training#training-enquiry" : "/contact"}>Enquire with AIML Labs</HomeLink>
  </Container></article>;
}
