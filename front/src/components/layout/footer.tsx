"use client";
import React from "react";
import { usePathname } from "next/navigation";

const Footer = () => {
  const pathname = usePathname();

  const footerCss =
    pathname == "/" ? "bg-black text-white" : "bg-white  text-gray-500";
  return (
    <footer className="w-full flex justify-center pb-6 bg-white">
      <div
        className={`${footerCss} text-[10px] md:text-xs rounded-full px-6 py-2 w-[95%] max-w-5xl flex flex-col md:flex-row justify-between  gap-2 md:gap-0`}
      >
        <span className="text-center">© 2025 Custom Hangar Instruments</span>
        <span className="text-center">
          Av San Martín 1126 – Junín, Buenos Aires.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
