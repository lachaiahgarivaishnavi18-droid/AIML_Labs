import Link from "next/link";
import { routes } from "@/data/navigation";
import { siteUrl } from "@/lib/seo";
import { StructuredData } from "./structured-data";

const routeLabels = new Map<string,string>(Object.values(routes).map(route=>[route.href,route.label]));
export function Breadcrumbs({path, label, schemaOnly = false}: {path:string;label?:string;schemaOnly?:boolean}) {
  const parent = path.split("/").slice(0,-1).join("/");
  const name = label ?? routeLabels.get(path);
  if (path === "/" || !name) return null;
  const trail = [{url:"/",name:"Home"}, ...(parent && routeLabels.has(parent) ? [{url:parent,name:routeLabels.get(parent)!}] : []), {url:path,name}];
  return <>
    <StructuredData data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:trail.map(({url,name},i)=>({
      "@type":"ListItem",position:i+1,name,item:siteUrl(url),
    }))}}/>
    {!schemaOnly && <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-4 py-3 text-sm text-slate-700 sm:px-6 lg:px-8">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map(({url,name},i)=><li key={url} className="flex min-w-0 items-baseline gap-2">
          {i>0 && <span aria-hidden="true">/</span>}
          {i===trail.length-1 ? <span aria-current="page" className="break-words">{name}</span> :
            <Link className="underline underline-offset-4" href={url}>{name}</Link>}
        </li>)}
      </ol>
    </nav>}
  </>;
}
