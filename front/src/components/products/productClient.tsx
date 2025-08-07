"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { IProduct } from "@/types";
import { CategoryFilterBar } from "@/components/products/CategoryFilterBar";
import { ProductGroup } from "@/components/products/ProductGroup";
import { getCategories, getProducts } from "@/services/products";

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") ?? undefined;
  const [categories, setCategories] = useState<
    Record<string, string> | undefined
  >();
  const [products, setProducts] = useState<IProduct[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getProducts(categoryParam);
      const categoryData = await getCategories();

      const parsedCategories: Record<string, string> | undefined =
        categoryData?.reduce((acc, c) => {
          acc[c.id.toString()] = c.name.toString();
          return acc;
        }, {} as Record<string, string>);

      setProducts(data);
      setCategories(parsedCategories);
    };
    fetchData();
  }, [categoryParam]);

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
      <div className="flex justify-center mb-6">
        <CategoryFilterBar
          categoryIds={categoryIds}
          categoryNames={categories}
        />
      </div>

      {Object.entries(groupedByCategory).map(([id, group]) => (
        <ProductGroup
          key={id}
          group={group}
          categoryName={(categories && categories[id]) || `Categoría ${id}`}
        />
      ))}
    </section>
  );
}
