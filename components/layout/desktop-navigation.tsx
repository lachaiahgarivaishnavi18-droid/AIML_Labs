import { useCallback, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { activePrimaryMenu, primaryMenus, type PrimaryMenu } from "@/data/primary-navigation";
import { useNavigationDismiss } from "@/hooks/use-navigation-dismiss";
import { MenuDisclosure } from "./menu-disclosure";
import { PrimaryMenuContent } from "./primary-menu-content";

type OpenMenu = { id: PrimaryMenu["id"]; pinned: boolean } | null;

function DesktopMenu({menu,mode,setMode}: {menu:PrimaryMenu;mode:OpenMenu;setMode:(value:OpenMenu)=>void}) {
  const pathname=usePathname();
  const region=useRef<HTMLLIElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const close=useCallback(()=>setMode(null),[setMode]);
  const open=mode?.id===menu.id;
  const panel=`desktop-${menu.id}`;
  const current=activePrimaryMenu(pathname)===menu.id;
  useNavigationDismiss(open,region,trigger,close);

  return <li className="primary-nav-item" ref={region}
    onPointerEnter={event=>{if(event.pointerType==="mouse" && !mode?.pinned) setMode({id:menu.id,pinned:false});}}
    onPointerLeave={event=>{
      if(event.pointerType==="mouse" && open && !mode.pinned && !event.currentTarget.contains(document.activeElement)) close();
    }}
    onBlur={event=>{if(open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();}}>
    <button ref={trigger} type="button" className={menu.id==="contact"?"primary-trigger primary-trigger--contact":"primary-trigger"}
      aria-expanded={open} aria-controls={panel} data-active={current}
      onClick={()=>open && mode.pinned ? close() : setMode({id:menu.id,pinned:true})}>
      {menu.label}<ChevronDown size={14} aria-hidden="true"/>
    </button>
    <MenuDisclosure id={panel} open={open} className={`primary-panel-position ${menu.groups.length===1?"primary-panel-compact":""}`}
      panelClassName="primary-panel">
      <PrimaryMenuContent menu={menu} onSelect={close}/>
    </MenuDisclosure>
  </li>;
}

export function DesktopNavigation({ className }: { className: string }) {
  const [mode,setMode]=useState<OpenMenu>(null);
  return <nav className={`primary-desktop ${className}`} aria-label="Primary"><ul>
    {primaryMenus.map(menu=><DesktopMenu key={menu.id} menu={menu} mode={mode} setMode={setMode}/>)}
  </ul></nav>;
}

