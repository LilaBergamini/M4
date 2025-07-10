import { AppDataSource } from "../config/dataSource";
import { Product } from "../entities/Product";
import { ProductRepository } from "../repositories/product.repository";

export const preLoadProducts = async () => {
  const products = await ProductRepository.find();
  if (!products.length)
    await AppDataSource.createQueryBuilder()
      .insert()
      .into(Product)
      .values(products)
      .execute();
  console.log("Products preloaded");
};

interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  categoryId: number;
  stock: number;
}

export const products: IProduct[] = [
  {
    id: 1,
    name: "1954 Les Paul Goldtop Reissue - Double Gold",
    price: 4699.0,
    description:
      "Cuerpo sólido de caoba con tapa de arce, pastillas P-90 y perfil de mástil '54 Rounded C.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/GibsonGT.png?updatedAt=1751488041374",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 2,
    name: "1958 Korina Flying V Reissue (Black Pickguard) - Natural",
    price: 9999.0,
    description:
      "Construida en korina con pastillas Custombucker y mástil en perfil '58 Rounded Medium C.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/58KFVVOGH1_front.png?updatedAt=1751487903945",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 3,
    name: "1963 Firebird V - Vintage Sunburst",
    price: 6499.0,
    description:
      "Neck-through de caoba, mini-humbuckers Firebird y clavijas banjo-style.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/FB5VOVSNM1_front.png?updatedAt=1751488041605",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 4,
    name: "1964 SG Standard With Maestro Vibrola Cherry Red Ultra Light Aged - Cherry Red",
    price: 5199.0,
    description:
      "Cuerpo de caoba liviana, pastillas Custombucker Alnico III y sistema Vibrola.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/Sg%2061.png?updatedAt=1751488041571",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 5,
    name: "Blues Junior® IV 30th Anniversary",
    price: 2500,
    description:
      "Amplificador a válvulas de 15W con altavoz Celestion A-Type y reverberación mejorada.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/2231500030_fen_amp_frt_1_nr.png?updatedAt=1751488502690",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 6,
    name: "Blues Junior® Lacquered Tweed",
    price: 1500,
    description:
      "15W a válvulas, estética tweed, EQ de 3 bandas, reverb y altavoz Jensen C12N.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/0213205700_amp_frt_001_nr.png?updatedAt=1751488502781",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 7,
    name: "Hot Rod Deluxe™ IV",
    price: 4000,
    description:
      "Amplificador de 40W con 3 canales, loop de efectos, y altavoz Celestion A-Type.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/2231200000_amp_frt_001_nr.png?updatedAt=1751488502646",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 8,
    name: "Fender Vibro Champ Custom",
    price: 5000,
    description:
      "5W a válvulas con circuito de vibrato y altavoz de 10”, ideal para estudio.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/Fender%20%2068%20vibro%20champ%20custmo.png?updatedAt=1751488078866",
    categoryId: 1,
    stock: 0,
  },
  {
    id: 9,
    name: "Fender 68 Custom Twin Reverb",
    price: 6250,
    description:
      "85W a válvulas, doble canal con reverb y vibrato, y dos altavoces Celestion.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/fender%2068%20Custom%20Twin%20Reverb.png?updatedAt=1751488042737",
    categoryId: 1,
    stock: 0,
  },

  {
    id: 11,
    name: "Ibanez BTB1936 NTL",
    price: 6250,
    description:
      "Bajo eléctrico de 6 cuerdas con cuerpo de fresno con tapa de arce rizado, mástil de cinco piezas de arce/panga panga y electrónica premium Aguilar. Ideal para bajistas profesionales que buscan rango extendido y versatilidad tonal.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/TBCL4SNAGH1_2_Front.webp",
    categoryId: 3,
    stock: 3,
  },
  {
    id: 12,
    name: "Ibanez BTB845 NTL",
    price: 5450,
    description:
      "Bajo eléctrico de 5 cuerdas con cuerpo de okoume y tapa de nogal, mástil de arce y nogal de cinco piezas, diapasón de jatoba, y pastillas Bartolini. Sonido cálido y definido, ideal para estilos modernos y técnicos.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/TBKB5SNABH1_2_Front.webp",
    categoryId: 3,
    stock: 4,
  },
  {
    id: 13,
    name: "Gibson SJ-200 Heritage Cherry Sunburst",
    price: 8690,
    description:
      "Guitarra acústica jumbo con tapa de abeto macizo y fondo/laterales de arce flameado. Reconocida por su proyección potente y estética icónica, es ideal para escenarios grandes y grabaciones profesionales.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/Jimmy_Page_SJ200_Blade_2.webp",
    categoryId: 1,
    stock: 2,
  },
  {
    id: 14,
    name: "Gibson Thunderbird Bass Ebony",
    price: 6790,
    description:
      "Bajo eléctrico de 4 cuerdas con cuerpo de caoba, mástil neck-through, dos humbuckers Thunderbird y acabado en negro brillante. Sonido profundo y agresivo, ideal para rock y metal.",
    image:
      "https://ik.imagekit.io/rollaivanh/Instrumentos/__static.gibson.com_product-images_USA_USAKRR84_Ebony_BAT4GSM00EBBC1_front.webp",
    categoryId: 3,
    stock: 5,
  },
];

