"use client";

import React from "react";
import { useCart } from "@/lib/cart-context";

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
    <div className="w-full select-none">
      {/* Announcement Bar */}
      <div className="bg-coral text-white text-center text-[13px] font-semibold tracking-wider py-[9px] px-4 leading-normal">
        FREE U.S. SHIPPING OVER $75 &nbsp;·&nbsp; <b>Every order moves Ventura forward.</b>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-line bg-paper/93 backdrop-blur-md">
        <div className="mx-auto max-w-[1240px] px-[6%]">
          <div className="flex h-[66px] items-center justify-between">
            {/* Logo / Left Brand */}
            <a
              href="#top"
              onClick={(e) => handleScrollTo(e, "top")}
              className="flex items-center group focus:outline-none"
              aria-label="Ventura Forward Goods Home"
            >
              <img
                src="/ventura_forward.png"
                alt="Ventura Forward Logo"
                className="h-6 object-contain"
              />
            </a>

            {/* Navigation links & Cart Button */}
            <div className="flex items-center gap-[30px]">
              <nav className="hidden md:flex items-center gap-[30px] font-display text-[15px] uppercase tracking-wider text-navy font-semibold">
                <a
                  href="#signature"
                  onClick={(e) => handleScrollTo(e, "signature")}
                  className="hover:text-coral transition-colors focus-visible:outline-none"
                >
                  Signature
                </a>
                <a
                  href="#shop"
                  onClick={(e) => handleScrollTo(e, "shop")}
                  className="hover:text-coral transition-colors focus-visible:outline-none"
                >
                  Shop
                </a>
                <a
                  href="#mission"
                  onClick={(e) => handleScrollTo(e, "mission")}
                  className="hover:text-coral transition-colors focus-visible:outline-none"
                >
                  Our City
                </a>
                <a
                  href="#about"
                  onClick={(e) => handleScrollTo(e, "about")}
                  className="hover:text-coral transition-colors focus-visible:outline-none"
                >
                  About
                </a>
              </nav>

              {/* Cart Trigger Button styled like the reference .bag class */}
              <button
                onClick={onOpenCart}
                className="flex items-center gap-2 bg-navy hover:bg-deep px-[17px] py-[9px] rounded-[40px] text-white text-[14px] font-bold uppercase tracking-wider transition-colors duration-200 cursor-pointer focus-visible:outline-none"
                aria-label={`Open shopping cart, contains ${count} items`}
              >
                <span>Bag</span>
                <span>({count})</span>
              </button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};
