"use client";

import React, { useState, useEffect, useRef } from "react";
import { Product, Colorway } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { useToast } from "./Toast";
import { motion, useReducedMotion } from "framer-motion";

interface QuickViewProps {
  product: Product | null;
  initialColorway: Colorway | null;
  onClose: () => void;
  onOpenCart: () => void;
}

export const QuickView: React.FC<QuickViewProps> = ({
  product,
  initialColorway,
  onClose,
  onOpenCart,
}) => {
  const { addItem } = useCart();
  const { toast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const [activeColorway, setActiveColorway] = useState<Colorway | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");

  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Sync initial colorway when product opens
  useEffect(() => {
    if (product && initialColorway) {
      setActiveColorway(initialColorway);
      
      // Auto-select size for One Size (OS) or Set (SET) items
      const isOneSize =
        product.sizes.length === 1 &&
        (product.sizes[0] === "OS" || product.sizes[0] === "SET");
      if (isOneSize) {
        setSelectedSize(product.sizes[0]);
      } else {
        setSelectedSize("");
      }
    }
  }, [product, initialColorway]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [product]);

  // Trap focus and escape key
  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex="0"]'
        );
        if (focusableElements.length === 0) return;
        const firstElement = focusableElements[0] as HTMLElement;
        const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    
    // Set initial focus to close button
    setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product || !activeColorway) return null;

  const handleAddToCart = () => {
    if (!selectedSize) return;
    
    addItem(product, activeColorway, selectedSize);
    toast(`${product.name} (${activeColorway.name} / ${selectedSize}) added to bag.`);
    onClose();
    
    // Automatically open the cart drawer as requested by the flow
    setTimeout(() => {
      onOpenCart();
    }, 250);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
      {/* Scrim Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#082050]/60 backdrop-blur-xs cursor-zoom-out"
        aria-hidden="true"
      />

      {/* Modal Box */}
      <motion.div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="qv-title"
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative bg-white border border-line max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 max-h-[90vh] md:max-h-[85vh] overflow-y-auto custom-scrollbar"
      >
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-20 text-ink/50 hover:text-ink bg-paper/80 border border-line p-2 rounded-full hover:scale-105 transition-all focus-visible:outline-none cursor-pointer"
          aria-label="Close dialog"
        >
          ✕
        </button>

        {/* Left: Large Mockup Area */}
        <div className="md:w-1/2 bg-[#ECEAE5] border-r border-line flex items-center justify-center p-8 sm:p-12 select-none relative min-h-[300px]">
          <div className="w-full max-w-[320px] aspect-square">
            <img
              src={activeColorway.image || "/vta_tee.jpeg"}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right: Product Details Area */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Tag/Category */}
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-coral font-bold mb-2.5 block leading-none">
              Supply Drop 01 // {product.tag}
            </span>
            
            {/* Caslon Title */}
            <h2 id="qv-title" className="font-display text-3xl sm:text-[34px] font-black text-ink mb-2.5 leading-[0.92] uppercase">
              {product.name}
            </h2>

            {/* Display Price */}
            <div className="font-display text-[26px] text-navy font-extrabold mb-5 leading-none">
              ${product.price.toFixed(2)}
            </div>

            {/* Description */}
            <p className="text-mut text-[15px] font-sans mb-6 leading-relaxed">
              {product.long}
            </p>

            {/* Colorways Selection (Only if multiple exist) */}
            {product.colorways.length > 1 && (
              <div className="mb-6">
                <span className="font-sans text-[10px] uppercase tracking-wider text-mut block mb-2.5 font-bold">
                  Colorway: <span className="text-ink">{activeColorway.name}</span>
                </span>
                <div className="flex gap-2">
                  {product.colorways.map((c) => {
                    const isActive = c.name === activeColorway.name;
                    return (
                      <button
                        key={c.name}
                        onClick={() => setActiveColorway(c)}
                        className={`px-3 py-1.5 rounded-sm border font-sans text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                          isActive
                            ? "bg-navy border-navy text-white font-bold"
                            : "bg-white border-line text-mut hover:text-ink"
                        }`}
                      >
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Sizes Selection */}
            <div className="mb-6">
              <span className="font-sans text-[10px] uppercase tracking-wider text-mut block mb-2.5 font-bold">
                Size: <span className="text-ink">{selectedSize || "Select..."}</span>
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === selectedSize;
                  const isUnavailable = product.unavailable.includes(size);
                  return (
                    <button
                      key={size}
                      disabled={isUnavailable}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 flex items-center justify-center font-sans text-xs border rounded-sm transition-all cursor-pointer ${
                        isUnavailable
                          ? "bg-zinc-50 border-zinc-100 text-zinc-300 cursor-not-allowed line-through"
                          : isSelected
                          ? "bg-coral border-coral text-white font-bold"
                          : "bg-white border-line hover:border-zinc-400 text-ink"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Care / Quality info */}
            <div className="border-t border-line pt-4 mt-6">
              <span className="font-sans text-[10px] uppercase tracking-wider text-mut block mb-1 font-bold">
                Specifications & Care
              </span>
              <p className="text-[12px] font-sans text-mut leading-relaxed">
                {product.care}
              </p>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <div className="mt-8">
            <button
              disabled={!selectedSize}
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-[34px] font-sans text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group cursor-pointer ${
                selectedSize
                  ? "bg-navy hover:bg-coral text-white"
                  : "bg-zinc-100 border border-line text-mut/30 cursor-not-allowed"
              }`}
            >
              <span>{selectedSize ? "Add to bag" : "Select a size"}</span>
              {selectedSize && (
                <span className="font-bold text-white group-hover:translate-x-1 transition-transform">»</span>
              )}
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
};
