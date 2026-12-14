import { BrainCircuit, ChartNoAxesCombined, Code2, GitBranch } from "lucide-react";
import { projectHref, type ProjectPreview } from "@/data/projects";
import { MainCards, MainSection } from "../main-section";

const disciplines = [
  {id:"ai-projects",title:"AI Projects",slug:"e-commerce-recommendation-system",icon:BrainCircuit,
    description:"Use a recommendation demonstration to explore ranking, relevance, and what to do when visitor history is limited."},
  {id:"machine-learning-projects",title:"Machine Learning Projects",slug:"customer-churn-prediction",icon:GitBranch,
    description:"Study how a model can flag potential customer churn and how threshold choices affect the team that reviews those flags."},
  {id:"data-science-projects",title:"Data Science Projects",slug:"student-performance-prediction",icon:ChartNoAxesCombined,
    description:"Review an educational example that uses learner signals to explore early support while accounting for uncertainty in the data."},
  {id:"web-application-projects",title:"Web Application Projects",slug:"sales-forecasting-dashboard",icon:Code2,
    description:"Explore how a dashboard can present sales forecasts and make the planning assumptions visible."},
];

export function ProjectDisciplines({projects}: {projects:readonly ProjectPreview[]}) {
  return disciplines.map(({id,title,slug,icon,description})=>{
    const project=projects.find(item=>item.slug===slug);
    return <MainSection key={id} id={id} title={title}>
      <MainCards items={[{title:project?.title??"Explore the Portfolio",description:project?description:"Browse the portfolio to find available demonstration projects and published work.",
        href:project?projectHref(project.slug):"#project-portfolio",label:project?.label,icon}]}/>
    </MainSection>;
  });
}

