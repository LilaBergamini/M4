"use client";

import React, { FC } from "react";
import { IProduct } from "@/types";
import { useRouter } from "next/navigation";
import { routes } from "@/routes";
import { useCartContext } from "@/context/cartContext";
import { useAuthContext } from "@/context/authContext";

interface AddToCartButtonProps {
  product: IProduct;
}

const AddCartButton: FC<AddToCartButtonProps> = ({ product }) => {
  const router = useRouter();
  const { isAuth } = useAuthContext();
  const { addToCart, cart } = useCartContext();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (!isAuth) {
      alert("Debe iniciar sesion para agregar productos");

      setTimeout(() => {
        router.push(routes.login);
      }, 3000);
      return;
    }

    const isProductInCart = cart.some((p) => p.id === product.id);

    if (isProductInCart) {
      alert("Este producto ya está en tu carrito.");
      return;
    }

    addToCart(product);

    alert("Producto agregado al carrito");
  };

  return (
    <button
      onClick={handleAddToCart}
      className="bg-[#7b0000] text-white border border-black text-xs font-mono px-3 py-1 rounded-full hover:opacity-90 transition"
    >
      AGREGAR
    </button>
  );
};

export default AddCartButton;
