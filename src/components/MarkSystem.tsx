"use client";

import React from "react";
import {
  MonogramMark,
  WordmarkMark,
  PierMark,
  PointMark,
  O805Mark,
  CoordsMark,
  StokeMark,
  SunMark,
} from "./mockups/marks";

export const MarkSystem: React.FC = () => {
  const marks = [
    {
      id: "monogram",
      name: "Monogram",
      component: MonogramMark,
      desc: "Downward double-chevron inside a thin ring; reads as a modern VF.",
    },
    {
      id: "wordmark",
      name: "Wordmark",
      component: WordmarkMark,
      desc: "VENTURA over FORWARD in Caslon, split by a row of chevrons.",
    },
    {
      id: "pier",
      name: "The Pier",
      component: PierMark,
      desc: "A single continuous-line Ventura Pier profile with a solid rising sun.",
    },
    {
      id: "point",
      name: "The Point",
      component: PointMark,
      desc: "Minimal coastline/point silhouette with offshore swell arcs.",
    },
    {
      id: "o805",
      name: "805 Utility",
      component: O805Mark,
      desc: "805 set in JetBrains Mono bold with three chevrons beneath.",
    },
    {
      id: "coords",
      name: "Coordinates",
      component: CoordsMark,
      desc: "Chevrons above a mono lockup of 34.27°N / 119.23°W.",
    },
    {
      id: "stoke",
      name: "The Stoke",
      component: StokeMark,
      desc: "'SHARING the Stoke' italic display over a double swell wave.",
    },
    {
      id: "sun",
      name: "Forward Sun",
      component: SunMark,
      desc: "A rising half-sun with sharp rays, signaling a new dawn.",
    },
  ];

  return (
    <section id="the-marks" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 border-t border-zinc-200">
      
      {/* Section Header */}
      <div className="mb-12 border-b border-zinc-200 pb-6">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-tide-600 font-semibold mb-2 block">
          Visual System
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink-900">
          The Marks System
        </h2>
        <p className="mt-3 text-ink-900/70 font-sans max-w-xl text-sm leading-relaxed">
          Drop 01 is built on an original vector visual language. Eight distinct assets representing 
          different aspects of Ventura&apos;s geographic and cultural identity.
        </p>
      </div>

      {/* Grid of Marks */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {marks.map((mark) => {
          const MarkComp = mark.component;
          return (
            <div
              key={mark.id}
              className="bg-white border border-zinc-200/80 p-6 rounded-lg flex flex-col items-center justify-between text-center transition-all duration-300 hover:border-zinc-300 hover:bg-zinc-50/50 hover:shadow-md hover:-translate-y-1 hover:translate-x-1"
            >
              {/* SVG Mark rendering */}
              <div className="w-20 h-20 flex items-center justify-center text-sun-500 mb-6 transition-transform duration-300 hover:scale-108">
                <MarkComp className="w-full h-full" />
              </div>

              {/* Title & Desc */}
              <div className="mt-auto">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-900 font-bold block mb-1">
                  {mark.name}
                </span>
                <p className="text-[11px] text-ink-900/60 leading-relaxed max-w-[160px] mx-auto font-sans">
                  {mark.desc}
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
};
