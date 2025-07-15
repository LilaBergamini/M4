import React from "react";
import { IProduct } from "@/types/index";
import ProductCard from "@/components/productCard/productCard";
import { getProducts } from "@/services/products";

interface Props {
  searchParams?: {
    category?: string;
  };
}

export default async function ProductsPage({ searchParams }: Props) {
  const categoryId = searchParams?.category;
  const products: IProduct[] = await getProducts(categoryId);

  const categoryNames: Record<string, string> = {
    "1": "Guitarras",
    "2": "Amplificadores",
    "3": "Bajos",
  };

  // Agrupar productos por categoryId
  const groupedByCategory = products.reduce<Record<string, IProduct[]>>(
    (acc, product) => {
      const key = product.categoryId.toString();
      if (!acc[key]) acc[key] = [];
      acc[key].push(product);
      return acc;
    },
    {}
  );

  // Extraer IDs únicos para los botones
  const categoryIds = Array.from(
    new Set(products.map((p) => p.categoryId.toString()))
  );

  return (
    <section className="py-10 px-6">
      <h2 className="text-2xl font-bold mb-4">Ver todas</h2>

      <div className="flex gap-2 flex-wrap mb-8">
        <a
          href="?category=all"
          className="bg-[#700000] text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-[#5a0000] transition"
        >
          Todas
        </a>
        {categoryIds.map((id) => (
          <a
            key={id}
            href={`?category=${id}`}
            className="bg-[#700000] text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-[#5a0000] transition"
          >
            {categoryNames[id] || `Categoría ${id}`}
          </a>
        ))}
      </div>

      {Object.entries(groupedByCategory).map(([id, group]) => (
        <div key={id} className="mb-8">
          <h3 className="text-xl font-semibold mb-2">
            {categoryNames[id] || `Categoría ${id}`}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {group.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