// const productsToPreLoad: IProduct[] = [
//   {
//     name: "iPhone 11",
//     price: 699,
//     description:
//       "Experience power and elegance with the iPhone 11: capture stunning moments with its dual-camera system, enjoy exceptional performance, and immerse yourself in a brilliant Liquid Retina display. Discover a world of possibilities in the palm of your hand!",
//     image:
//       "https://www.apple.com/v/iphone-11/a/images/meta/og__f2j3dwkzna2u.png",
//     categoryId: 1,
//     stock: 10,
//   },
//   {
//     name: "MacBook Air",
//     price: 999,
//     description:
//       "Embrace efficiency and sophistication with the MacBook Air: lightweight design meets powerful performance, stunning Retina display brings your work to life, and all-day battery life keeps you productive wherever you go. Elevate your computing experience with the MacBook Air.",
//     image:
//       "https://www.apple.com/v/macbook-air/a/images/meta/og__d5k62k8b4qka.png",
//     categoryId: 2,
//     stock: 10,
//   },
//   {
//     name: "iPad Pro",
//     price: 799,
//     description:
//       "Unleash your creativity and productivity with the iPad Pro: powerful performance, stunning Liquid Retina display, and all-day battery life make the iPad Pro the perfect tool for work and play. Transform your ideas into reality with the iPad Pro.",
//     image:
//       "https://www.apple.com/v/ipad-pro/a/images/meta/og__d8m6x7smkntm.png",
//     categoryId: 3,
//     stock: 10,
//   },
//   {
//     name: "Apple Watch Series 6",
//     price: 399,
//     description:
//       "Stay connected and healthy with the Apple Watch Series 6: track your workouts, monitor your health, and stay in touch with the people and information you care about most. Experience the future of health and wellness with the Apple Watch Series 6.",
//     image:
//       "https://www.apple.com/v/apple-watch-series-6/a/images/meta/og__c1zv8c8n7q06.png",
//     categoryId: 4,
//     stock: 10,
//   },
//   {
//     name: "AirPods Pro",
//     price: 249,
//     description:
//       "Immerse yourself in sound with the AirPods Pro: active noise cancellation, transparency mode, and customizable fit make the AirPods Pro the perfect companion for music, calls, and everything in between. Elevate your audio experience with the AirPods Pro.",
//     image:
//       "https://www.apple.com/v/airpods-pro/a/images/meta/og__c1zv8c8n7q06.png",
//     categoryId: 5,
//     stock: 10,
//   },
//   {
//     name: "HomePod mini",
//     price: 99,
//     description:
//       "Elevate your home audio experience with the HomePod mini: immersive sound, intelligent assistant, and smart home hub make the HomePod mini the perfect addition to your home. Enjoy a world of music, news, and more with the HomePod mini.",
//     image:
//       "https://www.apple.com/v/homepod-mini/a/images/meta/og__d5k62k8b4qka.png",
//     categoryId: 6,
//     stock: 10,
//   },
// ];
