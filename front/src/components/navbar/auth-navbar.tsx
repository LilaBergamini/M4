"use client";

import { routes } from "@/routes";
import React from "react";
import Link from "next/link";
import { useAuthContext } from "@/context/authContext";
import { IoCartOutline, IoLogOutOutline } from "react-icons/io5";
import { PiUserCircleDuotone } from "react-icons/pi";
import { usePathname, useRouter } from "next/navigation";
export const AuthNavbar = () => {
  const { isAuth, resetUserData, user } = useAuthContext();
  const pathname = usePathname();
  const router = useRouter();

  const showLogin = pathname === "/login";
  const showRegister = pathname === "/register";

  const logout = () => {
    resetUserData();
    if (pathname === routes.home) {
      router.replace(routes.login);
    } else {
      router.replace(routes.home);
    }
  };

  if (isAuth === null) {
    return <div>Loading...</div>;
  }

  if (!isAuth) {
    return (
      <div className="flex items-center space-x-4 rtl:space-x-reverse">
        {!showLogin && (
          <Link href={routes.login}>
            <button className="text-xs font-medium font-sans text-white uppercase tracking-wide hover:text-primary-300 transition">
              Iniciar Sesión
            </button>
          </Link>
        )}

        {!showRegister && (
          <Link href={routes.register}>
            <button className="text-xs font-medium font-sans text-white uppercase tracking-wide border border-white px-3 py-1 rounded hover:bg-white hover:text-black transition">
              Registrarse
            </button>
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4 rtl:space-x-reverse">
      <Link href={routes.cart}>
        <IoCartOutline className="h-5 w-5 text-primary-500" />
      </Link>

      <Link href={routes.profile}>
        <div className="flex items-center space-x-2 rtl:space-x-reverse">
          <PiUserCircleDuotone className="h-8 w-8 text-primary-500" />
          <span className="cursor-pointer font-medium">{user?.name}</span>
        </div>
      </Link>

      <button onClick={logout} className="cursor-pointer">
        <IoLogOutOutline className="h-5 w-5 text-primary-500" />
      </button>
    </div>
  );
};
