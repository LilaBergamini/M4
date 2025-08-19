"use client";

import Image from "next/image";
import { useState } from "react";
import { useCartContext } from "@/context/cartContext";
import { useAuthContext } from "@/context/authContext";
import { createOrder } from "@/services/orders";
import { IProduct } from "@/types";

const CartView = () => {
  const { user, token } = useAuthContext();
  const { cart, priceTotal, removeFromCart, resetCart } = useCartContext();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePurchase = async (userId: string, cart: IProduct[]) => {
    try {
      setLoading(true);

      const productIds = cart.map((item) => item.id);

      if (!token) {
        console.error("No token found. User might not be authenticated.");
        return;
      }

      const order = await createOrder({ userId, products: productIds }, token);

      user?.orders.push(order);

      console.log("Orden creada exitosamente:", order);
      setSuccess(true);

      setTimeout(() => {
        setSuccess(false);
      }, 3000);
      resetCart();
    } catch (error) {
      console.error("Error al crear la orden:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-10 text-gray-600">
        Debes iniciar sesión para acceder al carrito.
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 border border-gray-300 rounded-lg bg-white shadow-sm mt-10">
      <h2 className="text-center font-semibold mb-4 text-gray-800">
        Mi Carrito
      </h2>

      {cart.length > 0 && (
        <div className="flex justify-between items-center mb-4">
          <button
            onClick={resetCart}
            className="text-sm text-red-600 hover:underline"
          >
            Vaciar carrito
          </button>
        </div>
      )}

      <ul className="space-y-4 mb-6">
        {cart.map((product) => (
          <li
            key={product.id}
            className="flex items-center gap-6 border border-gray-200 p-4 rounded-md bg-gray-50 text-sm text-gray-700"
          >
            <div className="w-24 h-24 relative">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 378px) 100vw, (max-width: 750px) 50vw, 33vw"
                className="object-contain rounded"
              />
            </div>

            <div className="flex-1">
              <p className="font-medium text-gray-800">{product.name}</p>
              <p className="text-gray-600">${product.price}</p>
            </div>

            <button
              className="bg-[#700000] text-white px-4 py-1 rounded-full text-sm hover:bg-[#5a0000] transition"
              onClick={() => removeFromCart(product.id)}
            >
              Borrar
            </button>
          </li>
        ))}
      </ul>

      {success && (
        <div className="text-green-600 text-center font-medium text-sm mb-4">
          Compra realizada con éxito. ¡Muchas gracias!
        </div>
      )}

      {cart.length > 0 && (
        <div className="flex justify-between items-center">
          <div className="text-lg font-semibold text-gray-800">
            Total: ${priceTotal.toFixed(2)}
          </div>
          <button
            onClick={() => handlePurchase(user.id.toString(), cart)}
            className="bg-black text-white text-sm px-4 py-2 rounded hover:bg-gray-800 transition"
            disabled={loading}
          >
            {loading ? "Procesando..." : "Realizar compra"}
          </button>
        </div>
      )}
    </div>
  );
};

export default CartView;
