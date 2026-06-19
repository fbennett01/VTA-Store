"use client";

import React, { createContext, useContext, useState, useMemo } from "react";
import { Product, Colorway, CartItem, CartContextType } from "./types";

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (product: Product, colorway: Colorway, size: string) => {
    setItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.colorway.name === colorway.name &&
          item.size === size
      );

      if (existingIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
        };
        return newItems;
      }

      return [...prevItems, { product, colorway, size, quantity: 1 }];
    });
  };

  const removeItem = (productId: string, colorwayName: string, size: string) => {
    setItems((prevItems) =>
      prevItems.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.colorway.name === colorwayName &&
            item.size === size
          )
      )
    );
  };

  const updateQty = (
    productId: string,
    colorwayName: string,
    size: string,
    qty: number
  ) => {
    if (qty <= 0) {
      removeItem(productId, colorwayName, size);
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId &&
        item.colorway.name === colorwayName &&
        item.size === size
          ? { ...item, quantity: qty }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const subtotal = useMemo(() => {
    return items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [items]);

  const count = useMemo(() => {
    return items.reduce((acc, item) => acc + item.quantity, 0);
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQty,
        subtotal,
        count,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
