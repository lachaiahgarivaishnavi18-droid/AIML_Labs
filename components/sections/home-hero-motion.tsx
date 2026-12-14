"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function HomeHeroMotion({copy,visual}: {copy:ReactNode;visual:ReactNode}) {
  const reduced=useReducedMotion();
  return <div className="premium-hero-grid">
    <motion.div className="premium-hero-copy" initial={reduced?false:{opacity:.88,y:14}}
      animate={{opacity:1,y:0}} transition={{duration:reduced?0:.5}}>{copy}</motion.div>
    <motion.div className="premium-hero-image" initial={reduced?false:{opacity:.85,y:10}}
      animate={{opacity:1,y:0}} transition={{duration:reduced?0:.6}}>{visual}</motion.div>
  </div>;
}

