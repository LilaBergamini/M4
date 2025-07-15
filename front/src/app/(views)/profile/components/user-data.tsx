"use client";

import { useAuthContext } from "@/context/authContext";
import React from "react";

const UserData = () => {
  const { user } = useAuthContext();

  if (!user) return <div>No user data aviable</div>;

  return (
    <div>
      <div className="mb-6 space-y-1 text-sm text-gray-700">
        <p>
          <span className="font-medium">Nombre:</span> {user.name}
        </p>
        <p>
          <span className="font-medium">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-medium">Dirección:</span> {user.address}
        </p>
        <p>
          <span className="font-medium">Teléfono:</span> {user.phone}
        </p>
        <p>
          <span className="font-medium">Rol:</span> {user.role}
        </p>
      </div>
    </div>
  );
};

export default UserData;
