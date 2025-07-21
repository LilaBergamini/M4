"use client";

import Link from "next/link";
import { graduate, geistSans } from "@/styles/fonts";
import { navLinks } from "./nav-links";
import { AuthNavbar } from "./auth-navbar";

const Navbar = () => {
  return (
    <header className="bg-black text-white px-6 py-4">
      <nav
        className={`max-w-7xl mx-auto grid grid-cols-3 items-center ${geistSans.variable}`}
      >
        <Link
          href="/"
          className={`text-lg tracking-widest font-light uppercase text-white text-[24px] ${graduate.variable}`}
        >
          C.H.I
        </Link>

        <ul className="flex justify-center flex-wrap gap-x-6 gap-y-2 text-sm tracking-wide font-light uppercase font-sans">
          {navLinks.map((n, i) => (
            <li key={i}>
              <Link href={n.href} className="hover:text-gray-300 transition">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex justify-end">
          <AuthNavbar />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
