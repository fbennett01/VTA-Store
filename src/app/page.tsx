"use client";

import React, { useState, useEffect } from "react";
import { Product, Colorway } from "@/lib/types";
import { getProducts } from "@/lib/products";
import { CartProvider } from "@/lib/cart-context";
import { ToastProvider } from "@/components/Toast";
import { TopBar } from "@/components/TopBar";
import { Marquee } from "@/components/Marquee";
import { Hero } from "@/components/Hero";
import { DropGrid } from "@/components/DropGrid";
import { Giveback } from "@/components/Giveback";
import { MarkSystem } from "@/components/MarkSystem";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";
import { QuickView } from "@/components/QuickView";
import { CartDrawer } from "@/components/CartDrawer";
import { AnimatePresence } from "framer-motion";

function StorefrontContent() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewColorway, setQuickViewColorway] = useState<Colorway | null>(null);

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts();
      setProducts(data);
    }
    loadProducts();
  }, []);

  const handleQuickAdd = (product: Product, initialColorway: Colorway) => {
    setQuickViewProduct(product);
    setQuickViewColorway(initialColorway);
  };

  const handleShopClick = () => {
    const element = document.getElementById("the-drop");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleGivebackClick = () => {
    const element = document.getElementById("giveback");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen">
      {/* Top sticky bar */}
      <TopBar onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1 flex flex-col">
        {/* Scrolling gold marquee */}
        <Marquee />

        {/* Hero section */}
        <Hero
          onShopClick={handleShopClick}
          onGivebackClick={handleGivebackClick}
        />

        {/* Grid of 8 products */}
        <DropGrid
          products={products}
          onQuickAdd={handleQuickAdd}
        />

        {/* Sand giveback panel */}
        <Giveback />

        {/* 8 SVG marks presentation */}
        <MarkSystem />

        {/* Email newsletter signup */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />

      {/* QuickView Modal overlay */}
      <AnimatePresence>
        {quickViewProduct && (
          <QuickView
            product={quickViewProduct}
            initialColorway={quickViewColorway}
            onClose={() => {
              setQuickViewProduct(null);
              setQuickViewColorway(null);
            }}
            onOpenCart={() => setCartOpen(true)}
          />
        )}
      </AnimatePresence>

      {/* Shopping Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  return (
    <ToastProvider>
      <CartProvider>
        <StorefrontContent />
      </CartProvider>
    </ToastProvider>
  );
}
