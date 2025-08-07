"use client";

import { useSearchParams } from "next/navigation";

interface Props {
  categoryIds: string[];
  categoryNames: Record<string, string> | undefined;
}

export const CategoryFilterBar = ({ categoryIds, categoryNames }: Props) => {
  const searchParams = useSearchParams();
  const selectedCategory = searchParams.get("category") || "all";
  return (
    <div className="flex gap-2 flex-wrap mb-8">
      <a
        href="?category=all"
        className={`bg-[#700000] text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-[#5a0000] transition ${
          selectedCategory === "all" ? "bg-[#5a0000]" : ""
        }`}
      >
        Todas
      </a>

      {categoryIds.map((id) => (
        <a
          key={id}
          href={`?category=${id}`}
          className={`bg-[#700000] text-white px-4 py-1 rounded-full text-sm font-medium hover:bg-[#5a0000] transition ${
            selectedCategory === id ? "bg-[#5a0000]" : ""
          }`}
        >
          {(categoryNames && categoryNames[id]) || `Categoría ${id}`}
        </a>
      ))}
    </div>
  );
};
