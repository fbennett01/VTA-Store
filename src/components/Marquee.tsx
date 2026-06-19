"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const Marquee: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  // The text content with styled separators
  const items = [
    "VENTURA FORWARD",
    "SHARE THE STOKE",
    "805",
    "KEEP VENTURA MOVING FORWARD",
  ];

  const trackContent = (
    <div className="flex items-center flex-shrink-0 pr-0">
      {items.map((item, idx) => (
        <span key={idx} className="font-display font-extrabold text-[22px] uppercase tracking-wider text-white flex items-center">
          <span>{item}</span>
          <b className="text-coral mx-5 font-bold">✦</b>
        </span>
      ))}
    </div>
  );

  return (
    <div className="relative w-full overflow-hidden bg-navy py-[13px] select-none flex">
      {shouldReduceMotion ? (
        <div className="flex w-full justify-around overflow-x-auto custom-scrollbar">
          {items.map((item, idx) => (
            <div key={idx} className="flex items-center whitespace-nowrap font-display font-extrabold text-[22px] uppercase tracking-wider text-white">
              <span>{item}</span>
              <b className="text-coral mx-5 font-bold">✦</b>
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          className="flex whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 28,
            repeat: Infinity,
          }}
        >
          {/* Render four times to ensure full width seamless loop */}
          {trackContent}
          {trackContent}
          {trackContent}
          {trackContent}
        </motion.div>
      )}
    </div>
  );
};
