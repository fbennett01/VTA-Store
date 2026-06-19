"use client";

import React from "react";

export const Giveback: React.FC = () => {
  return (
    <section id="giveback" className="bg-sand-100 text-ink-900 py-20 lg:py-28 select-none border-y border-zinc-200/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-widest text-tide-600 font-bold mb-3 block">
              Civic Impact
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
              Wearable local pride <br />
              that funds the community.
            </h2>
            <p className="font-sans text-base sm:text-lg text-ink-900/80 leading-relaxed max-w-xl">
              A portion of every order goes back into Ventura County — beach cleanups, 
              community events, and spotlights for small businesses finding their footing.
            </p>
          </div>

          {/* Right Stat Cards Column */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Stat 1 */}
            <div className="bg-white/80 border border-sand-200 p-6 rounded flex flex-col justify-between h-36 shadow-xs">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-900/50">
                Founded
              </span>
              <span className="font-display text-3xl sm:text-4xl font-bold">
                2014
              </span>
            </div>

            {/* Stat 2 */}
            <div className="bg-white/80 border border-sand-200 p-6 rounded flex flex-col justify-between h-36 shadow-xs">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-900/50">
                County
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                100% <br />
                <span className="text-xs font-mono uppercase tracking-wider text-ink-900/70 font-semibold block mt-1">
                  Local Print
                </span>
              </span>
            </div>

            {/* Stat 3 */}
            <div className="bg-white/80 border border-sand-200 p-6 rounded flex flex-col justify-between h-36 shadow-xs">
              <span className="font-mono text-xs uppercase tracking-wider text-ink-900/50">
                Impact
              </span>
              <span className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                ↑ Proceeds <br />
                <span className="text-xs font-mono uppercase tracking-wider text-ink-900/70 font-semibold block mt-1">
                  To local org
                </span>
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
