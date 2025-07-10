// interface IProduct {
//   id: number;
//   name: string;
//   price: number;
//   description: string;
//   image: string;
//   categoryId: number;
//   stock: number;
// }
// export const products: IProduct[] = [
//   {
//     id: 1,
//     name: "1954 Les Paul Goldtop Reissue - Double Gold",
//     price: 4699.0,
//     description:
//       "Cuerpo sólido de caoba con tapa de arce, pastillas P-90 y perfil de mástil '54 Rounded C.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/GibsonGT.png?updatedAt=1751488041374",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 2,
//     name: "1958 Korina Flying V Reissue (Black Pickguard) - Natural",
//     price: 9999.0,
//     description:
//       "Construida en korina con pastillas Custombucker y mástil en perfil '58 Rounded Medium C.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/58KFVVOGH1_front.png?updatedAt=1751487903945",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 3,
//     name: "1963 Firebird V - Vintage Sunburst",
//     price: 6499.0,
//     description:
//       "Neck-through de caoba, mini-humbuckers Firebird y clavijas banjo-style.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/FB5VOVSNM1_front.png?updatedAt=1751488041605",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 4,
//     name: "1964 SG Standard With Maestro Vibrola Cherry Red Ultra Light Aged - Cherry Red",
//     price: 5199.0,
//     description:
//       "Cuerpo de caoba liviana, pastillas Custombucker Alnico III y sistema Vibrola.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/Sg%2061.png?updatedAt=1751488041571",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 5,
//     name: "Blues Junior® IV 30th Anniversary",
//     price: 2500,
//     description:
//       "Amplificador a válvulas de 15W con altavoz Celestion A-Type y reverberación mejorada.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/2231500030_fen_amp_frt_1_nr.png?updatedAt=1751488502690",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 6,
//     name: "Blues Junior® Lacquered Tweed",
//     price: 1500,
//     description:
//       "15W a válvulas, estética tweed, EQ de 3 bandas, reverb y altavoz Jensen C12N.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/0213205700_amp_frt_001_nr.png?updatedAt=1751488502781",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 7,
//     name: "Hot Rod Deluxe™ IV",
//     price: 4000,
//     description:
//       "Amplificador de 40W con 3 canales, loop de efectos, y altavoz Celestion A-Type.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/2231200000_amp_frt_001_nr.png?updatedAt=1751488502646",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 8,
//     name: "Fender Vibro Champ Custom",
//     price: 5000,
//     description:
//       "5W a válvulas con circuito de vibrato y altavoz de 10”, ideal para estudio.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/Fender%20%2068%20vibro%20champ%20custmo.png?updatedAt=1751488078866",
//     categoryId: 1,
//     stock: 0,
//   },
//   {
//     id: 9,
//     name: "Fender 68 Custom Twin Reverb",
//     price: 6250,
//     description:
//       "85W a válvulas, doble canal con reverb y vibrato, y dos altavoces Celestion.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/fender%2068%20Custom%20Twin%20Reverb.png?updatedAt=1751488042737",
//     categoryId: 1,
//     stock: 0,
//   },

//   {
//     id: 11,
//     name: "Ibanez BTB1936 NTL",
//     price: 6250,
//     description:
//       "Bajo eléctrico de 6 cuerdas con cuerpo de fresno con tapa de arce rizado, mástil de cinco piezas de arce/panga panga y electrónica premium Aguilar. Ideal para bajistas profesionales que buscan rango extendido y versatilidad tonal.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/TBCL4SNAGH1_2_Front.png?updatedAt=1752071363598",
//     categoryId: 3,
//     stock: 3,
//   },
//   {
//     id: 12,
//     name: "Ibanez BTB845 NTL",
//     price: 5450,
//     description:
//       "Bajo eléctrico de 5 cuerdas con cuerpo de okoume y tapa de nogal, mástil de arce y nogal de cinco piezas, diapasón de jatoba, y pastillas Bartolini. Sonido cálido y definido, ideal para estilos modernos y técnicos.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/TBKB5SNABH1_2_Front.png?updatedAt=1752071362626",
//     categoryId: 3,
//     stock: 4,
//   },
//   {
//     id: 13,
//     name: "Gibson SJ-200 Heritage Cherry Sunburst",
//     price: 8690,
//     description:
//       "Guitarra acústica jumbo con tapa de abeto macizo y fondo/laterales de arce flameado. Reconocida por su proyección potente y estética icónica, es ideal para escenarios grandes y grabaciones profesionales.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/Jimmy_Page_SJ200_Blade_2.png?updatedAt=1752071311070",
//     categoryId: 1,
//     stock: 2,
//   },
//   {
//     id: 14,
//     name: "Gibson Thunderbird Bass Ebony",
//     price: 6790,
//     description:
//       "Bajo eléctrico de 4 cuerdas con cuerpo de caoba, mástil neck-through, dos humbuckers Thunderbird y acabado en negro brillante. Sonido profundo y agresivo, ideal para rock y metal.",
//     image:
//       "https://ik.imagekit.io/rollaivanh/Instrumentos/__static.gibson.com_product-images_USA_USAKUC232_Tobacco_Burst_BAT400TBCH1_1.jpg?updatedAt=1752071219070",
//     categoryId: 3,
//     stock: 5,
//   },
// ];
