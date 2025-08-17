"use client";

import React from "react";
import { EyeIcon, EyeOff } from "lucide-react";
import * as yup from "yup";
import { postLogin } from "@/services/auth";
import { toast } from "react-toastify";
import { useAuthContext } from "@/context/authContext";
import { useRouter } from "next/navigation";
import { routes } from "@/routes";

// Validación
const loginSchema = yup.object({
  email: yup
    .string()
    .email("El correo electrónico debe ser válido")
    .required("El correo electrónico es obligatorio"),
  password: yup
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .required("La contraseña es obligatoria"),
});

const LoginForm = () => {
  const { saveUserData } = useAuthContext();
  const router = useRouter();

  const [formData, setFormData] = React.useState({ email: "", password: "" });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [globalError, setGlobalError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Limpia el error global al modificar cualquier campo
    if (globalError) setGlobalError(null);
  };

  const handleShowPassword = () => setShowPassword((prev) => !prev);

  const handleValidation = async (): Promise<boolean> => {
    try {
      await loginSchema.validate(formData, { abortEarly: false });
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const newErrors: Record<string, string> = {};
        error.inner.forEach((curr) => {
          if (curr.path) newErrors[curr.path] = curr.message;
        });
        setErrors(newErrors);
      }
      return false;
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const isValid = await handleValidation();
    if (!isValid) return;

    setLoading(true);
    setGlobalError(null);

    try {
      const res = await postLogin(formData);
      // Ajusta estas lecturas según cómo responda tu backend
      const status = (res as any)?.status;
      const hasError = res?.errors || !res?.data;

      if (hasError) {
        // Si el backend te da status 401 o un mensaje claro:
        const msg =
          (res as any)?.errors?.message ||
          (res as any)?.message ||
          status === 401
            ? "Correo o contraseña incorrectos"
            : "No se pudo iniciar sesión. Inténtalo nuevamente.";
        setGlobalError(msg);
        return;
      }

      // Éxito
      toast.success("Inicio de sesión exitoso");
      saveUserData(res.data!);
      localStorage.setItem("user", JSON.stringify(res.data));
      router.push(routes.home);
    } catch (err: any) {
      const status = err?.response?.status;
      setGlobalError(
        status === 401
          ? "Correo o contraseña incorrectos"
          : "Ocurrió un error al iniciar sesión. Inténtalo de nuevo."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md px-6 py-6 bg-black rounded-md shadow-md sm:px-8 sm:py-8">
      <h1 className="text-center text-3xl font-graduate mb-1 text-white">
        C.H.I
      </h1>
      <p className="text-center text-sm text-gray-300 mb-4 uppercase tracking-wide">
        Iniciar sesión
      </p>

      {/* Error global visible arriba del formulario */}
      {globalError && (
        <div className="mb-4 rounded-sm border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 text-center">
          {globalError}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-4 text-sm">
        <div>
          <label htmlFor="email" className="block font-medium text-white mb-1">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleOnChange}
            className="block w-full bg-white text-black border border-gray-300 rounded-sm p-2 text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-white"
          />
          {errors.email && (
            <div className="text-red-500 text-xs mt-1">{errors.email}</div>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="block font-medium text-white mb-1"
          >
            Contraseña
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleOnChange}
              className="block w-full bg-white text-black border border-gray-300 rounded-sm p-2 text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-white pr-10"
            />
            <button
              type="button"
              onClick={handleShowPassword}
              className="absolute inset-y-0 right-2 flex items-center text-black"
            >
              {showPassword ? <EyeOff size={18} /> : <EyeIcon size={18} />}
            </button>
          </div>
          {errors.password && (
            <div className="text-red-500 text-xs mt-1">{errors.password}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-white text-black py-2 rounded-sm mt-4 hover:bg-gray-200 transition disabled:opacity-60"
        >
          {loading ? "Cargando..." : "Iniciar sesión"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
