import Footer from "@/components/layout/footer";
import Navbar from "@/components/navbar/navbar";
import React from "react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Navbar />

      <main className="flex-1 w-full flex justify-center relative  sm:px-6 md:px-8">
        <div className="absolute top-12 bottom-10 left-0 right-0 flex justify-center z-0">
          <div className="bg-[#ededed] w-full max-w-screen-xl my-2 mx-4 rounded-md" />
        </div>
        <div className="relative  flex flex-col items-center justify-center min-h-screen text-center">
          <h1 className="  text-8xl font-bold">404</h1>
          <p className="text-6xl font-bold">Not Found!</p>
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default NotFound;
