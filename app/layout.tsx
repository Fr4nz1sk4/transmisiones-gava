import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { sitioUrl } from "@/lib/datos";
import { AccionesContacto } from "@/components/sitio/acciones-contacto";
import { Footer } from "@/components/sitio/footer";
import { Header } from "@/components/sitio/header";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(sitioUrl),
  title: {
    default: "Transmisiones GAVA | Transmisiones automáticas en Santiago",
    template: "%s | Transmisiones GAVA",
  },
  description:
    "Taller especialista en transmisiones automáticas de Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC en Santiago centro. Cotiza en línea o escríbenos por WhatsApp.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CL" className={cn("font-sans", geist.variable)}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <AccionesContacto />
      </body>
    </html>
  );
}
