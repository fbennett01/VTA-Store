"use client";

import React, { useState } from "react";
import { Product, Colorway } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  index: number;
  onQuickAdd: (product: Product, initialColorway: Colorway) => void;
  badge?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  onQuickAdd,
  badge = "",
}) => {
  const [activeColorway, setActiveColorway] = useState<Colorway>(product.colorways[0]);

  // Format index as [01] for the utility labels if needed, but we follow reference style
  const formattedIndex = `[${String(index + 1).padStart(2, "0")}]`;

  return (
    <article className="product-card">
      {/* Card Image Area */}
      <div className="card-img relative aspect-square bg-[#ECEAE5] overflow-hidden select-none">
        {/* Badge */}
        {badge && (
          <span className="badge absolute top-3 left-3 bg-black text-white font-sans text-[11px] font-bold tracking-[0.12em] py-1.5 px-[11px] rounded-[30px] z-10 leading-none">
            {badge}
          </span>
        )}

        {/* High-res garment mockup JPEG */}
        <img
          src={activeColorway.image || "/vta_tee.jpeg"}
          alt={`${product.name} in ${activeColorway.name}`}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card Info Details */}
      <div className="card-body p-[18px] sm:p-5 flex flex-col justify-between flex-1">
        <div>
          {/* Caslon Title */}
          <h3 className="font-display font-extrabold text-[27px] tracking-normal text-ink mb-1.5 uppercase leading-[0.92]">
            {product.name}
          </h3>
          
          {/* Subtext description */}
          <p className="font-sans text-mut text-[14px] leading-normal mb-4">
            {product.blurb}
          </p>
        </div>

        {/* Interactive Controls Row */}
        <div className="mt-auto flex items-end justify-between gap-4 pt-3 border-t border-line">
          {/* Colorway Swatches (Only render if product has multiple colorways) */}
          <div className="flex flex-col gap-1.5">
            {product.colorways.length > 1 && (
              <div className="flex items-center gap-1.5" aria-label="Available colors">
                {product.colorways.map((c) => {
                  const isActive = c.name === activeColorway.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => setActiveColorway(c)}
                      className={`w-4.5 h-4.5 rounded-full border transition-all relative ${
                        isActive
                          ? "border-coral scale-110 shadow-sm shadow-coral/20"
                          : "border-zinc-200 hover:scale-105"
                      }`}
                      style={{ backgroundColor: c.garment }}
                      title={`${c.name} colorway`}
                      aria-label={`Select ${c.name} colorway`}
                    >
                      {/* Inner dot representing ink color */}
                      <span
                        className="absolute inset-[30%] rounded-full opacity-60"
                        style={{ backgroundColor: c.ink }}
                      />
                    </button>
                  );
                })}
              </div>
            )}
            {/* Price */}
            <span className="price font-display font-extrabold text-[26px] text-navy leading-none">
              ${product.price.toFixed(2)}
            </span>
          </div>

          {/* Add to Bag CTA matching the reference .add button */}
          <button
            onClick={() => onQuickAdd(product, activeColorway)}
            className="add font-sans bg-navy hover:bg-coral text-white text-[13px] font-bold tracking-wider uppercase py-2.5 px-[17px] rounded-[34px] transition-colors duration-200 cursor-pointer border-none focus-visible:outline-none"
            aria-label={`Add ${product.name} to bag`}
          >
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
};
