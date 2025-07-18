import { IProduct } from "@/types";
import ProductCard from "@/components/productCard/productCard";

interface Props {
  group: IProduct[];
  categoryName: string;
}

export const ProductGroup = ({ group, categoryName }: Props) => (
  <div className="mb-8">
    <h3 className="text-xl font-semibold mb-2">{categoryName}</h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {group.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </div>
);
