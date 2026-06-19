"use client";

import React from "react";
import { Product, Colorway } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface DropGridProps {
  products: Product[];
  onQuickAdd: (product: Product, initialColorway: Colorway) => void;
}

export const DropGrid: React.FC<DropGridProps> = ({ products, onQuickAdd }) => {
  return (
    <section id="the-drop" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16 border-b border-zinc-200 pb-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-tide-600 font-semibold mb-2 block">
            The Drop 01 // Summer 2026 Collection
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink-900">
            Eight pieces. One direction.
          </h2>
        </div>
        <div className="font-mono text-[10px] tracking-widest text-ink-900/40 uppercase">
          [SCROLL DOWN FOR DETAILED SPECIFICATIONS]
        </div>
      </div>

      {/* Editorial Grid (4-col desktop -> 2 -> 1, hairline dividers) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200/50 rounded-lg overflow-hidden border border-zinc-200/60">
        {products.map((product, index) => (
          <div key={product.id} className="bg-white p-1">
            <ProductCard
              product={product}
              index={index}
              onQuickAdd={onQuickAdd}
            />
          </div>
        ))}
      </div>

    </section>
  );
};
