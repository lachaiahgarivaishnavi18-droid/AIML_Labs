import { moreNavigation } from "@/data/navigation";
import { MegaMenuCategory } from "./mega-menu-category";
import { MenuDisclosure } from "./menu-disclosure";

export function MegaMenu({ open, onSelect }: { open: boolean; onSelect: () => void }) {
  return (
    <MenuDisclosure id="desktop-more" open={open} className="mega-position" panelClassName="mega-panel">
      <div className="mega-grid">
        {moreNavigation.map((group) => <MegaMenuCategory key={group.id} group={group} onSelect={onSelect} />)}
      </div>
    </MenuDisclosure>
  );
}
