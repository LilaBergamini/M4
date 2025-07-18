"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCartContext } from "@/context/cartContext";
import { useAuthContext } from "@/context/authContext";

const Cart = () => {
  const { user } = useAuthContext();
  const { cart, priceTotal, removeFromCart, resetCart } = useCartContext();
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  if (!user) {
    return (
      <div className="text-center py-10 text-gray-600">
        Debes iniciar sesión para acceder al carrito.
      </div>
    );
  }

  const handlePurchase = () => {
    resetCart();
    setPurchaseSuccess(true);
  };

  return (
    <div className="max-w-xl mx-auto p-6 border border-gray-300 rounded-lg bg-white shadow-sm">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Mi Carrito</h2>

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
            className="flex items-center gap-4 border border-gray-200 p-4 rounded-md bg-gray-50 text-sm text-gray-700"
          >
            <div className="relative w-full h-64">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 378px) 100vw, (max-width: 750px) 50vw, 33vw"
                className="object-contain rounded"
              />
            </div>
            <div className="flex-1">
              <p className="font-medium">{product.name}</p>
              <p className="text-gray-600">${product.price}</p>
            </div>
            <button
              className="text-sm text-red-600 hover:underline"
              onClick={() => removeFromCart(product.id)}
            >
              Borrar
            </button>
          </li>
        ))}
      </ul>

      {purchaseSuccess ? (
        <div className="text-green-600 text-center font-medium text-sm mb-4">
          Compra realizada con éxito. ¡Muchas gracias!
        </div>
      ) : null}

      {cart.length > 0 && (
        <div className="flex justify-between items-center">
          <div className="text-lg font-semibold text-gray-800">
            Total: ${priceTotal.toFixed(2)}
          </div>
          <button
            onClick={handlePurchase}
            className="bg-black text-white text-sm px-4 py-2 rounded hover:bg-gray-800 transition"
          >
            Realizar compra
          </button>
        </div>
      )}
    </div>
  );
};

export default Cart;
