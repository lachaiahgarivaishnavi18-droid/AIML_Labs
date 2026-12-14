import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { DeliveryProcess } from "@/components/sections/delivery-process";
import { ManagedListing } from "@/components/sections/managed-content";
import { MainCards, MainCTA, MainSection } from "@/components/sections/main-section";
import { ResourceHero } from "@/components/sections/resources/resource-hero";
import { routes } from "@/data/navigation";
import { serviceSections } from "@/data/service-sections";
import { publicContent } from "@/lib/admin/content";
import { pageMetadata } from "@/lib/seo";

const description="Explore technology services across AI, data engineering, analytics, software development, and cloud.";
export const dynamic="force-dynamic";
export const metadata=pageMetadata(routes.services.href,{title:"Services",description});

export default async function ServicesPage() {
  const {entries}=await publicContent("services");
  return <div className="corporate-main">
    <Breadcrumbs path={routes.services.href} schemaOnly/>
    <ResourceHero tag="Services" title="Technology Services" description={description}
      action={{href:"#service-overview",label:"Explore Services"}}/>
    <MainSection id="service-overview" title="Services Overview" description="Choose a starting point based on the workflow you need to improve.">
      <MainCards items={serviceSections.map(({id,title,description,icon})=>({title,description,icon,href:`#${id}`}))}/>
    </MainSection>
    {serviceSections.map(({id,title,description,items})=><MainSection key={id} id={id} title={title} description={description}>
      {id==="data-science" && <span id="data-analytics"/>}
      {id==="software-development" && <span id="web-applications"/>}
      {id==="cloud-automation" && <span id="business-automation"/>}
      <MainCards items={items}/>
    </MainSection>)}
    <ManagedListing kind="services" entries={entries}/>
    <DeliveryProcess title="Our Service Delivery Process"/>
    <MainCTA id="service-contact" title="Discuss Your Technology Needs" description="Tell us your requirements and what would make the work successful."
      links={[routes.contact,routes.quote]}/>
  </div>;
}

