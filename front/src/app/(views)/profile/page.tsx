import React from "react";
import Image from "next/image";
import UserData from "./components/user-data";

const Profile = () => {
  const products = [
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
      name: "1964 SG Standard With Maestro Vibrola Cherry Red",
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
  ];

  return (
    <div className="max-w-xl mx-auto p-6 border border-gray-300 rounded-lg bg-white shadow-sm">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Perfil del Usuario
      </h2>
      <UserData />
      <h3 className="text-xl font-semibold mb-3 text-gray-800">Órdenes</h3>
      <ul className="space-y-4">
        {user.orders.map((order) => (
          <li
            key={order.id}
            className="border border-gray-200 rounded-md p-4 bg-gray-50 text-sm text-gray-700"
          >
            <p>
              <span className="font-medium">ID:</span> {order.id}
            </p>
            <p>
              <span className="font-medium">Estado:</span> {order.status}
            </p>
            <p>
              <span className="font-medium">Fecha:</span>{" "}
              {new Date(order.date).toLocaleString()}
            </p>

            <div className="mt-4 space-y-3">
              <p className="font-medium">Productos:</p>
              {order.products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-2 border border-gray-100 rounded-md"
                >
                  <div className="relative w-16 h-16 shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain rounded"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {product.name}
                    </p>
                    <p className="text-sm text-gray-600">${product.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Profile;
