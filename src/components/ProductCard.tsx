"use client";

import React, { useState } from "react";
import { Product, Colorway } from "@/lib/types";
import { GarmentMockup } from "./mockups/GarmentMockup";

interface ProductCardProps {
  product: Product;
  index: number;
  onQuickAdd: (product: Product, initialColorway: Colorway) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  onQuickAdd,
}) => {
  const [activeColorway, setActiveColorway] = useState<Colorway>(product.colorways[0]);

  // Format index as [01]
  const formattedIndex = `[${String(index + 1).padStart(2, "0")}`;

  return (
    <div className="group relative flex flex-col justify-between bg-white border border-zinc-200/80 p-5 rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:translate-x-1 hover:border-zinc-300 focus-within:ring-2 focus-within:ring-sun-500/50">
      
      {/* Top Metadata Row */}
      <div className="flex items-center justify-between font-mono text-[10px] tracking-widest text-ink-900/40 uppercase mb-4">
        <span>{formattedIndex}]</span>
        <span>{product.tag}</span>
      </div>

      {/* Mockup Canvas Area */}
      <div className="relative aspect-square w-full bg-zinc-50 rounded border border-zinc-100 flex items-center justify-center p-4 overflow-hidden mb-6">
        <div className="w-full h-full transform group-hover:-translate-y-1.5 group-hover:translate-x-1.5 transition-transform duration-300 ease-out">
          <GarmentMockup
            type={product.type}
            art={product.art}
            garmentColor={activeColorway.garment}
            inkColor={activeColorway.ink}
          />
        </div>
      </div>

      {/* Product Information */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Title & Price */}
          <div className="flex justify-between items-start gap-2 mb-2">
            <h3 className="font-display font-semibold text-[19px] text-ink-900 leading-tight group-hover:text-sun-500 transition-colors">
              {product.name}
            </h3>
            <span className="font-mono text-sm text-sun-500 font-bold">
              ${product.price.toFixed(2)}
            </span>
          </div>
          
          {/* Blurb */}
          <p className="text-ink-900/60 text-xs mb-5 font-sans">
            {product.blurb}
          </p>
        </div>

        {/* Interaction Controls */}
        <div className="mt-auto flex items-center justify-between gap-4 pt-3 border-t border-zinc-100">
          
          {/* Colorway Swatches */}
          <div className="flex items-center gap-1.5" aria-label="Available colors">
            {product.colorways.map((c) => {
              const isActive = c.name === activeColorway.name;
              return (
                <button
                  key={c.name}
                  onClick={() => setActiveColorway(c)}
                  className={`w-5 h-5 rounded-full border transition-all relative ${
                    isActive
                      ? "border-sun-500 scale-110 shadow-sm shadow-sun-500/20"
                      : "border-zinc-200 hover:scale-105"
                  }`}
                  style={{ backgroundColor: c.garment }}
                  title={`${c.name} colorway`}
                  aria-label={`Select ${c.name} colorway`}
                >
                  {/* Subtle inner dot to represent ink color */}
                  <span
                    className="absolute inset-[30%] rounded-full opacity-60"
                    style={{ backgroundColor: c.ink }}
                  />
                </button>
              );
            })}
          </div>

          {/* Quick Add Button */}
          <button
            onClick={() => onQuickAdd(product, activeColorway)}
            className="font-mono text-[10.5px] uppercase tracking-widest text-ink-900 hover:text-sun-500 font-bold flex items-center gap-1.5 py-1 px-2 border border-transparent hover:border-sun-500/30 rounded transition-all duration-200 focus:outline-none"
            aria-label={`Quick add ${product.name} to cart`}
          >
            <span>Quick add</span>
            <span className="text-[12px]">»</span>
          </button>

        </div>
      </div>

    </div>
  );
};
