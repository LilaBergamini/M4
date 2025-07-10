import React from "react";
import { IProduct } from "@/types/index";
import ProductCard from "@/components/productCard/productCard";
import { getProducts } from "@/services/products";

export default async function ProductsPage() {
  const products: IProduct[] = await getProducts();
  return (
    <section className="py-10 px-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
