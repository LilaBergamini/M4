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
    </div>
  );
};

export default Profile;
