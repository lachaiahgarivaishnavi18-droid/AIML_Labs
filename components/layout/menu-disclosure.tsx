import type { ReactNode } from "react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import { disclosureTransition } from "@/lib/motion";

function Panel({ children, className, expand }: {
  children: ReactNode;
  className?: string;
  expand: boolean;
}) {
  const present = useIsPresent();
  const reduced = useReducedMotion();
  const closed = reduced ? { opacity: 1 } : expand ? { opacity: 0, height: 0 } : { opacity: 0, y: -6 };
  const opened = reduced ? { opacity: 1 } : expand ? { opacity: 1, height: "auto" } : { opacity: 1, y: 0 };

  return (
    <motion.div className={className} inert={!present} initial={closed} animate={opened} exit={closed}
      transition={reduced ? { duration: 0 } : disclosureTransition}>
      {children}
    </motion.div>
  );
}

export function MenuDisclosure({ id, open, children, className, panelClassName, expand = false }: {
  id: string;
  open: boolean;
  children: ReactNode;
  className?: string;
  panelClassName?: string;
  expand?: boolean;
}) {
  return (
    <div id={id} className={className} inert={!open}>
      <AnimatePresence>
        {open && <Panel className={panelClassName} expand={expand}>{children}</Panel>}
      </AnimatePresence>
    </div>
  );
}
