"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { IProduct } from "@/types";

const Slider = dynamic(() => import("react-slick"), { ssr: false });

export default function ProductsCarousel({
  products,
}: {
  products: IProduct[];
}) {
  const settings = useMemo(
    () => ({
      dots: true,
      infinite: true,
      speed: 500,
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 3000,
      responsive: [
        { breakpoint: 1024, settings: { slidesToShow: 2 } },
        { breakpoint: 640, settings: { slidesToShow: 1 } },
      ],
    }),
    []
  );

  if (!products?.length) {
    return (
      <p className="text-center text-gray-500">No hay productos para mostrar</p>
    );
  }

  return (
    <Slider {...settings}>
      {products.map((product) => (
        <div key={product.id} className="px-2">
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md p-4 h-[480px] flex flex-col items-center justify-between">
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={208}
              className="w-full h-auto object-contain mb-4"
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
              priority={false}
            />
            <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
              {product.name}
            </h3>
            <p className="text-black font-bold text-lg">${product.price}</p>
          </div>
        </div>
      ))}
    </Slider>
  );
}
