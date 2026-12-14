"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import type { StackGroup } from "@/data/technology-stack";
import { MainSection } from "../main-section";
import { ProjectTags } from "../projects/project-tags";
import { Card } from "@/components/ui/card";
import { TechnologyCategory } from "./technology-category";

export function TechnologyGrid({groups}: {groups:readonly StackGroup[]}) {
  const [active,setActive]=useState<string|null>(null);
  const visible=active===null?groups:groups.filter(group=>group.id===active);

  return <>
    <Container>
      <div className="surface-card mb-5"><TechnologyCategory groups={groups} active={active} onChange={setActive}/></div>
      <p className="text-sm text-muted" role="status">Showing {visible.length} {visible.length===1?"category":"categories"}</p>
    </Container>
    <div className="technology-sections" id="technology-results">
      {visible.map(group=><MainSection key={group.id} id={`stack-${group.id}`} title={group.title} description={group.description}>
        <div className="grid gap-5 sm:grid-cols-2">
          {group.published.length>0 && <Card className="home-card">
            <h3>Published AIML Labs Stack</h3><ProjectTags items={group.published} label="Published AIML Labs technologies"/>
          </Card>}
          {group.examples.length>0 && <Card className="home-card">
            <h3>Informational Examples</h3><ProjectTags items={group.examples} label="Informational technology examples"/>
          </Card>}
        </div>
      </MainSection>)}
    </div>
  </>;
}

