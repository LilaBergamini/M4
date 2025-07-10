"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { getProducts } from "@/services/products";
import { IProduct } from "@/types/index"; // Asegurate del path correcto

export default function Home() {
  const [products, setProducts] = useState<IProduct[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getProducts();
      console.log("Productos:", res);
      setProducts(res);
    };

    fetchData();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section className="py-8 px-4 max-w-7xl mx-auto">
      <h2 className=" font-graduate text-3xl mb-6 text-gray-800 text-center">
        Custom Hangar Instruments
      </h2>

      <Slider {...settings}>
        {products.map((product) => (
          <div key={product.id} className="px-2">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-md p-4 h-full flex flex-col items-center">
              <Image
                src={product.image}
                alt={product.name}
                width={300}
                height={208}
                className="w-full h-auto object-contain mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800 mb-2 text-center">
                {product.name}
              </h3>
              <p className="text-gray-600 text-sm text-center mb-2">
                {product.description?.slice(0, 70)}...
              </p>
              <p className="text-black font-bold text-lg">${product.price}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
