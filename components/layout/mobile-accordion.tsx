import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { MenuDisclosure } from "./menu-disclosure";

export function MobileAccordion({ id, label, children, open, active, onToggle }: {
  id: string;
  label: ReactNode;
  children: ReactNode;
  open: boolean;
  active?: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <button type="button" className="nav-item accordion-trigger" aria-expanded={open}
        aria-controls={id} data-active={active} onClick={onToggle}>
        <span className="flex min-w-0 items-center gap-3">{label}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <MenuDisclosure id={id} open={open} className="overflow-hidden" expand>
        {children}
      </MenuDisclosure>
    </>
  );
}
