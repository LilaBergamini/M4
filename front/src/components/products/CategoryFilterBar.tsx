"use client";

interface Props {
  categoryIds: string[];
  categoryNames: Record<string, string>;
}

export const CategoryFilterBar = ({ categoryIds, categoryNames }: Props) => (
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
);
