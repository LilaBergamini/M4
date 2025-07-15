import React, { FC } from "react";
import Navbar from "@/components/navbar/navbar";
import Footer from "@/components/layout/footer";

interface LayoutMainViewsProps {
  children: React.ReactNode;
}

const LayoutMainViews: FC<LayoutMainViewsProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-black">
      <Navbar />

      <main className="flex-1 w-full flex justify-center relative  sm:px-6 md:px-8">
        <div className="absolute top-[40px] bottom-10 left-0 right-0 flex justify-center z-0">
          <div className="bg-[#ededed]  w-full max-w-screen-xl mx-4 rounded-md" />
        </div>

        <div className="relative z-10 w-full max-w-screen-xl p-4">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default LayoutMainViews;
