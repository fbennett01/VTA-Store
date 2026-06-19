"use client";

import React, { useState, useEffect, useRef } from "react";
import { Product, Colorway } from "@/lib/types";
import { useCart } from "@/lib/cart-context";
import { useToast } from "./Toast";
import { GarmentMockup } from "./mockups/GarmentMockup";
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
    toast(`${product.name} (${activeColorway.name} / ${selectedSize}) added to cart.`);
    onClose();
    
    // Automatically open the cart drawer as requested by the flow
    setTimeout(() => {
      onOpenCart();
    }, 250);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Scrim Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-ink-900/60 backdrop-blur-xs cursor-zoom-out"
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
        className="relative bg-white border border-zinc-200 max-w-4xl w-full rounded-xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 max-h-[90vh] md:max-h-[85vh] overflow-y-auto custom-scrollbar"
      >
        {/* Close Button */}
        <button
          ref={closeBtnRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-20 text-ink-900/50 hover:text-ink-900 bg-zinc-50 border border-zinc-200/80 p-2 rounded-full hover:scale-105 transition-all focus-visible:outline-none"
          aria-label="Close dialog"
        >
          ✕
        </button>

        {/* Left: Large Mockup Area */}
        <div className="md:w-1/2 bg-zinc-50/50 border-r border-zinc-200/60 flex items-center justify-center p-8 sm:p-12 select-none relative min-h-[300px]">
          <div className="w-full max-w-[320px] aspect-square">
            <GarmentMockup
              type={product.type}
              art={product.art}
              garmentColor={activeColorway.garment}
              inkColor={activeColorway.ink}
            />
          </div>
        </div>

        {/* Right: Product Details Area */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Tag/Category */}
            <span className="font-mono text-[10.5px] uppercase tracking-widest text-tide-600 font-semibold mb-2 block">
              Supply Drop 01 // {product.tag}
            </span>
            
            {/* Name */}
            <h2 id="qv-title" className="font-display text-2xl sm:text-3xl font-bold text-ink-900 mb-3 leading-tight">
              {product.name}
            </h2>

            {/* Price */}
            <div className="font-mono text-lg text-sun-500 font-bold mb-6">
              ${product.price.toFixed(2)}
            </div>

            {/* Description */}
            <p className="text-ink-900/80 text-sm font-sans mb-6 leading-relaxed">
              {product.long}
            </p>

            {/* Colorways Selection */}
            <div className="mb-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-900/40 block mb-2.5">
                Colorway: <span className="text-ink-900">{activeColorway.name}</span>
              </span>
              <div className="flex gap-2">
                {product.colorways.map((c) => {
                  const isActive = c.name === activeColorway.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => setActiveColorway(c)}
                      className={`px-3 py-1.5 rounded-sm border font-mono text-[10.5px] uppercase tracking-widest transition-all ${
                        isActive
                          ? "bg-zinc-100 border-sun-500 text-sun-500 font-semibold"
                          : "bg-white border-zinc-200 text-ink-900/60 hover:text-ink-900"
                      }`}
                    >
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sizes Selection */}
            <div className="mb-6">
              <span className="font-mono text-[10px] uppercase tracking-wider text-ink-900/40 block mb-2.5">
                Size: <span className="text-ink-900">{selectedSize || "Select..."}</span>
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
                      className={`w-10 h-10 flex items-center justify-center font-mono text-xs border transition-all ${
                        isUnavailable
                          ? "bg-zinc-50 border-zinc-100 text-ink-900/25 cursor-not-allowed line-through"
                          : isSelected
                          ? "bg-sun-500 border-sun-500 text-ink-900 font-bold"
                          : "bg-white border-zinc-200 hover:border-zinc-400 text-ink-900"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Care / Quality info */}
            <div className="border-t border-zinc-100 pt-4 mt-6">
              <span className="font-mono text-[9.5px] uppercase tracking-wider text-ink-900/30 block mb-1">
                Specifications & Care
              </span>
              <p className="text-[11px] font-sans text-ink-900/60 leading-relaxed">
                {product.care}
              </p>
            </div>
          </div>

          {/* Add to Cart CTA */}
          <div className="mt-8">
            <button
              disabled={!selectedSize}
              onClick={handleAddToCart}
              className={`w-full py-4 rounded font-mono text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group ${
                selectedSize
                  ? "bg-sun-500 hover:bg-sun-400 text-ink-900 cursor-pointer"
                  : "bg-zinc-100 border border-zinc-200 text-ink-900/30 cursor-not-allowed"
              }`}
            >
              <span>{selectedSize ? "Add to cart" : "Select a size"}</span>
              {selectedSize && (
                <span className="font-bold text-ink-900 group-hover:translate-x-1 transition-transform">»</span>
              )}
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
};
