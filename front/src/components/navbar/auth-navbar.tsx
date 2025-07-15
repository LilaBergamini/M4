"use client";

import { routes } from "@/routes";
import React from "react";
import Link from "next/link";
import { useAuthContext } from "@/context/authContext";
import { IoCartOutline } from "react-icons/io5";
import { IoLogOutOutline } from "react-icons/io5";
import { PiUserCircleDuotone } from "react-icons/pi";
import { usePathname } from "next/navigation";

export const AuthNavbar = () => {
  const { isAuth, resetUserData } = useAuthContext();
  const pathname = usePathname();
  const user = {
    id: 1,
    name: "Candela Aznarez",
    email: "cande@example.com",
    address: "Av. Siempreviva 742, Buenos Aires",
    phone: "+54 9 11 2345 6789",
    role: "user",
  };

  const logout = () => {
    resetUserData();
    if (pathname === routes.home) {
      location.href = routes.login;
      return;
    }

    // Redirección a la home no con el router de Next sino forzando a que se re buildee toda la app de react de nuevo
    location.assign(routes.home);
  };
};

if (isAuth === null) {
  return <div>Loading...</div>;
}
if (!isAuth) {
  // Lo que se muestra si el usuario NO está autenticado
  return (
    <div>
      <Link href={routes.login}>
        <Button
          label="Iniciar Sesión"
          className="bg-primary-500 text-white hover:bg-primary-700"
        />
      </Link>

      <Link href={routes.register}>
        <Button label="Registrarse" variant="outline" />
      </Link>
    </div>
  );
}
// Lo que se muestra si el usuario SÍ está autenticado
return (
  <div className="flex items-center space-x-4 rtl:space-x-reverse">
    <Link href={routes.cart}>
      <IoCartOutline className="h-5 w-5 text-primary-500" />
    </Link>

    <Link href={routes.profile}>
      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        <PiUserCircleDuotone className="h-8 w-8 text-primary-500" />
        <span className="cursor-pointer font-medium">{user.name}</span>
      </div>
    </Link>

    <div onClick={logout} className="cursor-pointer">
      <IoLogOutOutline className="h-5 w-5 text-primary-500" />
    </div>
  </div>
);
