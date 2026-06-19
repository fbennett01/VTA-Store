"use client";

import React, { useEffect, useRef } from "react";
import { useCart } from "@/lib/cart-context";
import { useToast } from "./Toast";
import { GarmentMockup } from "./mockups/GarmentMockup";
import { motion, useReducedMotion } from "framer-motion";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { items, updateQty, removeItem, subtotal, count } = useCart();
  const { toast } = useToast();
  const shouldReduceMotion = useReducedMotion();

  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Trap focus & Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && drawerRef.current) {
        const focusableElements = drawerRef.current.querySelectorAll(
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

    // Initial focus on close button
    setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    toast("Checkout is disabled for this prototype. Shopify integration coming soon!");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop scrim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-ink-900/60 backdrop-blur-xs cursor-zoom-out"
        aria-hidden="true"
      />

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <motion.div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
          initial={shouldReduceMotion ? { x: 0, opacity: 0 } : { x: "100%" }}
          animate={{ x: 0, opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
          transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
          className="w-screen max-w-md bg-white border-l border-zinc-200 flex flex-col h-full shadow-2xl relative"
        >
          {/* Header */}
          <div className="px-5 py-6 border-b border-zinc-200 flex items-center justify-between">
            <h2 id="drawer-title" className="font-mono text-sm uppercase tracking-widest text-ink-900 font-bold flex items-center gap-2">
              <span>Your Cart</span>
              <span className="text-xs bg-zinc-100 text-sun-500 border border-zinc-200 px-2 py-0.5 rounded font-normal font-mono">
                {count} {count === 1 ? "item" : "items"}
              </span>
            </h2>
            <button
              ref={closeBtnRef}
              onClick={onClose}
              className="text-ink-900/50 hover:text-ink-900 bg-zinc-50 border border-zinc-200/80 p-2 rounded-full transition-all focus-visible:outline-none"
              aria-label="Close cart"
            >
              ✕
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto custom-scrollbar p-5">
            {items.length === 0 ? (
              /* Empty State */
              <div className="h-full flex flex-col items-center justify-center text-center p-6">
                <span className="text-3xl mb-4 text-sun-500 block">»</span>
                <span className="font-mono text-xs uppercase tracking-widest text-ink-900 font-bold block mb-2">
                  Your cart is empty
                </span>
                <p className="text-ink-900/50 text-xs font-sans max-w-xs leading-relaxed mb-6">
                  Before we can move forward, you need to add some supply items.
                </p>
                <button
                  onClick={onClose}
                  className="font-mono text-xs uppercase tracking-widest text-ink-900 bg-sun-500 hover:bg-sun-400 font-bold px-5 py-2.5 rounded transition-all focus-visible:outline-none"
                >
                  Back to Drop 01 »
                </button>
              </div>
            ) : (
              /* Line Items */
              <div className="flex flex-col gap-5">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.colorway.name}-${item.size}`}
                    className="flex gap-4 bg-zinc-50/50 border border-zinc-200/60 p-4 rounded-lg relative group"
                  >
                    {/* Item Mockup Thumbnail */}
                    <div className="w-16 h-16 bg-white rounded border border-zinc-200 flex items-center justify-center p-1.5 flex-shrink-0 select-none">
                      <GarmentMockup
                        type={item.product.type}
                        art={item.product.art}
                        garmentColor={item.colorway.garment}
                        inkColor={item.colorway.ink}
                      />
                    </div>

                    {/* Details Column */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="pr-4">
                        {/* Name */}
                        <span className="font-display font-bold text-sm text-ink-900 block leading-tight">
                          {item.product.name}
                        </span>
                        {/* Colorway & Size */}
                        <span className="font-mono text-[9px] uppercase tracking-widest text-ink-900/40 block mt-1">
                          {item.colorway.name} / Size: {item.size}
                        </span>
                      </div>

                      {/* Qty & Price Row */}
                      <div className="flex items-center justify-between mt-3">
                        {/* Stepper */}
                        <div className="flex items-center border border-zinc-200 bg-white rounded">
                          <button
                            onClick={() =>
                              updateQty(item.product.id, item.colorway.name, item.size, item.quantity - 1)
                            }
                            className="px-2 py-1 text-xs text-ink-900/60 hover:text-ink-900 font-mono focus-visible:outline-none"
                            aria-label={`Decrease quantity of ${item.product.name} by 1`}
                          >
                            -
                          </button>
                          <span className="px-2.5 font-mono text-[11px] text-ink-900 font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQty(item.product.id, item.colorway.name, item.size, item.quantity + 1)
                            }
                            className="px-2 py-1 text-xs text-ink-900/60 hover:text-ink-900 font-mono focus-visible:outline-none"
                            aria-label={`Increase quantity of ${item.product.name} by 1`}
                          >
                            +
                          </button>
                        </div>

                        {/* Line Total Price */}
                        <span className="font-mono text-[12px] text-sun-500 font-bold">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Remove Action */}
                    <button
                      onClick={() => removeItem(item.product.id, item.colorway.name, item.size)}
                      className="absolute top-3 right-3 text-ink-900/30 hover:text-sunset font-mono text-[10px] uppercase transition-colors focus-visible:outline-none"
                      aria-label={`Remove ${item.product.name} from cart`}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Area with Subtotal and Checkout (Only if items exist) */}
          {items.length > 0 && (
            <div className="border-t border-zinc-200 bg-zinc-50/50 p-5">
              
              {/* Giveback Message (soft, required copy) */}
              <div className="bg-sand-100/50 border border-sand-200/50 p-3.5 rounded mb-4">
                <span className="font-mono text-[9px] uppercase tracking-wider text-tide-600 font-bold block mb-1">
                  Civic Impact
                </span>
                <p className="text-[10px] font-sans text-ink-900/75 leading-relaxed">
                  A portion of every order goes back into Ventura County — beach cleanups, community events, and spotlights for small businesses finding their footing.
                </p>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between items-center mb-5">
                <span className="font-mono text-xs uppercase tracking-widest text-ink-900/50">
                  Subtotal
                </span>
                <span className="font-mono text-lg text-sun-500 font-bold">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                className="w-full bg-sun-500 hover:bg-sun-400 text-ink-900 py-4 rounded font-mono text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group focus:outline-none"
              >
                <span>Forward to checkout</span>
                <span className="font-bold text-ink-900 group-hover:translate-x-1 transition-transform">»</span>
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
};
