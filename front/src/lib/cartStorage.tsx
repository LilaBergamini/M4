import { IProduct } from "@/types";

// Clave única para el almacenamiento
const CART_KEY = "cart";

/**
 * Carga el carrito desde localStorage
 */
export const loadCartFromStorage = (): IProduct[] => {
  try {
    const storedCart = localStorage.getItem(CART_KEY);
    if (!storedCart) return [];
    const parsed = JSON.parse(storedCart);

    // Validación superficial de que sea un array
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch (error) {
    console.error("Error al cargar el carrito del localStorage", error);
    return [];
  }
};

/**
 * Guarda el carrito en localStorage
 */
export const saveCartToStorage = (cart: IProduct[]): void => {
  try {
    const serialized = JSON.stringify(cart);
    localStorage.setItem(CART_KEY, serialized);
  } catch (error) {
    console.error("Error al guardar el carrito en localStorage", error);
  }
};

/**
 * Elimina el carrito del localStorage
 */
export const clearCartFromStorage = (): void => {
  try {
    localStorage.removeItem(CART_KEY);
  } catch (error) {
    console.error("Error al eliminar el carrito del localStorage", error);
  }
};
