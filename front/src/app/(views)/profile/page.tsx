"use client";

import ProfileView from "@/components/ui/profileView";
import { useAuthContext } from "@/context/authContext";
import React from "react";

const Profile = () => {
  const { user } = useAuthContext();

  if (!user) return <div>No user data available</div>;

  return (
    <div>
      <ProfileView user={user} />
    </div>
  );
};

export default Profile;
