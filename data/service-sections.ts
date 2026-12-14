import { Activity, BarChart3, BrainCircuit, Cloud, Code2, Database, GitBranch, LayoutTemplate, Workflow } from "lucide-react";
import type { SectionItem } from "@/components/sections/main-section";
import { routes } from "./navigation";

interface ServiceSection { id:string; title:string; description:string; icon:SectionItem["icon"]; items:readonly SectionItem[] }

export const serviceSections: readonly ServiceSection[] = [
  {id:"ai-machine-learning",title:"AI & Machine Learning",icon:BrainCircuit,
    description:"Start with a decision, an information gap, or a review-heavy workflow. Select a model only after defining the success criteria.",
    items:[
      {title:"Applied AI",description:"Explore assistants, information extraction, and document search with traceable sources.",href:routes.ai.href,icon:BrainCircuit},
      {title:"Machine Learning",description:"Define a baseline and evaluate classification, regression, or clustering against representative data.",href:routes.ml.href,icon:GitBranch},
    ]},
  {id:"data-science",title:"Data Science & Analytics",icon:Activity,
    description:"Connect analytical questions to the decisions they need to support, then define repeatable ways to check the result.",
    items:[
      {title:"Exploratory Data Science",description:"Profile data, check assumptions, and distinguish useful signals from collection artifacts.",href:"/blog/frame-a-data-science-question",label:"Editorial draft",icon:Activity},
      {title:"Data Analytics",description:"Define reporting periods, metric calculations, and the context users need to interpret trends.",href:"/blog/choosing-metrics-for-dashboards",label:"Editorial draft",icon:BarChart3},
    ]},
  {id:"big-data-engineering",title:"Big Data Engineering",icon:Database,
    description:"Bring operational sources together with explicit data contracts, quality checks, and recovery procedures.",
    items:[
      {title:"Data Pipelines",description:"Plan ingestion, transformation, and validation based on source latency and reporting needs.",href:routes.data.href,icon:Database},
      {title:"Pipeline Reliability",description:"Decide who owns each source, how to replay a failed run, and what should trigger an alert.",href:"/blog/designing-reliable-data-pipelines",label:"Editorial draft",icon:Workflow},
    ]},
  {id:"software-development",title:"Software & Web Development",icon:Code2,
    description:"Design the interface, application logic, and integrations around the work users need to complete.",
    items:[
      {title:"Software Development",description:"Map workflows, clarify interfaces, and implement the smallest useful release around agreed requirements.",href:"/solutions#custom-software",icon:Code2},
      {title:"Web Application Development",description:"Plan accessible browser interfaces, API boundaries, and consistent behavior across screen sizes.",href:"/projects?category=web-applications#project-portfolio",label:"Demonstration projects",icon:LayoutTemplate},
    ]},
  {id:"cloud-automation",title:"Cloud Computing & Automation",icon:Cloud,
    description:"Consider deployment, monitoring, and recovery alongside the work that can be automated.",
    items:[
      {title:"Cloud Computing",description:"Compare deployment models and plan identity, operational boundaries, and ongoing maintenance.",href:routes.cloud.href,icon:Cloud},
      {title:"Business Automation",description:"Identify repetitive steps and define escalation and human review before automating exceptions.",href:"/solutions#intelligent-automation",icon:Workflow},
    ]},
];

