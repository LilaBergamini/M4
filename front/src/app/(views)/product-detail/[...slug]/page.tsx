import React from "react";
import { redirect } from "next/navigation";
import { routes } from "@/routes";
import ProductCard from "@/components/productCard/productCard";
import { getProductById } from "@/services/products";

type Params = { slug: string[] };

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const [id] = slug;

  const product = await getProductById(id);
  if (!product) {
    return redirect(routes.notFound);
  }

  return (
    <div className="flex justify-center items-center h-full">
      <ProductCard product={product!} />
    </div>
  );
}
