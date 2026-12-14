import { routes } from "./navigation";
import type { SiteRoute } from "@/types/navigation";

type MenuIcon = "company" | "services" | "solutions" | "industries" | "projects" | "technologies" | "resources" | "careers" | "contact";
interface MenuGroup { title: string; items: readonly SiteRoute[] }
export interface PrimaryMenu { id: MenuIcon; label: string; href: string; groups: readonly MenuGroup[] }

const item = (label: string, href: SiteRoute["href"], description: string): SiteRoute => ({label,href,description});
const service = (slug: string, label: string, description: string) => item(label,`/services#${slug}`,description);
const industry = (slug: string, label: string, description: string) => item(label,`/industries/${slug}`,description);
const project = (slug: string, label: string, description: string) => item(label,`/projects?category=${slug}#project-portfolio`,description);

export const serviceTopics = [
  service("data-science","Data Science","Explore data, test hypotheses, and build models for practical decisions."),
  service("data-analytics","Data Analytics","Turn operational data into reports, metrics, and decision support."),
  service("software-development","Software Development","Scope software around business workflows and delivery needs."),
  service("web-applications","Web Application Development","Design and build accessible browser-based applications."),
  service("business-automation","Business Automation","Identify repetitive work and design workflows with appropriate review."),
] as const;

export const solutionTopics = [
  { id:"predictive-analytics",title:"Predictive Analytics",description:"Use historical data to explore future demand, risk, and operational outcomes.",href:routes.ml.href },
  { id:"business-intelligence",title:"Business Intelligence",description:"Bring business metrics and reporting together to support everyday decisions.",href:"/services#data-analytics" },
  { id:"intelligent-automation",title:"Intelligent Automation",description:"Reduce routine work with automation and keep people involved where judgment matters.",href:"/services#business-automation" },
  { id:"data-driven-solutions",title:"Data-driven Solutions",description:"Connect, prepare, and validate data so teams can use it with confidence.",href:routes.data.href },
  { id:"custom-software",title:"Custom Software Solutions",description:"Design applications around the workflows and integration needs of your team.",href:"/services#software-development" },
] as const;

const solutionLinks = solutionTopics.map(topic=>item(topic.title,topic.id==="data-driven-solutions" ? routes.data.href : `/solutions#${topic.id}`,topic.description));

export const primaryMenus: readonly PrimaryMenu[] = [
  {id:"company",label:"About",href:routes.about.href,groups:[
    {title:"The company",items:[item("About AIML Labs",routes.about.href,"Get to know AIML Labs."),routes.team,routes.leadership,routes.culture]},
    {title:"Purpose and direction",items:[{...routes.mission,label:"Mission & Vision"},routes.timeline,routes.why,routes.profile]},
  ]},
  {id:"services",label:"Services",href:routes.services.href,groups:[
    {title:"AI and data",items:[routes.ai,routes.ml,serviceTopics[0],serviceTopics[1],{...routes.data,label:"Big Data Engineering"}]},
    {title:"Software and cloud",items:[item("All Services",routes.services.href,"View the service catalogue."),serviceTopics[2],serviceTopics[3],routes.cloud,serviceTopics[4]]},
  ]},
  {id:"solutions",label:"Solutions",href:routes.solutions.href,groups:[
    {title:"AI and analytics",items:[item("AI Solutions","/solutions#ai-solutions","Explore applied AI opportunities."),...solutionLinks.slice(0,2)]},
    {title:"Workflow and engineering",items:[...solutionLinks.slice(2),item("All Solutions",routes.solutions.href,"Compare the solution areas.")] },
  ]},
  {id:"industries",label:"Industries",href:routes.industries.href,groups:[
    {title:"People and markets",items:[industry("healthcare-life-sciences","Healthcare","Data and software for healthcare workflows."),industry("banking-financial-services","Banking & Finance","Risk, reporting, and analytics workflows."),industry("education-e-learning","Education","Learning systems and education analytics."),industry("retail-e-commerce","Retail & E-Commerce","Demand, inventory, and digital commerce.")]},
    {title:"Operations and infrastructure",items:[item("All Industries",routes.industries.href,"Explore the industry overview."),industry("manufacturing-industrial-operations","Manufacturing","Inspection and production visibility."),industry("logistics-supply-chain","Logistics","Shipment and supply chain operations."),industry("agriculture-agritech","Agriculture","Data applications in agriculture."),industry("telecommunications","Telecommunications","Network and service operations.")]},
  ]},
  {id:"projects",label:"Projects",href:routes.projects.href,groups:[
    {title:"Portfolio",items:[item("All Projects",routes.projects.href,"Browse the project portfolio."),project("artificial-intelligence","Artificial Intelligence Projects","Explore AI demonstrations."),project("machine-learning","Machine Learning Projects","Browse examples of model development."),project("data-science","Data Science Projects","Explore applied data projects."),project("data-analytics","Data Analytics Projects","Browse analysis and reporting examples."),project("web-applications","Web Applications","Explore application demonstrations."),routes.studies]},
  ]},
  {id:"technologies",label:"Technologies",href:routes.stack.href,groups:[
    {title:"Tools and platforms",items:[routes.stack,item("Python","/training/python-programming","Explore the Python learning outline."),routes.cloud,routes.data]},
    {title:"AI and research",items:[routes.ai,routes.ml,routes.research]},
  ]},
  {id:"resources",label:"Resources",href:routes.knowledge.href,groups:[
    {title:"Learn and explore",items:[routes.blog,routes.knowledge,routes.studies,routes.whitepapers]},
    {title:"Information and downloads",items:[routes.faq,routes.news,routes.downloads]},
  ]},
  {id:"careers",label:"Careers",href:routes.careers.href,groups:[
    {title:"Learning and careers",items:[routes.training,routes.internships,routes.careers,routes.student,routes.workshops,routes.placement]},
  ]},
  {id:"contact",label:"Contact Us",href:routes.contact.href,groups:[
    {title:"Start a conversation",items:[item("Contact Information",routes.contact.href,"Find our contact details and enquiry form."),routes.enquiries,item("HR Enquiries","/contact#hr-enquiries","Find the HR team’s contact details."),item("Get a Quote",routes.quote.href,"Share your project goals and requirements."),routes.proposal]},
  ]},
];


export function activePrimaryMenu(pathname: string) {
  const exact = primaryMenus.find(menu=>menu.href===pathname || pathname.startsWith(menu.href+"/"));
  if (exact) return exact.id;
  return primaryMenus.find(menu=>menu.groups.some(group=>group.items.some(({href})=>{
    const link = href.split(/[?#]/)[0];
    return link!=="/" && (pathname===link || pathname.startsWith(link+"/"));
  })))?.id;
}
