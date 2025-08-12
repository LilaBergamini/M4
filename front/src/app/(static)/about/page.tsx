"use client";
import React from "react";
import { geistMono } from "@/styles/fonts";
import LayoutMainViews from "@/app/(views)/layout";

const AboutSection = () => {
  return (
    <LayoutMainViews>
      <div
        className={`${geistMono.variable} font-mono text-black min-h-screen flex items-center justify-center p-8`}
      >
        <div>
          <p className="text-sm leading-relaxed text-center">
            <strong>Sobre Nosotros</strong>
            <br />
            <br />
            Custom Hangar Guitars nace de una pasión profunda por los
            instrumentos de alta gama y el deseo de ofrecer un espacio dedicado
            exclusivamente a músicos que buscan excelencia. Somos una tienda
            virtual especializada en guitarras, bajos y amplificadores de
            calidad premium, cuidadosamente seleccionados para músicos
            exigentes.
            <br />
            <br />
            En un mundo donde la producción en masa domina, nosotros apostamos
            por la exclusividad, el detalle y la autenticidad. Cada instrumento
            que ingresa a nuestro catálogo es previamente inspeccionado, probado
            y evaluado para garantizar que cumpla con los más altos estándares
            tanto en sonido como en construcción. No trabajamos con productos
            genéricos: cada pieza cuenta su propia historia.
            <br />
            <br />
            Nuestro equipo está conformado por músicos, técnicos y
            coleccionistas con experiencia real en el rubro. Esto nos permite no
            solo ofrecer productos, sino también acompañamiento experto,
            recomendaciones personalizadas y un trato cercano a cada cliente.
            <br />
            <br />
            Además, en Custom Hangar Guitars creemos en la importancia de
            mantener vivo el espíritu artesanal que define a estos instrumentos.
            Por eso nos enfocamos en modelos icónicos, reissues históricas,
            ediciones limitadas y marcas que representan lo mejor del legado
            musical.
            <br />
            <br />
            Gracias por visitarnos. Estás en el lugar correcto si buscás algo
            más que una simple compra: buscás una conexión con el instrumento
            adecuado. Estamos acá para ayudarte a encontrarlo.
          </p>
        </div>
      </div>
    </LayoutMainViews>
  );
};

export default AboutSection;
