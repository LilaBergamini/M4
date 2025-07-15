"use client";

import React from "react";
import { EyeIcon, EyeOff } from "lucide-react";
import * as yup from "yup";
import { postLogin } from "@/services/auth";
import { toast } from "react-toastify";
import { useAuthContext } from "@/context/authContext";
import { useRouter } from "next/navigation";
import { routes } from "@/routes";

// Esquema de validación con Yup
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
  const [formData, setFormData] = React.useState({
    email: "cande@example.com",
    password: "SuperSegura123!",
  });

  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [loading, setLoading] = React.useState(false);
  const [showPassword, setShowPassword] = React.useState(false);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleValidation = async () => {
    try {
      await loginSchema.validate(formData, { abortEarly: false });
      console.log("Validación exitosa");
      setErrors({});
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        const newErrors: Record<string, string> = {};
        error.inner.forEach((curr) => {
          if (curr.path) {
            newErrors[curr.path] = curr.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // Llama a la función de validación antes de enviar el formulario
    handleValidation();
    // Evita el comportamiento por defecto del formulario
    e.preventDefault();

    try {
      setLoading(true);
      const res = await postLogin(formData);

      if (res?.errors) {
        console.log("error", res);
        return toast.error("Ocurrió un error al iniciar sesión");
      }

      console.log("respuesta", res.data);
      toast.success("Inicio de sesión exitoso");

      // guardar los datos de usuario
      saveUserData(res.data);
      // guardar el token en localStorage o cookies

      // redireccionar a la página de inicio o dashboard
      setTimeout(() => {
        router.push(routes.home);
      }, 2000);
    } catch (error: unknown) {
      toast.error("Ocurrió un error al iniciar sesión");
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    }
  };

  return (
    <div className="w-full max-w-sm px-6 py-6 bg-white/90 rounded-md shadow-md sm:px-8 sm:py-8">
      <h1 className="text-center text-3xl font-graduate mb-1 text-black">
        C.H.I
      </h1>
      <p className="text-center text-sm text-gray-800 mb-6 uppercase tracking-wide">
        Iniciar sesión
      </p>

      <form onSubmit={onSubmit} className="space-y-4 text-sm">
        <div>
          <label htmlFor="email" className="block font-medium text-black mb-1">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            value={formData.email}
            onChange={handleOnChange}
            className="block w-full bg-black text-white border border-gray-300 rounded-sm p-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
          />
          {errors.email && (
            <div className="text-red-600 text-xs mt-1">{errors.email}</div>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="block font-medium text-black mb-1"
          >
            Contraseña
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={handleOnChange}
              className="block w-full bg-black text-white border border-gray-300 rounded-sm p-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white pr-10"
            />
            <button
              type="button"
              onClick={handleShowPassword}
              className="absolute inset-y-0 right-2 flex items-center text-white"
            >
              {showPassword ? <EyeOff size={18} /> : <EyeIcon size={18} />}
            </button>
          </div>
          {errors.password && (
            <div className="text-red-600 text-xs mt-1">{errors.password}</div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-2 rounded-sm mt-4 hover:bg-opacity-90 transition"
        >
          {loading ? "Cargando..." : "Iniciar sesión"}
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
