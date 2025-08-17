"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { graduate, geistSans } from "@/styles/fonts";
import { navLinks } from "./nav-links";
import { AuthNavbar } from "./auth-navbar";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-black text-white px-6 py-4">
      <nav
        className={`max-w-7xl mx-auto grid grid-cols-3 items-end ${geistSans.variable}`}
      >
        {/* Logo */}
        <Link
          href="/"
          className={`text-lg tracking-widest font-light uppercase text-white text-[24px] ${graduate.variable}`}
        >
          C.H.I
        </Link>

        {/* Links - Desktop */}
        <ul className="hidden md:flex justify-center flex-nowrap gap-x-6 gap-y-2 text-sm tracking-wide font-light uppercase font-sans">
          {navLinks.map((n, i) => (
            <li key={i}>
              <Link href={n.href} className="hover:text-gray-300 transition">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth - Desktop */}
        <div className="hidden md:flex justify-end">
          <AuthNavbar />
        </div>

        {/* Botón Hamburger - Mobile */}
        <div className="flex justify-end md:hidden">
          <button
            aria-label="Abrir menú"
            onClick={() => setOpen(!open)}
            className="p-2"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Panel Mobile */}
      {open && (
        <div className="md:hidden bg-black border-t border-white/10">
          <ul className="flex flex-col gap-4 p-4 text-sm tracking-wide font-light uppercase font-sans">
            {navLinks.map((n, i) => (
              <li key={i}>
                <Link
                  href={n.href}
                  className="block hover:text-gray-300 transition"
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="p-4 border-t border-white/10">
            <AuthNavbar />
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
