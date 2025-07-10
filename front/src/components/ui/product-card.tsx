import React from "react";
import Image from "next/image";
import Link from "next/link";

interface IProduct {
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

const ProductCard: React.FC<{ product: IProduct; href?: string }> = ({
  product,
  href = "#",
}) => {
  const { name, description, image, price } = product;

  return (
    <Link
      href={href}
      className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow-sm md:flex-row md:max-w-xl hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
    >
      <div className="relative w-full h-64 md:h-auto md:w-48 md:rounded-s-lg overflow-hidden rounded-t-lg md:rounded-none">
        <Image src={image} alt={name} fill className="object-cover" />
      </div>
      <div className="flex flex-col justify-between p-4 leading-normal">
        <h5 className="mb-1 text-xl font-bold tracking-tight text-gray-900 dark:text-white">
          {name}
        </h5>
        <p className="mb-2 font-normal text-gray-700 dark:text-gray-400">
          {description}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-300 font-medium">
          ${price.toFixed(2)}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
