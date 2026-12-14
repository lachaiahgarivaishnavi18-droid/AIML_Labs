import { articles as homepageDrafts } from "./homepage";
import { routes } from "./navigation";

export const blogCategories = [
  "Artificial Intelligence", "Machine Learning", "Data Science", "Data Analytics",
  "Python", "Cloud Computing", "Big Data", "Technology Trends",
] as const;

export interface ArticleSection {
  id: string;
  title: string;
  body: readonly string[];
}

interface ArticleContent {
  slug: string;
  title: string;
  description: string;
  category: (typeof blogCategories)[number];
  image: { src: string; alt: string };
  sections: readonly ArticleSection[];
}

export type BlogArticle = ArticleContent & (
  { status: "draft"; draftDate: string } |
  { status: "published"; publishedOn: string; author?: string }
);

const draftDate = "2026-12-14";
const image = (name: string, alt: string) => ({ src: `/images/home/${name}.webp`, alt });

export const blogArticles: readonly BlogArticle[] = [
  {
    ...homepageDrafts[0], status: "draft", slug: "validate-before-deploying-an-ai-model", category: "Artificial Intelligence",
    image: image("model", "Glowing particles surrounding a model illustration"),
    sections: [
      { id: "representative-examples", title: "Choose representative examples", body: [
        "Start with examples of the work the model will actually support. Include common cases, missing inputs, and situations where a user may reasonably interpret the same input in different ways.",
        "Compare against the current process or a clearly defined baseline. Record which cases are missing from the evaluation set.",
      ] },
      { id: "decision-errors", title: "Measure the errors that matter", body: [
        "Separate errors that slow users down from errors that could cause a wrong decision. A single aggregate score can hide those differences.",
        "Define which outputs a person will review, what evidence they will see, and how their feedback will be recorded.",
      ] },
      { id: "monitoring-and-rollback", title: "Plan monitoring and rollback", body: [
        "Agree who owns the evaluation after release. Define a response for poor results, unexpected inputs, or unavailable dependencies before rolling the change out.",
      ] },
    ],
  },
  {
    ...homepageDrafts[1], status: "draft", slug: "designing-reliable-data-pipelines", category: "Big Data",
    image: image("pipeline", "Blue streams merging through a data pipeline"),
    sections: [
      { id: "data-contract", title: "Write down the data contract", body: [
        "Document the data owner, update schedule, expected columns, and identifiers. Agree which changes upstream owners should announce before deploying.",
      ] },
      { id: "quality-checks", title: "Check data before transforming it", body: [
        "Validate records at ingestion, then compare totals and freshness with reasonable expectations. Explain which failures stop a pipeline and which records can be held for review.",
      ] },
      { id: "replay", title: "Make failures recoverable", body: [
        "Keep enough context to replay a failed run without duplicating existing results. Inform downstream teams when fresh data is unavailable and practice recovery from a changed source.",
      ] },
    ],
  },
  {
    ...homepageDrafts[2], status: "draft", slug: "choosing-metrics-for-dashboards", category: "Data Analytics",
    image: image("dashboard", "Laptop displaying bar and line charts"),
    sections: [
      { id: "decisions", title: "Start with the decision", body: [
        "Ask a dashboard user what they do when a measure changes. That answer helps determine which measure belongs on the page and how quickly it must refresh.",
      ] },
      { id: "definitions", title: "Publish the definition", body: [
        "Define the numerator, denominator, reporting period, and exceptions. When displaying a rate, include enough context to tell whether a small sample changed the result.",
      ] },
      { id: "context", title: "Give trends context", body: [
        "Use a comparable baseline and identify gaps in the time series. Review the layout with people who will use it so they can explain the chart in their own words.",
      ] },
    ],
  },
  {
    slug: "compare-a-model-with-a-baseline", status: "draft", draftDate, category: "Machine Learning",
    title: "Compare a predictive model with a baseline",
    description: "A sample workflow for assessing whether a model improves on an approach you already understand.",
    image: image("anomaly", "Analytics visualization with several trend lines"),
    sections: [
      { id: "define-a-baseline", title: "Define a baseline", body: ["Pick an approach that you can explain, such as a prior-period average or a simple rule. Write down how it receives data and when its outputs are available."] },
      { id: "compare-equally", title: "Compare on equal terms", body: ["Use the same held-out data and outcome definition for both approaches. For forecasts, split examples chronologically and check error patterns by period."] },
      { id: "review-tradeoffs", title: "Review the trade-offs", body: ["Consider the cost of maintaining the more complex approach, the types of error it makes, and how users will respond to uncertain predictions."] },
    ],
  },
  {
    slug: "frame-a-data-science-question", status: "draft", draftDate, category: "Data Science",
    title: "Turn a business question into a data study",
    description: "Define a population, an observation window, and a measure before starting exploratory analysis.",
    image: image("inventory", "Stock blocks connected by a forecast line"),
    sections: [
      { id: "define-the-question", title: "Define the question", body: ["Specify who or what is being measured, the decision the study should support, and the period the question refers to."] },
      { id: "inspect-the-records", title: "Inspect the records", body: ["Check whether the data covers relevant groups and time windows. Describe missing observations and identify fields that may reflect how data was collected."] },
      { id: "document-limitations", title: "Document limitations", body: ["Explain the sample and assumptions when sharing a finding. Where the data shows association, describe it as such and identify what evidence a stronger conclusion would need."] },
    ],
  },
  {
    slug: "inspect-a-csv-with-python", status: "draft", draftDate, category: "Python",
    title: "Inspect a small CSV with Python",
    description: "A practice exercise for checking column names, missing values, and duplicate rows.",
    image: image("dashboard", "Computer displaying a compact analytics report"),
    sections: [
      { id: "make-a-sample", title: "Make a small sample", body: ["Create a small example CSV with invented records. Include duplicate identifiers and blank cells so you can check how the script reports them."] },
      { id: "read-and-check", title: "Read and check the file", body: ["Use Python’s csv.DictReader to read records by column name. Compare fieldnames with a list of expected columns, and report missing keys before counting rows."] },
      { id: "summarize", title: "Summarize and verify", body: ["Report row counts, empty fields, and duplicate identifiers. Check the output against the sample by hand, then add a test for a file with no data rows."] },
    ],
  },
  {
    slug: "plan-a-cloud-deployment", status: "draft", draftDate, category: "Cloud Computing",
    title: "Checklist for planning a cloud deployment",
    description: "Map configuration, storage, ownership, and recovery before launching an application.",
    image: image("pipeline", "Connected lanes carrying streams of data"),
    sections: [
      { id: "map-dependencies", title: "Map dependencies", body: ["List the runtime, databases, queues, and external services the application requires. Record which environments depend on each system and who owns them."] },
      { id: "configuration", title: "Review environment configuration", body: ["Identify settings that differ across environments and check how secrets are supplied. Document the deployment sequence and the checks that show each step succeeded."] },
      { id: "test-recovery", title: "Test recovery", body: ["Practice restarting the application and restoring a nonproduction backup. Define how to detect a failed rollout and who can decide to pause or roll it back."] },
    ],
  },
  {
    slug: "evaluate-emerging-tools", status: "draft", draftDate, category: "Technology Trends",
    title: "Evaluate emerging tools with a small pilot",
    description: "A practical way to assess new technology against an existing workflow.",
    image: image("knowledge", "Layered documents with a glowing search signal"),
    sections: [
      { id: "pick-a-workflow", title: "Pick one workflow", body: ["Choose a task with a clear user and observable output. Record how it works today and which constraint a new tool would need to address."] },
      { id: "set-criteria", title: "Agree on criteria", body: ["Use representative tasks and agree in advance what acceptable quality, effort, and integration would look like. Include failure cases in the pilot."] },
      { id: "make-a-decision", title: "Make a decision", body: ["Summarize what the pilot established, what remains unknown, and what it would take to operate the tool. Keep that record alongside the decision."] },
    ],
  },
];

export const featuredArticle = blogArticles[0];
export const articleHref = (slug: string) => `${routes.blog.href}/${slug}`;
export const articleDate = (article: BlogArticle) => article.status === "published" ? article.publishedOn : article.draftDate;
