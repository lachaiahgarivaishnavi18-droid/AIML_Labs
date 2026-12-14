import { pageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { WhitepaperCard } from "@/components/sections/resources/whitepaper-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { whitepapers } from "@/data/whitepapers";

const description = "Explore proposed technical paper topics and ask the AIML Labs team about planned resources.";
export const metadata: Metadata = pageMetadata("/whitepapers", { title: "Whitepapers", description });

export default function WhitepapersPage() {
  return (
    <>
      <Breadcrumbs path="/whitepapers" schemaOnly/>
      <ResourceHero title="Whitepapers" description={description} />
      <section className="home-section bg-mist" aria-labelledby="whitepaper-topics">
        <Container>
          <SectionHeading id="whitepaper-topics" title="Whitepaper Topics"
            description={whitepapers.some(({ status }) => status === "approved") ? undefined :
              "Downloads will appear here once papers are approved. You can enquire about the proposed topics below."} />
          <ul className="grid gap-5 sm:grid-cols-2">{whitepapers.map((paper) => <li key={paper.title}><WhitepaperCard paper={paper} /></li>)}</ul>
        </Container>
      </section>
    </>
  );
}
