// "use client";
// import React, { FC } from "react";
// import IProduct from "@/types/index";
// import { categories } from "@/helper/categories";
// import Button from "../ui/button";
// const ProductCardCart: FC<Partial<IProduct>> = ({
//   description,
//   id,
//   image,
//   name,
//   price,
//   stock,
//   categoryId,
// }) => {
//   return (
//     <div className="flex gap-3 w-full flex-col md:flex-row">
//       <div className="flex-[.1] h-44">
//         <img src={image} alt={name} />
//       </div>
//       <div className="flex-[.8]">
//         <span>
//           {categories.find((c) => c.id == categoryId)?.name || "Categoria"}
//         </span>
//         <h3>{name}</h3>
//         <p>{description}</p>
//         <span>${price}</span>
//         <div>
//           <Button label="Eliminar" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProductCardCart;
