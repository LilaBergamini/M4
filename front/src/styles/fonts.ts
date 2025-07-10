import { Geist, Geist_Mono, Graduate } from "next/font/google";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Custom Hangar Instruments",
  description: "Instrumentos únicos desde 2017",
};

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const graduate = Graduate({
  variable: "--font-graduate",
  weight: "400",
  subsets: ["latin"],
});
