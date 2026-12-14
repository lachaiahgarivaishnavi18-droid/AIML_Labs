import { industries } from "@/data/industries";
import { MainSection } from "../main-section";
import { IndustryCard } from "./industry-card";

const sectors = [
  {id:"healthcare",title:"Healthcare",slugs:["healthcare-life-sciences"]},
  {id:"finance",title:"Banking & Finance",slugs:["banking-financial-services"]},
  {id:"education",title:"Education",slugs:["education-e-learning"]},
  {id:"retail",title:"Retail & E-Commerce",slugs:["retail-e-commerce"]},
  {id:"manufacturing",title:"Manufacturing",slugs:["manufacturing-industrial-operations"]},
  {id:"logistics",title:"Logistics",slugs:["logistics-supply-chain"]},
  {id:"other-industries",title:"Agriculture & Other Industries",slugs:["agriculture-agritech","telecommunications","information-technology","media-entertainment"]},
];

export function IndustryGrid({excluded=new Set<string>()}: {excluded?:Set<string>} = {}) {
  return <div id="industry-sectors"><div id="industry-use-cases" />
    {sectors.map(({id,title,slugs})=>{
      const cards=industries.filter(industry=>slugs.includes(industry.slug)&&!excluded.has(industry.slug));
      return cards.length>0 && <MainSection key={id} id={id} title={title}>
        <ul className={cards.length>1?"home-card-grid":"grid"}>{cards.map(industry=>
          <li key={industry.slug}><IndustryCard industry={industry} featured={cards.length===1}/></li>
        )}</ul>
      </MainSection>;
    })}
  </div>;
}

