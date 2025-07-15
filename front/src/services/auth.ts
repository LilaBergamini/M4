"use server";
import axios from "axios";
import { RegisterUserDto, LoginUserDto } from "@/types/index";
import { LoginServiceResponse } from "./types";

const axiosApiBack = axios.create({
  baseURL: process.env.API_URL,
});
export const postRegister = async (data: RegisterUserDto) => {
  try {
    const res = await axiosApiBack.post("/users/register", data);

    if (!res.data) {
      console.warn("Invalid post register data format", res.data);
      return {
        message: "Error al registrar el usuario",
        errors: res.data,
      };
    }

    return {
      message: "Usuario registrado correctamente",
    };
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.warn("Error fetching post register", e?.message);
    }

    return {
      message: "Error al registrar el usuario",
      errors: (e as Error).message || "Error desconocido",
    };
  }
};

export const postLogin = async (
  data: LoginUserDto
): Promise<LoginServiceResponse> => {
  try {
    const res = await axiosApiBack.post("/users/login", data);

    if (!res.data) {
      console.warn("Invalid post Login data format", res.data);
      return {
        message: "Error al iniciar sesión",
        errors: res.data,
      };
    }

    return {
      message: "Usuario inició sesión correctamente",
      data: res.data,
    };
  } catch (e: unknown) {
    if (e instanceof Error) {
      console.warn("Error fetching post login", e?.message);
    }

    return {
      message: "Error al iniciar sesión",
      errors: (e as Error).message || "Error desconocido",
    };
  }
};
