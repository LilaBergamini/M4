import { AuthProvider } from "@/context/authContext";
import "../styles/globals.css";
import { CartProvider } from "@/context/cartContext";

export const metadata = {
  title: "Custom Hangar Instruments",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col font-sans bg-white text-gray-900">
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
