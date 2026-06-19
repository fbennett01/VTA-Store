"use client";

import React from "react";

export const Giveback: React.FC = () => {
  return (
    <section id="mission" className="bg-navy text-white text-center py-20 lg:py-28 select-none border-y border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="lbl text-xs font-semibold tracking-[0.22em] uppercase text-coral mb-2">
          Our Mission
        </div>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl font-extrabold uppercase leading-none max-w-4xl mx-auto mb-3.5 tracking-[0.005em]">
          MOVING VENTURA <span className="text-coral">FORWARD</span>
        </h2>
        <p className="font-sans max-w-xl mx-auto mb-10 text-[17px] opacity-90 leading-relaxed">
          Ventura Forward is more than a supply shop. We are a community development project investing in the transit, housing, and public space systems that connect our county.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {/* Transit Pillar */}
          <div className="bg-white/5 border border-white/15 rounded-[13px] px-[22px] py-4 min-w-[140px] text-center">
            <div className="text-2xl mb-1.5">🚌</div>
            <h4 className="font-display text-2xl font-extrabold uppercase tracking-wide">Transit</h4>
            <span className="font-sans text-xs opacity-70 block mt-0.5">Public transit networks</span>
          </div>

          {/* Housing Pillar */}
          <div className="bg-white/5 border border-white/15 rounded-[13px] px-[22px] py-4 min-w-[140px] text-center">
            <div className="text-2xl mb-1.5">🏡</div>
            <h4 className="font-display text-2xl font-extrabold uppercase tracking-wide">Housing</h4>
            <span className="font-sans text-xs opacity-70 block mt-0.5">Affordable local housing</span>
          </div>

          {/* Parks Pillar */}
          <div className="bg-white/5 border border-white/15 rounded-[13px] px-[22px] py-4 min-w-[140px] text-center">
            <div className="text-2xl mb-1.5">🌳</div>
            <h4 className="font-display text-2xl font-extrabold uppercase tracking-wide">Parks</h4>
            <span className="font-sans text-xs opacity-70 block mt-0.5">Open spaces & parks</span>
          </div>
        </div>
      </div>
    </section>
  );
};

