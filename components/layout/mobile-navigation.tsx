import { useCallback, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { activePrimaryMenu, primaryMenus, type PrimaryMenu } from "@/data/primary-navigation";
import { useNavigationDismiss } from "@/hooks/use-navigation-dismiss";
import { MenuDisclosure } from "./menu-disclosure";
import { MobileAccordion } from "./mobile-accordion";
import { PrimaryMenuContent } from "./primary-menu-content";

export function MobileNavigation({ className }: { className: string }) {
  const [open,setOpen]=useState(false);
  const [category,setCategory]=useState<PrimaryMenu["id"] | null>(null);
  const pathname=usePathname();
  const region=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const close=useCallback(()=>{setOpen(false);setCategory(null);},[]);
  useNavigationDismiss(open,region,trigger,close);

  return <div className={`primary-mobile ${className}`} ref={region}
    onBlur={event=>{if(event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();}}>
    <button ref={trigger} type="button" className="primary-hamburger" aria-label={open?"Close navigation":"Open navigation"}
      aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>open?close():setOpen(true)}>
      {open?<X aria-hidden="true"/>:<Menu aria-hidden="true"/>}
    </button>
    <MenuDisclosure id="mobile-navigation" open={open} className="mobile-position" panelClassName="primary-mobile-panel">
      <nav aria-label="Primary"><ul className="grid gap-1">
        {primaryMenus.map(menu=><li key={menu.id} className={menu.id==="contact"?"primary-mobile-contact":undefined}>
          <MobileAccordion id={`mobile-${menu.id}`} label={menu.label} open={category===menu.id}
            active={activePrimaryMenu(pathname)===menu.id}
            onToggle={()=>setCategory(category===menu.id?null:menu.id)}>
            <PrimaryMenuContent menu={menu} onSelect={close}/>
          </MobileAccordion>
        </li>)}
      </ul></nav>
    </MenuDisclosure>
  </div>;
}

