import { Blocks, BriefcaseBusiness, Building2, Cpu, FolderKanban, Layers3, Library, MessageSquare, Workflow } from "lucide-react";
import type { PrimaryMenu } from "@/data/primary-navigation";
import { NavigationLink } from "./navigation-link";

const icons = {company:Building2,services:Layers3,solutions:Workflow,industries:Blocks,projects:FolderKanban,
  technologies:Cpu,resources:Library,careers:BriefcaseBusiness,contact:MessageSquare};

export function PrimaryMenuContent({menu,onSelect}: {menu:PrimaryMenu;onSelect:()=>void}) {
  const Icon=icons[menu.id];
  return <div className="primary-menu-grid">
    {menu.groups.map(group=><div className="primary-menu-group" key={group.title}>
      <p className="primary-menu-heading"><Icon size={17} aria-hidden="true"/>{group.title}</p>
      <ul>{group.items.map(route=><li key={route.href}><NavigationLink route={route} className="primary-menu-link" described onSelect={onSelect}/></li>)}</ul>
    </div>)}
  </div>;
}

