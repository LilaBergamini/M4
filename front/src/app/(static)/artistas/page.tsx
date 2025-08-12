import Image from "next/image";
import LayoutMainViews from "@/app/(views)/layout";
import { artistas } from "@/helper/artist";
import { geistSans, graduate } from "@/styles/fonts";

export default function ArtistPage() {
  return (
    <LayoutMainViews>
      <div className={`max-w-5xl mx-auto px-4 py-12 ${geistSans.className}`}>
        <h1
          className={`text-3xl text-center md:text-4xl font-bold mb-10  text-black ${graduate.className}`}
        >
          Artistas que confían en nosotros
        </h1>

        <div className="flex flex-col gap-10">
          {artistas.map((artista) => (
            <div
              key={artista.id}
              className="flex flex-col md:flex-row items-start md:items-center gap-6"
            >
              <Image
                src={artista.imagen}
                alt={artista.nombre}
                width={300}
                height={300}
                className="rounded-xl object-cover w-[200px] h-[200px]"
              />
              <div>
                <h2 className="text-xl font-bold mb-2">{artista.nombre}</h2>
                <p className="text-base font-semibold text-black">
                  {artista.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LayoutMainViews>
  );
}
