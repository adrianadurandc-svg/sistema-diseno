import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import "../globals.css";

// Grupo Elena's design system uses one family (Poppins, 400–800) for both
// display and body text — see readme.md in the Claude Design project.
const heading = Poppins({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = Poppins({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fábrica de Activos — Grupo Elena",
  description:
    "Genera piezas de marca listas para descargar: redes sociales, comercial, presentaciones y landing pages.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${heading.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-black/5 bg-white">
          <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
            <Link href="/">
              <Logo size={38} />
            </Link>
            <span className="text-sm font-semibold text-black/50">Fábrica de Activos de Marca</span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
