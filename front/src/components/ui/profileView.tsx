"use client";
import { useEffect, useState } from "react";
import { IUser, IOrder, IProduct } from "@/types";
import { geistSans } from "@/styles/fonts";
import { getOrders } from "@/services/orders";
import { useAuthContext } from "@/context/authContext";

interface ProfileViewProps {
  user: IUser;
}

const ProfileView = ({ user }: ProfileViewProps) => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuthContext();
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders(user.id.toString(), token!);
        console.log(data);
        setOrders(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching orders:", error);
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, user.id]);

  return (
    <div
      className={`mt-20 flex items-center justify-center ${geistSans.variable} font-sans`}
    >
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md border border-gray-200">
        <h1 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Bienvenido/a: {user.name}
        </h1>

        <div className="space-y-4 text-gray-700 text-sm">
          <p>
            <span className="font-medium">Nombre:</span> {user.name}
          </p>
          <p>
            <span className="font-medium">Email:</span> {user.email}
          </p>
          {user.address && (
            <p>
              <span className="font-medium">Dirección:</span> {user.address}
            </p>
          )}
          {user.phone && (
            <p>
              <span className="font-medium">Teléfono:</span> {user.phone}
            </p>
          )}
          <p>
            <span className="font-medium">Rol:</span> {user.role}
          </p>
        </div>

        {/* Órdenes del usuario */}
        <section className="mt-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">
            Órdenes realizadas
          </h2>
          {loading ? (
            <p className="text-center text-gray-600">Cargando órdenes...</p>
          ) : orders.length > 0 ? (
            <ul className="space-y-4 text-sm text-gray-700">
              {orders.map((order: IOrder) => (
                <li
                  key={order.id}
                  className="border border-gray-200 rounded-md p-4 bg-gray-50"
                >
                  <p>
                    <span className="font-medium">ID:</span> {order.id}
                  </p>
                  <p>
                    <span className="font-medium">Fecha:</span>{" "}
                    {new Date(order.date).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="font-medium">Estado:</span> {order.status}
                  </p>
                  <p className="mt-2 font-medium">Productos:</p>
                  <ul className="pl-4 list-disc">
                    {order.products.map((product: IProduct) => (
                      <li key={product.id}>
                        {product.name} – ${product.price.toFixed(2)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-gray-600">
              Aún no tenés órdenes realizadas.
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProfileView;
