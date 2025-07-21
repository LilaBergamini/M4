"use client";

import ProfileView from "@/components/ui/profileView";
import { useAuthContext } from "@/context/authContext";
import React from "react";

const Profile = () => {
  const { user } = useAuthContext();

  if (!user) return <div>No user data available</div>;

  console.log(user);
  return (
    <div>
      <ProfileView user={user} />
      <h3 className="text-xl font-semibold mb-3 text-center text-gray-800"></h3>
      <ul className="space-y-4">
        {user.orders?.map((order) => (
          <li
            key={order.id}
            className="border border-gray-200 rounded-md p-4 bg-gray-50 text-sm text-gray-700"
          >
            {order.id}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Profile;
