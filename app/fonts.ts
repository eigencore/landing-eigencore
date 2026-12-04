import { Cantarell, Catamaran } from "next/font/google";

export const cantarell = Cantarell({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cantarell",
  display: "swap",
});

export const catamaran = Catamaran({
  subsets: ["latin"],
  variable: "--font-catamaran",
  display: "swap",
});
