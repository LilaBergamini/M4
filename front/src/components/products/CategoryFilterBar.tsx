"use client";

import { useSearchParams } from "next/navigation"; // Importa el hook para manipular los parámetros de la URL

interface Props {
  categoryIds: string[];
  categoryNames: Record<string, string>;
}

export const CategoryFilterBar = ({ categoryIds, categoryNames }: Props) => {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all"; // Obtiene la categoría seleccionada desde la URL (por defecto es "all")

  return (
    <div className="flex gap-2 flex-wrap mb-8">
      {/* Enlace para mostrar todas las categorías */}
      <a
        href="?category=all"
        className={`bg-[#700000] text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-[#5a0000] transition ${
          selectedCategory === "all" ? "bg-[#5a0000]" : ""
        }`}
      >
        Todas
      </a>
      {/* Generación de los enlaces de las categorías */}
      {categoryIds.map((id) => (
        <a
          key={id}
          href={`?category=${id}`}
          className={`bg-[#700000] text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-[#5a0000] transition ${
            selectedCategory === id ? "bg-[#5a0000]" : ""
          }`}
        >
          {categoryNames[id] || `Categoría ${id}`}
        </a>
      ))}
    </div>
  );
};
