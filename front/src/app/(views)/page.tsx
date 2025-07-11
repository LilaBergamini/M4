import React from "react";
import { graduate } from "@/styles/fonts";
import Image from "next/image";
import Amplificador from "../../../public/AmplificadorLanding.png";
import Firebird from "../../../public/FirebirdLanding.png";

export default function Landing() {
  return (
    <section className="pt-[10px] pb-10 flex flex-col justify-center items-center gap-y-[75px]">
      <div
        className={`text-center font-graduate text-black text-4xl mb-4 w-[350px]
           ${graduate.variable}`}
      >
        Custom hangar Instruments
      </div>

      {/* Rectángulo negro con posicionamiento relativo */}
      <div className="w-screen bg-black h-[175px] relative flex items-center justify-center">
        {/* Imagen izquierda */}s
        <Image
          src={Amplificador}
          alt="Amplificador"
          width={290}
          height={200} // ajustá según el aspecto real de la imagen
          className="object-contain absolute left-16 top-20"
        />
        <Image
          src={Firebird}
          alt="Firebird"
          width={250}
          height={200} // ajustá según la proporción real
          className="object-contain absolute right-20 top-1/2 -translate-y-1/2"
        />
      </div>

      <div className="absolute inset-0 flex items-center justify-center z-10 px-4">
        <p className="text-white text-center max-w-xl text-lg leading-relaxed ">
          Desde 2017, en Custom Hangar Instruments nos especializamos en
          instrumentos de alta gama, seleccionados por su calidad, autenticidad
          y valor sonoro. <br />
          Nos enorgullece ofrecer piezas únicas a músicos que buscan algo más
          que un instrumento: buscan inspiración.
        </p>
      </div>
    </section>
  );
}
