"use client";

import { Formik, Form, Field, ErrorMessage, FormikHelpers } from "formik";
import * as Yup from "yup";
import React, { useState } from "react";
import { postRegister } from "@/services/auth";
import { RegisterUserDto } from "@/types/index";
import { useRouter } from "next/navigation";

const validationSchema = Yup.object({
  name: Yup.string().required("Este campo es obligatorio."),
  email: Yup.string()
    .email("Por favor ingresá un email válido.")
    .required("Este campo es obligatorio."),
  password: Yup.string().required("Este campo es obligatorio."),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Las contraseñas no coinciden.")
    .required("Este campo es obligatorio."),
  address: Yup.string().required("Este campo es obligatorio."),
  phone: Yup.string().required("Este campo es obligatorio."),
});

const RegisterForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const initialValues: RegisterUserDto & { confirmPassword: string } = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    address: "",
    phone: "",
  };

  const router = useRouter();

  const handleSubmit = async (
    values: typeof initialValues,
    { setSubmitting }: FormikHelpers<typeof initialValues>
  ) => {
    const { ...data } = values;

    const res = await postRegister(data);

    if (res.errors) {
      alert(`Error: ${res.errors}`);
    } else {
      alert(res.message);

      router.push("/login");
    }

    setSubmitting(false);
  };

  return (
    <div className="w-full max-w-md px-6 py-4 bg-black  shadow-md sm:px-8 sm:py-6 ">
      <h1 className="text-center text-3xl font-graduate mb-0 text-white">
        C.H.I
      </h1>
      <p className="text-center text-sm text-gray-300 mb-4 uppercase tracking-wide">
        Registrate
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="space-y-3 text-sm">
          {[
            { name: "name", label: "Nombre completo", type: "text" },
            { name: "email", label: "Correo electrónico", type: "email" },
            {
              name: "password",
              label: "Contraseña",
              type: showPassword ? "text" : "password",
            },
            {
              name: "confirmPassword",
              label: "Confirmar contraseña",
              type: showPassword ? "text" : "password",
            },
            { name: "address", label: "Dirección", type: "text" },
            { name: "phone", label: "Teléfono", type: "text" },
          ].map(({ name, label, type }) => (
            <div key={name}>
              <label
                htmlFor={name}
                className="block font-medium text-white mb-1"
              >
                {label}
              </label>
              <Field
                id={name}
                name={name}
                type={type}
                className="block w-full bg-white text-black border border-gray-300 rounded-sm p-1.5 text-sm placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <ErrorMessage
                name={name}
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>
          ))}

          <button
            type="button"
            className="text-xs  text-white mb-1"
            onClick={togglePasswordVisibility}
          >
            {showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
          </button>

          <button
            type="submit"
            className="w-full bg-white text-black py-2 rounded-sm mt-2 hover:bg-gray-200 transition"
          >
            Crear cuenta
          </button>
        </Form>
      </Formik>
    </div>
  );
};

export default RegisterForm;
