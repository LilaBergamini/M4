"use client";
import { IUser } from "@/types";
import { createContext, useContext, useState, JSX, useEffect } from "react";
import { LoginResponse } from "@/services/types";

type AuthContextType = {
  //estados para manejar autenticacion
  isAuth: boolean | null;
  user: IUser | null;
  token: string | null;
  //acciones para manejar autenticacion
  saveUserData: (data: LoginResponse) => void;
  resetUserData: () => void;
};

const AUTH_KEY = "authdata"; //key for localstorage

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element => {
  const [isAuth, setIsAuth] = useState<boolean | null>(false);
  const [user, setUser] = useState<IUser | null>(null);
  const [token, setToken] = useState<string | null>(null);

  //Accion
  const saveUserData = (data: LoginResponse) => {
    setUser(data.user);
    setToken(data.token);
    setIsAuth(true);
    localStorage.setItem(
      AUTH_KEY, //"authdata"
      JSON.stringify(data)
    );
    //Guardar los datos del contexto en el localstorage
  };

  const resetUserData = () => {
    setUser(null);
    setToken(null);
    setIsAuth(false);
    // eliminar los datos del contexto del localstorage
    localStorage.removeItem(AUTH_KEY);
  };

  //restaurar los datos del contexto
  useEffect(() => {
    const storage = JSON.parse(localStorage.getItem(AUTH_KEY) || "{}");
    //vamos a obtener el objeto js guardado en nuestro localstorage
    //en caso de que estuviera logeado y borrara el localstorage
    if (storage === undefined || !Object.keys(storage)?.length) {
      setIsAuth(false);
      return;
    }

    const storageType = storage as any;

    setUser(storageType?.user);
    setIsAuth(storageType?.login);
    setToken(storageType?.token);
  }, []);

  return (
    <AuthContext.Provider
      value={{ isAuth, user, token, saveUserData, resetUserData }}
    >
      {children}
    </AuthContext.Provider>
  );
};

//Custom Hook
export const useAuthContext = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuthContext debe usarse dentro de un AuthProvider");
  }

  return context;
};
