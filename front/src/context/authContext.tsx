"use client";
import { IOrder, IUser } from "@/types";
import { createContext, useContext, useState, useEffect, JSX } from "react";
import { LoginResponse } from "@/services/types";
import Cookies from "js-cookie"; // <-- NUEVO

type AuthContextType = {
  isAuth: boolean | null;
  user: IUser | null;
  token: string | null;
  saveUserData: (data: LoginResponse) => void;
  resetUserData: () => void;
  updateUserOrders: (newOrder: IOrder) => void;
};

type StoredAuthData = {
  user: IUser;
  token: string;
  isAuth: boolean;
};

const AUTH_KEY = "authdata";
const TOKEN_COOKIE = "token"; // <-- NUEVO

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element => {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);
  const [user, setUser] = useState<IUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const saveUserData = (data: LoginResponse) => {
    setUser(data.user);
    setToken(data.token);
    setIsAuth(true);

    // --- ADICIÓN PARA MIDDLEWARE (cookie legible en server) ---
    Cookies.set(TOKEN_COOKIE, data.token, {
      secure: true,
      sameSite: "strict",
      // expires: 7, // opcional
    });
    // -----------------------------------------------------------

    localStorage.setItem(AUTH_KEY, JSON.stringify({ ...data, isAuth: true }));
  };

  const resetUserData = () => {
    setUser(null);
    setToken(null);
    setIsAuth(false);

    // --- ADICIÓN PARA MIDDLEWARE (eliminar cookie al logout) ---
    Cookies.remove(TOKEN_COOKIE);
    // -----------------------------------------------------------

    localStorage.removeItem(AUTH_KEY);
  };

  const updateUserOrders = (newOrder: IOrder) => {
    if (!user) return;

    const updatedUser: IUser = {
      ...user,
      orders: [...(user.orders || []), newOrder],
    };

    setUser(updatedUser);

    // Actualizar también en localStorage
    const storedData = JSON.parse(localStorage.getItem(AUTH_KEY) || "{}");

    const updatedStoredData = {
      ...storedData,
      user: updatedUser,
    };

    localStorage.setItem(AUTH_KEY, JSON.stringify(updatedStoredData));
  };

  useEffect(() => {
    const storage = JSON.parse(localStorage.getItem(AUTH_KEY) || "{}");

    if (!storage || !Object.keys(storage).length) {
      setIsAuth(false);
      setIsLoading(false);
      return;
    }

    const storageType = storage as StoredAuthData;

    setUser(storageType.user);
    setIsAuth(storageType.isAuth);
    setToken(storageType.token);
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-gray-600">
        Cargando ...
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        isAuth,
        user,
        token,
        saveUserData,
        resetUserData,
        updateUserOrders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext debe usarse dentro de un AuthProvider");
  }

  return context;
};
