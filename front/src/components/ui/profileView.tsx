"use client";
import { IUser } from "@/types";
import { geistSans } from "@/styles/fonts";

interface ProfileViewProps {
  user: IUser;
}

const ProfileView = ({ user }: ProfileViewProps) => {
  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-gray-100 ${geistSans.variable} font-sans`}
    >
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md border border-gray-200">
        <h1 className="text-2xl font-semibold mb-6 text-center text-gray-800">
          Bienvenido/a
        </h1>
        <div className="space-y-4 text-gray-700 text-sm">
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
    </div>
  );
};

export default ProfileView;
