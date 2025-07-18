import React from "react";
import { IProduct } from "@/types";
import { getProducts } from "@/services/products";
import { CategoryFilterBar } from "@/components/products/CategoryFilterBar";
import { ProductGroup } from "@/components/products/ProductGroup";

interface Props {
  searchParams?: { category?: string };
}

export default async function ProductsPage({ searchParams }: Props) {
  const categoryId = searchParams?.category;
  const products: IProduct[] = await getProducts(categoryId);

  const categoryNames: Record<string, string> = {
    "1": "Guitarras",
    "2": "Amplificadores",
    "3": "Bajos",
  };

  const groupedByCategory = products.reduce<Record<string, IProduct[]>>(
    (acc, product) => {
      const key = product.categoryId.toString();
      if (!acc[key]) acc[key] = [];
      acc[key].push(product);
      return acc;
    },
    {}
  );

  const categoryIds = Array.from(
    new Set(products.map((p) => p.categoryId.toString()))
  );

  return (
    <section className="py-10 px-6">
      <h2 className="text-2xl font-bold mb-4">Ver todas</h2>

      <CategoryFilterBar
        categoryIds={categoryIds}
        categoryNames={categoryNames}
      />

      {Object.entries(groupedByCategory).map(([id, group]) => (
        <ProductGroup
          key={id}
          group={group}
          categoryName={categoryNames[id] || `Categoría ${id}`}
        />
      ))}
    </section>
  );
}
