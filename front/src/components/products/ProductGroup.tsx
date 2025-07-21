import { IProduct } from "@/types";
import ProductCard from "@/components/productCard/productCard";
import { geistSans } from "@/styles/fonts";

interface Props {
  group: IProduct[];
  categoryName: string;
}

export const ProductGroup = ({ group, categoryName }: Props) => (
  <div className="mb-8">
    <h2 className="font-geist-sans text-3xl font-bold text-center text-black mb-10">
      {categoryName}
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {group.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
);
