import { Card } from "@/components/ui/card";
import type { StackGroup } from "@/data/technology-stack";
import { ProjectTags } from "../projects/project-tags";

export function TechnologyCard({ group }: { group: StackGroup }) {
  return (
    <Card className="home-card home-hover h-full">
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      {group.published.length > 0 && (
        <div className="technology-tools">
          <h4>Published AIML Labs Stack</h4>
          <ProjectTags items={group.published} label="Published AIML Labs technologies" />
        </div>
      )}
      {group.examples.length > 0 && (
        <div className="technology-tools">
          <h4>Informational Examples</h4>
          <ProjectTags items={group.examples} label="Informational technology examples" />
        </div>
      )}
    </Card>
  );
}
