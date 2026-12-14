import { BookOpen, BrainCircuit, ChartNoAxesCombined, FileQuestion, FolderKanban, Library } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { MainCards, MainCTA, MainSection } from "@/components/sections/main-section";
import { ResourceCard } from "@/components/sections/resources/resource-card";
import { ResourceExplorer } from "@/components/sections/resources/resource-explorer";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { routes } from "@/data/navigation";
import { knowledgeCategories, knowledgeResources } from "@/data/knowledge-hub";
import { pageMetadata } from "@/lib/seo";

const description="Find articles, tutorials, technology guides, learning resources, project ideas, and answers to common questions.";
export const metadata=pageMetadata(routes.knowledge.href,{title:"Resources & Knowledge Hub",description});

const topics=[
  {id:"latest-articles",title:"Latest Articles",description:"Browse published insights and clearly marked editorial drafts.",items:[
    {title:"Blog & Insights",description:"Read short pieces on model validation, data reliability, and making reporting useful.",href:routes.blog.href,icon:BookOpen},
  ]},
  {id:"ai-insights",title:"AI & ML Insights",description:"Explore what makes a model suitable for a real workflow.",items:[
    {title:"Model Readiness",description:"Consider baselines, errors that matter to users, and where human review is needed.",href:"/blog/validate-before-deploying-an-ai-model",label:"Editorial draft",icon:BrainCircuit},
  ]},
  {id:"data-science-tutorials",title:"Data Science Tutorials",description:"Start with small, reproducible activities before working with larger datasets.",items:[
    {title:"Inspect a CSV File with Python",description:"Check columns and candidate quality issues as a first step in exploratory analysis.",href:"/blog/inspect-a-csv-with-python",label:"Editorial draft",icon:ChartNoAxesCombined},
  ]},
  {id:"technology-guides",title:"Technology Guides",description:"Use practical checklists to discuss design decisions and operating constraints.",items:[
    {title:"Planning a Cloud Deployment",description:"Work through operational questions about ownership, boundaries, and recovery.",href:"/blog/plan-a-cloud-deployment",label:"Editorial draft",icon:Library},
    {title:"Designing for Reliable Analytics",description:"Explore how data ownership and replay procedures make pipelines easier to operate.",href:"/blog/designing-reliable-data-pipelines",label:"Editorial draft",icon:Library},
  ]},
  {id:"resource-case-studies",title:"Case Studies",description:"See how a business problem can be translated into a technical approach.",items:[
    {title:"Illustrative Case Studies",description:"Review proposed architectures, implementation steps, and lessons from example scenarios.",href:routes.studies.href,label:"Illustrative examples",icon:FolderKanban},
  ]},
  {id:"resource-faq",title:"Frequently Asked Questions",description:"Find quick answers about the company, enquiries, and learning opportunities.",items:[
    {title:"Company and Service FAQs",description:"Start here if you want to understand how to discuss a project or find the right team.",href:routes.faq.href,icon:FileQuestion},
  ]},
];

export default function KnowledgeHubPage() {
  return <div className="corporate-main">
    <Breadcrumbs path={routes.knowledge.href} schemaOnly/>
    <ResourceHero tag="Resources" title="Resources & Knowledge Hub" description={description}
      action={{href:"#resources-library",label:"Explore Resources"}}/>
    {topics.map(({id,title,description,items})=><MainSection key={id} id={id} title={title} description={description}>
      <MainCards items={items}/>
    </MainSection>)}
    <MainSection id="resources-library" title="Search the Knowledge Hub" description="Filter the resource collection by topic or search by keyword.">
      <ResourceExplorer label="resources" categories={knowledgeCategories} items={knowledgeResources.map(resource=>({
        id:resource.href,category:resource.category,
        searchText:`${resource.title} ${resource.description} ${resource.category}`,
        card:<ResourceCard resource={resource}/>,
      }))}/>
    </MainSection>
    <MainCTA id="knowledge-next" title="Find Your Next Resource" description="Use the Knowledge Hub to find a guide, a tutorial, or a practical project example."
      links={[{href:"#resources-library",label:"Browse the Knowledge Hub"},routes.training]}/>
  </div>;
}

