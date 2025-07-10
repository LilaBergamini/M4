"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import React from "react";

export default function Register() {
  const initialValues = {
    name: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Este campo es obligatorio."),
    email: Yup.string()
      .email("Por favor ingresá un email válido.")
      .required("Este campo es obligatorio."),
    password: Yup.string().required("Este campo es obligatorio."),
    address: Yup.string().required("Este campo es obligatorio."),
    phone: Yup.string().required("Este campo es obligatorio."),
  });

  const handleSubmit = (values: typeof initialValues) => {
    console.log("Datos enviados:", values);
  };

  return (
    <div className="w-full max-w-sm px-6 py-6 bg-white/90 rounded-md shadow-md sm:px-8 sm:py-8">
      <h1 className="text-center text-3xl font-graduate mb-1 text-black">
        C.H.I
      </h1>
      <p className="text-center text-sm text-gray-800 mb-6 uppercase tracking-wide">
        Registrate
      </p>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="space-y-4 text-sm">
          {[
            { name: "name", label: "Nombre completo", type: "text" },
            { name: "email", label: "Correo electrónico", type: "email" },
            { name: "password", label: "Contraseña", type: "password" },
            { name: "address", label: "Dirección", type: "text" },
            { name: "phone", label: "Teléfono", type: "text" },
          ].map(({ name, label, type }) => (
            <div key={name}>
              <label
                htmlFor={name}
                className="block font-medium text-black mb-1"
              >
                {label}
              </label>
              <Field
                id={name}
                name={name}
                type={type}
                className="block w-full bg-black text-white border border-gray-300 rounded-sm p-2 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <ErrorMessage
                name={name}
                component="div"
                className="text-red-600 text-xs mt-1"
              />
            </div>
          ))}

          <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded-sm mt-4 hover:bg-opacity-90 transition"
          >
            Crear cuenta
          </button>
        </Form>
      </Formik>
    </div>
  );
}
