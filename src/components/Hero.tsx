"use client";

import React from "react";

interface HeroProps {
  onShopClick: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  onGivebackClick: (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopClick, onGivebackClick }) => {
  return (
    <section className="relative min-h-[82vh] flex items-end overflow-hidden text-white bg-deep select-none">
      {/* Background Image */}
      <img
        src="/hero_bg.jpeg"
        alt="Ventura Coastline Background"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Scrim Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#082F7B]/25 to-[#082050]/86 z-10 pointer-events-none" />

      {/* Inner Container */}
      <div className="relative z-20 mx-auto w-full max-w-[1240px] px-[6%] pb-[7vh] pt-20">
        <div className="max-w-[820px]">
          {/* Eyebrow / Kick */}
          <span className="font-sans text-[13px] font-semibold tracking-[0.3em] uppercase opacity-92 mb-3 block leading-normal">
            VFW GOODS DROP 01
          </span>

          {/* Heading */}
          <h1 className="font-display font-black text-white leading-[0.92] uppercase tracking-normal m-0 drop-shadow-[0_2px_30px_rgba(0,0,0,0.25)] text-[72px] sm:text-[11vw] lg:text-[140px] xl:text-[160px]">
            VENTURA FORWARD
          </h1>

          {/* Description */}
          <p className="font-sans text-[16px] sm:text-[2vw] lg:text-[20px] max-w-[520px] mt-3.5 mb-6.5 opacity-96 leading-relaxed">
            Wearable local pride that funds the org. Premium local-pride merch drop for Ventura, CA. 100% of store proceeds fund local community organizing, transit advocacy, and public space activation.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-[13px]">
            {/* Shop the Drop */}
            <a
              href="#signature"
              onClick={(e) => {
                // Smooth scroll helper
                const el = document.getElementById("signature");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="font-sans font-bold tracking-wider uppercase text-[14px] px-8 py-[15px] rounded-[46px] bg-coral border-2 border-transparent text-white transition-all duration-220 cursor-pointer inline-block hover:bg-white hover:text-navy hover:-translate-y-0.5"
            >
              Shop the goods
            </a>

            {/* The Mission */}
            <a
              href="#mission"
              onClick={(e) => {
                // Smooth scroll helper
                const el = document.getElementById("mission");
                if (el) {
                  e.preventDefault();
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="font-sans font-bold tracking-wider uppercase text-[14px] px-8 py-[15px] rounded-[46px] bg-transparent border-2 border-white/70 text-white transition-all duration-220 cursor-pointer inline-block hover:bg-white hover:text-navy"
            >
              Our mission
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
