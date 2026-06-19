"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const Marquee: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const items = [
    "Wear the town forward",
    "Sharing the stoke",
    "Est. Ventura 2014",
    "Let's go",
    "34.27°N 119.23°W",
    "Printed locally",
    "Drop 01",
  ];

  // The scrolling track content
  const trackContent = (
    <div className="flex items-center gap-12 flex-shrink-0 pr-12">
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <span>{item}</span>
          <span className="text-ink-900/40">»»»</span>
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden bg-sun-500 text-ink-900 py-2.5 select-none font-mono text-[11px] uppercase tracking-widest font-bold border-b border-sun-400/50 flex">
      {shouldReduceMotion ? (
        <div className="flex w-full justify-around py-0.5 overflow-x-auto custom-scrollbar">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 whitespace-nowrap">
              <span>{item}</span>
              {idx < items.length - 1 && <span className="text-ink-900/40">»»»</span>}
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 38,
            repeat: Infinity,
          }}
        >
          {/* Render twice for seamless loop */}
          {trackContent}
          {trackContent}
          {trackContent}
          {trackContent}
        </motion.div>
      )}
    </div>
  );
};
