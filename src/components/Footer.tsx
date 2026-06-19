"use client";

import React from "react";

export const Footer: React.FC = () => {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-deep text-white relative overflow-hidden pt-[60px] select-none">
      {/* Background Watermark */}
      <img
        className="fwm absolute left-1/2 bottom-[-5%] -translate-x-1/2 w-[128%] max-w-none opacity-[0.05] pointer-events-none z-1"
        src="/fwm_13.png"
        alt="watermark"
      />

      <div className="mx-auto max-w-[1240px] px-6 relative z-10">
        
        {/* Main Columns Grid */}
        <div className="fcols grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1.2fr] gap-[34px] pb-11">
          {/* Brand Column */}
          <div>
            <img className="flogo h-7 mb-[15px]" src="/footer_logo.png" alt="Ventura Forward" />
            <p className="font-sans text-sm opacity-82 leading-[1.7] max-w-sm">
              Wearable local pride that funds the organization. Designed for the 4th-generation Venturans and brand-new neighbors alike.
            </p>
          </div>

          {/* Shop Column */}
          <div>
            <h5 className="font-display text-[18px] font-extrabold uppercase tracking-wider mb-3 opacity-85">Shop</h5>
            <a
              href="#signature"
              onClick={(e) => handleScrollTo(e, "signature")}
              className="font-sans block text-sm opacity-86 mb-2 hover:opacity-100 hover:text-coral transition-all duration-200"
            >
              The Signatures
            </a>
            <a
              href="#the-drop"
              onClick={(e) => handleScrollTo(e, "the-drop")}
              className="font-sans block text-sm opacity-86 mb-2 hover:opacity-100 hover:text-coral transition-all duration-200"
            >
              The Drop
            </a>
            <a
              href="#mission"
              onClick={(e) => handleScrollTo(e, "mission")}
              className="font-sans block text-sm opacity-86 mb-2 hover:opacity-100 hover:text-coral transition-all duration-200"
            >
              Our Mission
            </a>
          </div>

          {/* Details Column */}
          <div>
            <h5 className="font-display text-[18px] font-extrabold uppercase tracking-wider mb-3 opacity-85">Details</h5>
            <a href="#" className="font-sans block text-sm opacity-86 mb-2 hover:opacity-100 hover:text-coral transition-all duration-200">
              About Us
            </a>
            <a href="#" className="font-sans block text-sm opacity-86 mb-2 hover:opacity-100 hover:text-coral transition-all duration-200">
              Civic Projects
            </a>
            <a href="#" className="font-sans block text-sm opacity-86 mb-2 hover:opacity-100 hover:text-coral transition-all duration-200">
              Privacy Policy
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="fbar border-t border-white/14 py-4.5 pb-7 flex justify-between flex-wrap gap-2.5 font-sans text-[12.5px] opacity-70">
          <div>© 2026 Ventura Forward Supply. All rights reserved.</div>
          <div>34.27°N 119.23°W</div>
        </div>

      </div>
    </footer>
  );
};

