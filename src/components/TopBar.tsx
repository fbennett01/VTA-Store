"use client";

import React from "react";
import { useCart } from "@/lib/cart-context";
import { MonogramMark } from "./mockups/marks";

interface TopBarProps {
  onOpenCart: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenCart }) => {
  const { count } = useCart();

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo / Left Brand */}
          <a
            href="#"
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Ventura Forward Supply Home"
          >
            <MonogramMark className="h-6 w-6 text-sun-500 group-hover:rotate-12 transition-transform duration-200" />
            <span className="font-mono text-xs uppercase tracking-widest text-ink-900 font-bold">
              Ventura Forward <span className="text-sun-500">·</span> Supply
            </span>
          </a>

          {/* Navigation links & Cart Button */}
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-ink-900/75">
              <a
                href="#the-drop"
                onClick={(e) => handleScrollTo(e, "the-drop")}
                className="hover:text-sun-500 transition-colors focus-visible:outline-none"
              >
                The Drop
              </a>
              <a
                href="#giveback"
                onClick={(e) => handleScrollTo(e, "giveback")}
                className="hover:text-sun-500 transition-colors focus-visible:outline-none"
              >
                Giveback
              </a>
              <a
                href="#the-marks"
                onClick={(e) => handleScrollTo(e, "the-marks")}
                className="hover:text-sun-500 transition-colors focus-visible:outline-none"
              >
                The Marks
              </a>
            </nav>

            {/* Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 hover:border-sun-500/50 px-3 py-1.5 rounded transition-all duration-200 text-xs font-mono uppercase tracking-widest text-ink-900 focus-visible:outline-none group"
              aria-label={`Open shopping cart, contains ${count} items`}
            >
              <span>Cart</span>
              <span className="bg-sun-500 text-ink-900 px-1.5 py-0.5 rounded-sm font-bold flex items-center justify-center min-w-[20px] transition-transform duration-200 group-hover:scale-110">
                {count}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
