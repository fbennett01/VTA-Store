"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface HeroProps {
  onShopClick: () => void;
  onGivebackClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick, onGivebackClick }) => {
  const shouldReduceMotion = useReducedMotion();

  // Chevron transition settings
  const chevronTransition = (delay: number) => ({
    duration: 1.2,
    ease: "easeOut" as const,
    delay,
  });

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] pt-16 pb-20 lg:pt-24 lg:pb-32 border-b border-zinc-200">
      {/* Decorative ambient background glows (very subtle on light theme) */}
      <div className="absolute inset-0 pointer-events-none opacity-25 overflow-hidden">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] aspect-square rounded-full bg-radial from-tide-600/15 to-transparent blur-3xl" />
        <div className="absolute -bottom-[40%] -right-[20%] w-[80%] aspect-square rounded-full bg-radial from-sun-500/8 to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Left Column: Typography and Action */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left order-2 lg:order-1">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-tide-600 font-semibold mb-4 block">
              Drop 01 — Summer &apos;26 <span className="text-zinc-300">·</span> Ventura, CA
            </span>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-ink-900 leading-[1.05] tracking-tight mb-6">
              Wear the town <br />
              <span className="text-sun-500 italic font-semibold relative inline-block group">
                forward
                <span className="text-sun-500/40 font-mono not-italic ml-1">»»»</span>
              </span>
            </h1>
            
            <p className="text-ink-900/80 text-base sm:text-lg max-w-xl mb-10 leading-relaxed font-sans">
              Ventura Forward Supply is wearable local pride that funds the organization. 
              Our inaugural drop is printed locally in Ventura County, supporting beach cleanups, 
              community spotlights, and local business collaboration. 
              Every garment is designed to carry momentum.
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <button
                onClick={onShopClick}
                className="bg-sun-500 hover:bg-sun-400 text-ink-900 px-7 py-3.5 rounded font-mono text-xs font-bold uppercase tracking-widest transition-all duration-200 focus:outline-none flex items-center gap-2 group hover:translate-x-1"
              >
                <span>Shop Drop 01</span>
                <span className="font-bold text-ink-900 group-hover:translate-x-1 transition-transform">»</span>
              </button>
              
              <button
                onClick={onGivebackClick}
                className="border border-zinc-300 hover:border-ink-900 hover:bg-zinc-100/50 text-ink-900 px-7 py-3.5 rounded font-mono text-xs uppercase tracking-widest transition-all duration-200 focus:outline-none"
              >
                The giveback
              </button>
            </div>
          </div>

          {/* Right Column: Custom SVG Composition */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <div className="w-full max-w-[420px] aspect-square relative bg-white border border-zinc-200/80 rounded-xl p-6 sm:p-8 flex items-center justify-center shadow-sm">
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full text-ink-900"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background Grid Lines (Subtle field guide aesthetic) */}
                <line x1="20" y1="160" x2="300" y2="160" stroke="rgba(0,0,0,0.03)" strokeWidth="1" strokeDasharray="5 5" />
                <line x1="160" y1="20" x2="160" y2="300" stroke="rgba(0,0,0,0.03)" strokeWidth="1" strokeDasharray="5 5" />
                <circle cx="160" cy="160" r="120" stroke="rgba(0,0,0,0.02)" strokeWidth="1" />

                {/* Rising Sun Disc */}
                <motion.circle
                  cx="120"
                  cy="150"
                  r="36"
                  fill="#E7A33C"
                  stroke="none"
                  initial={{ scale: 0.9, opacity: 0.8 }}
                  animate={{ scale: 1.0, opacity: 1.0 }}
                  transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                />

                {/* Ventura Pier Profile Line */}
                {/* Deck */}
                <path d="M40 180 L220 180" stroke="#0D1B2A" strokeWidth="4" />
                {/* Pilings */}
                <path d="M60 180 L60 210 M80 180 L80 210 M100 180 L100 210 M120 180 L120 210 M140 180 L140 210 M160 180 L160 210 M180 180 L180 210 M200 180 L200 210" stroke="#0D1B2A" strokeWidth="2.5" />
                {/* Sea Swell / Wave under Pier */}
                <path d="M30 200 Q 80 192 130 200 T 230 200" stroke="#0E6E68" strokeWidth="3" />
                <path d="M40 215 Q 90 208 140 215 T 240 215" stroke="#0E6E68" strokeWidth="2" opacity="0.6" />

                {/* Motion Chevrons Sweeping Forward (Right) */}
                {/* Chevron 3: Opacity 0.32 */}
                <motion.path
                  d="M 210 120 L 235 150 L 210 180"
                  stroke="#E7A33C"
                  strokeWidth="6.5"
                  opacity={0.32}
                  initial={shouldReduceMotion ? {} : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={shouldReduceMotion ? {} : chevronTransition(0.6)}
                />
                
                {/* Chevron 2: Opacity 0.62 */}
                <motion.path
                  d="M 240 120 L 265 150 L 240 180"
                  stroke="#E7A33C"
                  strokeWidth="6.5"
                  opacity={0.62}
                  initial={shouldReduceMotion ? {} : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={shouldReduceMotion ? {} : chevronTransition(0.3)}
                />
                
                {/* Chevron 1: Opacity 1.0 (Full) */}
                <motion.path
                  d="M 270 120 L 295 150 L 270 180"
                  stroke="#E7A33C"
                  strokeWidth="6.5"
                  opacity={1.0}
                  initial={shouldReduceMotion ? {} : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={shouldReduceMotion ? {} : chevronTransition(0)}
                />

                {/* Coordinates Annotation label */}
                <text x="40" y="248" fill="rgba(13, 27, 42, 0.4)" fontSize="9" className="font-mono" letterSpacing="0.1em">
                  VENTURA PIER SECTOR // 34.27°N 119.23°W
                </text>
              </svg>
            </div>
          </div>

        </div>

        {/* Bottom Utility Metadata Row */}
        <div className="mt-16 lg:mt-24 border-t border-zinc-200 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-[10.5px] font-mono tracking-[0.18em] text-ink-900/40 uppercase">
            <div>EST. VENTURA 2014</div>
            <div className="hidden sm:block text-zinc-200">|</div>
            <div>COORDINATES // 34.2727° N, 119.2972° W</div>
            <div className="hidden sm:block text-zinc-200">|</div>
            <div>DROP 01 // EIGHT PIECES (01-08)</div>
          </div>
        </div>

      </div>
    </section>
  );
};
