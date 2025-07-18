"use client";

import { IProduct } from "@/types";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { loadCartFromStorage, saveCartToStorage } from "@/lib/cartStorage";

// Tipado del contexto
type CartContextType = {
  cart: IProduct[];
  total: number;
  priceTotal: number;
  addToCart: (product: IProduct) => void;
  removeFromCart: (productId: number) => void;
  resetCart: () => void;
};

// Crear el contexto
const CartContext = createContext<CartContextType | undefined>(undefined);

// Hook personalizado para consumir el contexto
export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context)
    throw new Error("useCartContext debe usarse dentro de un <CartProvider>");
  return context;
};

// Componente proveedor del contexto
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(true); // NUEVO: flag de carga

  // Cargar carrito desde localStorage al montar
  useEffect(() => {
    const storedCart = loadCartFromStorage();
    setCart(storedCart);
    setIsLoading(false); // listo para renderizar
  }, []);

  // Guardar carrito en localStorage cada vez que cambia
  useEffect(() => {
    if (!isLoading) {
      saveCartToStorage(cart);
    }
  }, [cart, isLoading]);

  // Agregar producto al carrito (si no existe)
  const addToCart = (product: IProduct) => {
    setCart((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists ? prev : [...prev, product];
    });
  };

  // Quitar producto por ID
  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  // Vaciar carrito
  const resetCart = () => {
    setCart([]);
  };

  // Datos derivados
  const total = cart.length;
  const priceTotal = cart.reduce((sum, product) => sum + product.price, 0);

  // Evita renderizar si aún se está cargando el carrito
  if (isLoading) return null;

  return (
    <CartContext.Provider
      value={{
        cart,
        total,
        priceTotal,
        addToCart,
        removeFromCart,
        resetCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
