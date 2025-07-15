"use client";

import { IProduct } from "@/types";
import { createContext, ReactNode, useContext, useState } from "react";

// 1. Define el tipo
type CartContextType = {
  cart: IProduct[];
  total: number;
  priceTotal: number;
  addToCart: (product: IProduct) => void;
  removeFromCart: (productId: number) => void;
  resetCart: () => void;
};

// 2. Crea el contexto
const CartContext = createContext<CartContextType | undefined>(undefined);

// 3. Hook personalizado
export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context)
    throw new Error("useCartContext debe usarse dentro de un <CartProvider>");
  return context;
};

// 4. Provider
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<IProduct[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [priceTotal, setPriceTotal] = useState<number>(0);

  const addToCart = (product: IProduct) => {};
  const removeFromCart = (productId: number) => {};
  const resetCart = () => {};

  return (
    <CartContext.Provider
      value={{ cart, total, priceTotal, addToCart, removeFromCart, resetCart }}
    >
      {children}
    </CartContext.Provider>
  );
};
