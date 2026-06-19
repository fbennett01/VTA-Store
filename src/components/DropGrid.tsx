"use client";

import React from "react";
import { Product, Colorway } from "@/lib/types";
import { ProductCard } from "./ProductCard";

interface DropGridProps {
  products: Product[];
  onQuickAdd: (product: Product, initialColorway: Colorway) => void;
}

export const DropGrid: React.FC<DropGridProps> = ({ products, onQuickAdd }) => {
  // Separate signature items from general drop items
  const signatureIds = ["vta-hoodie", "vta-tee", "vta-cap"];
  const signatureProducts = products.filter((p) => signatureIds.includes(p.id));
  const dropProducts = products.filter((p) => !signatureIds.includes(p.id));

  return (
    <div className="w-full select-none">
      {/* 1. The Signatures Section */}
      <section id="signature" className="mx-auto max-w-[1240px] px-[6%] py-[72px] bg-paper">
        <div className="mb-9">
          <span className="font-sans text-[13px] font-semibold tracking-[0.22em] text-coral uppercase mb-2.5 block leading-none">
            The Signatures
          </span>
          <h2 className="font-display font-black text-ink uppercase tracking-wider text-[40px] sm:text-[6vw] lg:text-[76px] leading-[0.92] mb-1.5">
            The black collection.
          </h2>
          <p className="font-sans text-mut text-[17px] max-w-[560px] leading-relaxed">
            Three essentials, one mark. The VTA arrow in white on black — simple, clean, unmistakably Ventura.
          </p>
        </div>

        {/* 3-Column Grid for Signatures */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {signatureProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onQuickAdd={onQuickAdd}
              badge="SIGNATURE"
            />
          ))}
        </div>
      </section>

      {/* 2. The Drop Section */}
      <section id="shop" className="mx-auto max-w-[1240px] px-[6%] py-[72px] bg-paper">
        <div className="mb-9">
          <span className="font-sans text-[13px] font-semibold tracking-[0.22em] text-coral uppercase mb-2.5 block leading-none">
            The Drop
          </span>
          <h2 className="font-display font-black text-ink uppercase tracking-wider text-[40px] sm:text-[6vw] lg:text-[76px] leading-[0.92] mb-1.5">
            The full line.
          </h2>
          <p className="font-sans text-mut text-[17px] max-w-[560px] leading-relaxed">
            Explore all designs and colorways.
          </p>
        </div>

        {/* Auto-fill Grid for Drop Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {dropProducts.map((product, index) => {
            let badge = "";
            if (product.id === "stoke-tee") badge = "SELLING FAST";
            if (product.id === "805-tee") badge = "NEW ARRIVAL";
            if (product.id === "forward-crew") badge = "NEW ARRIVAL";
            if (product.id === "wordmark-tote") badge = "LIMITED DROP";
            if (product.id === "vta-stickers") badge = "5-PACK";

            return (
              <ProductCard
                key={product.id}
                product={product}
                index={index + 3}
                onQuickAdd={onQuickAdd}
                badge={badge}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
};
