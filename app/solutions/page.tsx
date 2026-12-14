import { BrainCircuit, Activity, ChartNoAxesCombined, Workflow, Code2, Building2 } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { MainCards, MainCTA, MainSection } from "@/components/sections/main-section";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { routes } from "@/data/navigation";
import { pageMetadata } from "@/lib/seo";

const topics = [
  {id:"ai-solutions",title:"AI Solutions",description:"Use language, vision, or retrieval models where they can support a defined task and where their output can be evaluated.",
    items:[{title:"Applied AI Workflows",description:"Learn where models can support knowledge access, classification, and document review.",href:routes.ai.href,icon:BrainCircuit}]},
  {id:"predictive-analytics",title:"Predictive Analytics",description:"Use historical observations to estimate demand, risk, or other outcomes. Compare forecasts with a baseline before acting.",
    items:[{title:"Sales Forecasting Dashboard",description:"See a demonstration of forecasting and uncertainty in a planning dashboard.",href:"/projects/sales-forecasting-dashboard",label:"Demo project",icon:Activity}]},
  {id:"business-intelligence",title:"Business Intelligence",description:"Bring metrics, reporting windows, and decision context into a consistent view that teams can use.",
    items:[{title:"Decision-ready Metrics",description:"Work through the questions a useful dashboard should answer before choosing its charts.",href:"/blog/choosing-metrics-for-dashboards",label:"Editorial draft",icon:ChartNoAxesCombined}]},
  {id:"intelligent-automation",title:"Intelligent Automation",description:"Reduce repetitive work while making exceptions, escalation paths, and human review explicit.",
    items:[{title:"Automation Opportunities",description:"Identify which steps can be handled with rules and where model-assisted decisions need human review.",href:"/services#business-automation",icon:Workflow}]},
  {id:"custom-software",title:"Custom Software Solutions",description:"Translate a specific workflow into a product, integration, or interface with a clear release and validation plan.",
    items:[{title:"Software & Web Development",description:"Explore development options for browser-based workflows and integrations.",href:"/services#software-development",icon:Code2}]},
  {id:"industry-solutions",title:"Industry-specific Solutions",description:"Design for the context in which people work, including sector constraints, review responsibilities, and available data.",
    items:[{title:"Industry Applications",description:"Browse potential uses across healthcare, banking, education, retail, manufacturing, and other industries.",href:routes.industries.href,icon:Building2}]},
];

const description="Explore practical applications of AI, analytics, automation, and software engineering for business workflows.";
export const metadata=pageMetadata(routes.solutions.href,{title:"Solutions",description});

export default function SolutionsPage() {
  return <div className="corporate-main">
    <Breadcrumbs path={routes.solutions.href} schemaOnly/>
    <ResourceHero tag="Solutions" title="Technology Solutions for Business Workflows" description={description}
      action={{href:"#ai-solutions",label:"Explore Solutions"}}/>
    {topics.map(({id,title,description,items})=><MainSection key={id} id={id} title={title} description={description}>
      <MainCards items={items}/>
    </MainSection>)}
    <MainCTA id="solution-contact" title="Discuss Your Requirements" description="Share the work you want to improve, the people involved, and the outcome you need."
      links={[routes.contact,routes.proposal]}/>
  </div>;
}

