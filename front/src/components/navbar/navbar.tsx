"use client";

import Link from "next/link";
import { graduate, geistSans } from "@/styles/fonts";
import { navLinks } from "./nav-links";
// import { User } from "lucide-react";

const isLoggedIn: boolean = false;

const Navbar = () => {
  return (
    <header className="bg-black text-white px-6 py-4">
      <nav
        className={`max-w-7xl mx-auto flex items-center justify-between ${geistSans.variable}`}
      >
        {/* Logo con Graduate */}
        <Link
          href={"/home"}
          className={`text-lg tracking-widest font-light uppercase text-white w-[10%] text-[24px] ${graduate.variable}`}
        >
          C.H.I
        </Link>

        {/* Links principales con Geist */}
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm tracking-wide font-light uppercase font-sans">
          {navLinks &&
            navLinks.map((n, i) => (
              <li key={i}>
                <Link href={n.href} className="hover:text-gray-300 transition">
                  {n.label}
                </Link>
              </li>
            ))}
        </ul>
        <div>
          {isLoggedIn ? (
            <div className="text-xs uppercase font-light tracking-wide font-sans w-[10%]">
              <Link href="/cart" className="hover:text-gray-300 transition">
                Carrito
              </Link>
            </div>
          ) : (
            <div className="flex gap-4 text-sm uppercase font-light tracking-wide font-sans w-fit">
              <Link href="/login" className="hover:text-gray-300 transition">
                Login
              </Link>
              <Link href="/register" className="hover:text-gray-300 transition">
                Register
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
