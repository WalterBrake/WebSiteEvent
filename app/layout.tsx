import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evento Digital - Registro",
  description: "Landing page para evento digital interactivo",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
