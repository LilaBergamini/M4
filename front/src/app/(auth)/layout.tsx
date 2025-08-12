"use client";

import Image from "next/image";
import { ReactNode } from "react";

export default function LoginRegisterLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="relative min-h-screen w-full">
      <Image
        src="/valvulas.jpg"
        alt="Fondo completo"
        fill
        quality={100}
        className="object-cover"
        priority
      />

      <div className="relative z-10 flex items-center justify-center min-h-screen">
        {children}
      </div>
    </main>
  );
}
