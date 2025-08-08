export type Artista = {
  id: number;
  nombre: string;
  descripcion: string;
  imagen: string;
};

export const artistas: Artista[] = [
  {
    id: 1,
    nombre: "Dizzy Espeche",
    descripcion:
      "Guitarrista y productor argentino, conocido por su trabajo con Fito Páez y Vicentico. Confió en nosotros en 2023 para adquirir una guitarra custom que hoy forma parte de su set en vivo.",
    imagen: "/Artist/dizzy.jpg",
  },
  {
    id: 2,
    nombre: "Ricardo Mollo",
    descripcion:
      "Líder de Divididos y referente del rock nacional. En 2022 eligió nuestras guitarras por su calidad sonora y precisión para sus presentaciones en vivo.",
    imagen: "/Artist/mollo.jpg",
  },
  {
    id: 3,
    nombre: "Gaby Carámbula",
    descripcion:
      "Cantautora y guitarrista con una larga trayectoria en la escena local. Desde 2021 usa nuestras guitarras tanto en estudio como en shows acústicos.",
    imagen: "/Artist/gaby.webp",
  },
  {
    id: 4,
    nombre: "Alambre González",
    descripcion:
      "Uno de los grandes guitarristas del blues y rock argentino. Confió en nuestra app en 2024 para elegir su nueva guitarra de escenario.",
    imagen: "/Artist/alambre.jpg",
  },
];
