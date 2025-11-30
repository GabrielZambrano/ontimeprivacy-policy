import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "On Time Service - Política de Privacidad",
  description: "Política de Privacidad y Eliminación de Datos de Usuario",
};

// Deshabilitar cache en Vercel (recomendado)
export const revalidate = 0;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased bg-[#2d1b4e]">{children}</body>
    </html>
  );
}
