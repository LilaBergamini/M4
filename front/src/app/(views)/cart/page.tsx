"use client";

import React from "react";
import Image from "next/image";

const Cart = () => {
  // este componente debe recibir de la base de datos o del local storage los elementos que ESE usuario haya cargado al carrito
  // const cart = products.slice(0, 3); // productos simulados

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="max-w-xl mx-auto p-6 border border-gray-300 rounded-lg bg-white shadow-sm">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Mi Carrito</h2>
      <ul className="space-y-4 mb-6">
        {cart.map((product) => (
          <li
            key={product.id}
            className="flex items-center gap-4 border border-gray-200 p-4 rounded-md bg-gray-50 text-sm text-gray-700"
          >
            <div className="relative w-16 h-16 shrink-0">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain rounded"
              />
            </div>
            <div className="flex-1">
              <p className="font-medium">{product.name}</p>
              <p className="text-gray-600">${product.price}</p>
            </div>
            <button className="text-sm text-red-600 hover:underline">
              Borrar
            </button>
          </li>
        ))}
      </ul>
      <div className="text-right text-lg font-semibold text-gray-800">
        Total: ${total.toFixed(2)}
      </div>
    </div>
  );
};

export default Cart;
