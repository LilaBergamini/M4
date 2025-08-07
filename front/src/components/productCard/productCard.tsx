"use client";
import React, { FC } from "react";
import Image from "next/image";
import { IProduct } from "@/types/index";
import Link from "next/link";
import { routes } from "@/routes";
import { usePathname } from "next/navigation";
import AddToCartButton from "./addToCartButton";

interface ProductCardProps {
  product: IProduct;
}

const ProductCard: FC<ProductCardProps> = ({ product }) => {
  const pathname = usePathname();
  const showDetail = pathname.includes("/product-detail");

  return (
    <div className="bg-white shadow-sm rounded-md overflow-hidden w-full max-w-xs mx-auto border border-gray-200">
      <div className="relative w-full h-40 bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain"
          priority
          sizes="(max-width: 640px) 100vw, 240px"
        />
      </div>

      <div className="p-3 space-y-1 text-sm text-gray-800">
        <h3 className="font-semibold text-center">{product.name}</h3>

        {showDetail && (
          <p className="text-xs text-gray-600 text-center">
            {product.description}
          </p>
        )}

        <p className="text-base font-bold text-center mt-1 text-black">
          ${product.price}
        </p>

        <div className="flex justify-center gap-2 mt-3">
          {!showDetail && (
            <Link
              href={`${routes.product_detail}/${product.id}/${product.name}`}
              className="bg-[#7b0000] text-white border border-black text-xs font-mono px-3 py-1 rounded-full hover:opacity-90 transition"
            >
              INFO
            </Link>
          )}
          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
