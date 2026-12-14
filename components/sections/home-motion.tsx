"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Card } from "@/components/ui/card";

const MotionCard = motion.create(Card);

export function HomeMotionCard({children}: {children:ReactNode}) {
  const reduced=useReducedMotion();
  return <MotionCard className="home-card h-full" whileHover={reduced?undefined:{y:-4}}
    transition={{duration:reduced?0:.18}}>{children}</MotionCard>;
}

export function HomeSectionMotion({children}: {children:ReactNode}) {
  const reduced=useReducedMotion();
  return <motion.div className="premium-section-shell" initial={reduced?false:{y:8}}
    whileInView={{y:0}} viewport={{once:true,amount:.1}} transition={{duration:reduced?0:.35}}>
    {children}
  </motion.div>;
}

