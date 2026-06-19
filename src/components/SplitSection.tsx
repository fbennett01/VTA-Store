"use client";

import React from "react";
import { PRODUCTS } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

interface SplitSectionProps {
  onOpenCart: () => void;
}

export const SplitSection: React.FC<SplitSectionProps> = ({ onOpenCart }) => {
  const { addItem } = useCart();
  
  // Find Lined Sunset Tote product
  const toteProduct = PRODUCTS.find((p) => p.id === "wordmark-tote");

  const handleAddToBag = () => {
    if (toteProduct) {
      const colorway = toteProduct.colorways[0];
      addItem(toteProduct, colorway, "OS");
      onOpenCart();
    }
  };

  return (
    <section className="split grid grid-cols-1 md:grid-cols-2 bg-white border-y border-line">
      <div className="relative overflow-hidden select-none">
        <img
          src="/wearing_the_vta_hoodie_at_the_ventura_pier.jpeg"
          alt="Wearing the VTA Hoodie at the Ventura Pier"
          className="w-full h-full object-cover min-h-[460px] md:h-full"
        />
      </div>
      <div className="txt p-8 md:p-[8%] flex flex-col justify-center select-none">
        <div className="lbl font-sans text-xs font-semibold tracking-[0.22em] uppercase text-coral mb-2.5">
          Signature Accessory
        </div>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold uppercase leading-none mb-3.5 tracking-[0.005em] text-navy">
          Lined Sunset Tote
        </h2>
        <p className="font-sans text-mut text-[17px] leading-relaxed mb-6 max-w-[440px]">
          A heavy natural canvas tote, coordinates printed, sun setting lines. Durable construction ready for the farmers market or a long day at the point.
        </p>
        <div className="card-foot flex items-center justify-start gap-[30px] max-w-[320px]">
          <span className="price font-display font-extrabold text-[26px] text-navy leading-none">
            $26.00
          </span>
          <button
            onClick={handleAddToBag}
            className="add font-sans bg-navy hover:bg-coral text-white text-[13px] font-bold tracking-wider uppercase py-2.5 px-[17px] rounded-[34px] transition-all duration-200 cursor-pointer border-none focus-visible:outline-none"
            aria-label="Add Lined Sunset Tote to bag"
          >
            Add to bag
          </button>
        </div>
      </div>
    </section>
  );
};
