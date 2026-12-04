import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { cantarell, catamaran } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "EigenCore", template: "%s · EigenCore" },
  description: "Investigación y productos de IA para todos.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${cantarell.variable} ${catamaran.variable}`}>
      <body className="flex min-h-dvh flex-col [&>main]:flex-1">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-surface"
        >
          Saltar al contenido
        </a>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
