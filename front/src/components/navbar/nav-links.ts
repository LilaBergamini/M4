import { routes } from "@/routes";

interface INavLinkItem {
  href: string;
  label: string;
}

export const navLinks: INavLinkItem[] = [
  {
    href: routes.artistas,
    label: "Artistas",
  },
  {
    href: routes.products,
    label: "Productos",
  },
  {
    href: routes.sobre_nosotros,
    label: "Sobre Nosotros",
  },
  {
    href: routes.contacto,
    label: "Contacto",
  },
  // {
  //   href: routes.profile,
  //   label: "Perfil",
  // },
];
