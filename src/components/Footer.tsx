"use client";

import React from "react";
import { MonogramMark } from "./mockups/marks";

export const Footer: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-white border-t border-zinc-200 py-16 lg:py-20 select-none">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 mb-12">
          
          {/* Brand Info Column (Left 5 cols) */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-2">
              <MonogramMark className="h-7 w-7 text-sun-500" />
              <span className="font-mono text-xs uppercase tracking-widest text-ink-900 font-bold">
                Ventura Forward Supply
              </span>
            </div>
            <p className="text-ink-900/60 text-xs leading-relaxed max-w-xs font-sans">
              Wearable local pride that funds the organization. Designed for the 4th-gen Venturans and brand-new neighbors alike.
            </p>
          </div>

          {/* Links Column 1: Shop (2.5 cols) */}
          <div className="md:col-span-2.5 flex flex-col gap-3">
            <span className="font-mono text-[10.5px] uppercase tracking-widest text-tide-600 font-bold">
              Shop
            </span>
            <ul className="flex flex-col gap-2 font-mono text-xs uppercase tracking-wider text-ink-900/60">
              <li>
                <a
                  href="#the-drop"
                  onClick={(e) => handleScrollTo(e, "the-drop")}
                  className="hover:text-sun-500 transition-colors focus:outline-none"
                >
                  The Drop 01
                </a>
              </li>
              <li>
                <a
                  href="#giveback"
                  onClick={(e) => handleScrollTo(e, "giveback")}
                  className="hover:text-sun-500 transition-colors focus:outline-none"
                >
                  The Giveback
                </a>
              </li>
              <li>
                <a
                  href="#the-marks"
                  onClick={(e) => handleScrollTo(e, "the-marks")}
                  className="hover:text-sun-500 transition-colors focus:outline-none"
                >
                  The Marks
                </a>
              </li>
            </ul>
          </div>

          {/* Links Column 2: The Org */}
          <div className="md:col-span-2.5 flex flex-col gap-3">
            <span className="font-mono text-[10.5px] uppercase tracking-widest text-tide-600 font-bold">
              The Org
            </span>
            <ul className="flex flex-col gap-2 font-mono text-xs uppercase tracking-wider text-ink-900/60">
              <li>
                <a href="#" className="hover:text-sun-500 transition-colors focus:outline-none">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sun-500 transition-colors focus:outline-none">
                  Civic Projects
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sun-500 transition-colors focus:outline-none">
                  Newsletter
                </a>
              </li>
            </ul>
          </div>

          {/* Links Column 3: Support */}
          <div className="md:col-span-2 flex flex-col gap-3">
            <span className="font-mono text-[10.5px] uppercase tracking-widest text-tide-600 font-bold">
              Support
            </span>
            <ul className="flex flex-col gap-2 font-mono text-xs uppercase tracking-wider text-ink-900/60">
              <li>
                <a href="#" className="hover:text-sun-500 transition-colors focus:outline-none">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sun-500 transition-colors focus:outline-none">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-sun-500 transition-colors focus:outline-none">
                  Size Guide
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Meta Row */}
        <div className="border-t border-zinc-200 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-[9.5px] font-mono tracking-widest text-ink-900/40 uppercase">
            <div>
              © 2026 Ventura Forward Supply. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span>34.27°N 119.23°W</span>
              <span className="text-zinc-300">|</span>
              <span>Designed forward by Overlook Strategy</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
