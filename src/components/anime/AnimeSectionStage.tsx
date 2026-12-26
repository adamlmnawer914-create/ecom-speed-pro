"use client";

import React from "react";
import { motion } from "framer-motion";

interface AnimeSectionStageProps {
  children: React.ReactNode;
  className?: string;
  showDivider?: boolean;
  delay?: number;
}

export default function AnimeSectionStage({
  children,
  className = "",
  showDivider = true,
  delay = 0,
}: AnimeSectionStageProps) {
  return (
    <div className={`relative w-full ${className}`}>
      {showDivider && (
        <div
          aria-hidden="true"
          className="w-full max-w-5xl mx-auto px-6 my-1 sm:my-2 flex items-center gap-3 pointer-events-none"
        >
          <span className="h-[2px] flex-1 rounded-full anime-energy-divider opacity-75" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#10b981] shrink-0" />
          <span className="h-[2px] flex-1 rounded-full anime-energy-divider opacity-75" />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 38, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{
          duration: 0.65,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
