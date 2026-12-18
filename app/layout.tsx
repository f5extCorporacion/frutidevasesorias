import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Servicios FrutiDev — Ventas de Aplicaciones y Agentes AI",
    template: "%s | FrutiDev",
  },
  description:
    "Ventas de aplicaciones para mejorar tus servicios, optimizar ventas con agentes de inteligencia artificial y desarrollo robusto para tu empresa.",
  keywords: [
    "ventas de aplicaciones",
    "aplicaciones para servicios",
    "optimizar ventas",
    "agentes AI",
    "inteligencia artificial para empresas",
    "desarrollo de software",
    "sistemas empresariales",
    "automatización de ventas",
    "FrutiDev",
  ],
  icons: {
    icon: "/services/marca.png",
    shortcut: "/services/marca.png",
    apple: "/services/marca.png",
  },
  openGraph: {
    title: "Servicios FrutiDev — Ventas de Aplicaciones y Agentes AI",
    description:
      "Ventas de aplicaciones para mejorar tus servicios, optimizar ventas con agentes de inteligencia artificial y desarrollo robusto para tu empresa.",
    images: ["/services/marca.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicios FrutiDev — Ventas de Aplicaciones y Agentes AI",
    description:
      "Ventas de aplicaciones para mejorar tus servicios, optimizar ventas con agentes de inteligencia artificial y desarrollo robusto para tu empresa.",
    images: ["/services/marca.png"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" data-theme="corporate">
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}