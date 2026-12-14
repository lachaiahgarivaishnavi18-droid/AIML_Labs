interface PaperContent {
  title: string;
  description: string;
  topic: string;
  cover: { src: string; alt: string };
}

export type Whitepaper = PaperContent & (
  { status: "proposed" } | { status: "approved"; download: `/downloads/${string}` }
);

export const whitepapers: readonly Whitepaper[] = [
  { title: "Planning an AI Pilot", description: "An outline for selecting a workflow, defining evidence, and deciding what to review during an AI pilot.",
    topic: "Artificial Intelligence", cover: { src: "/images/home/model.webp", alt: "Illustration of a model surrounded by waves of data" }, status: "proposed" },
  { title: "Designing Reliable Data Workflows", description: "An outline covering source ownership, quality checks, and recovery for analytical pipelines.",
    topic: "Data Engineering", cover: { src: "/images/home/pipeline.webp", alt: "Illustration of several data streams merging" }, status: "proposed" },
];
