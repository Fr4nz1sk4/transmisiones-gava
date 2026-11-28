import type { Metadata } from "next";
import { headers } from "next/headers";
import { sitioUrl, taller } from "@/lib/datos";

// Metadatos comunes de cada página: título, descripción, canónica y la vista
// previa al compartir (Open Graph). Sin esto, todas las páginas compartirían
// el título y la descripción del layout en WhatsApp y redes.

export const imagenCompartir = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Transmisiones GAVA: especialistas en transmisiones automáticas en Santiago",
};

export function metadatosPagina({
  titulo,
  descripcion,
  ruta,
}: {
  titulo: string;
  descripcion: string;
  ruta: string;
}): Metadata {
  return {
    title: titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: "website",
      locale: "es_CL",
      siteName: taller.nombre,
      title: `${titulo} | ${taller.nombre}`,
      description: descripcion,
      url: ruta,
      images: [imagenCompartir],
    },
    twitter: {
      card: "summary_large_image",
      title: `${titulo} | ${taller.nombre}`,
      description: descripcion,
      images: [imagenCompartir.url],
    },
  };
}

// Solo se indexa cuando el sitio se visita desde el dominio real. En la
// dirección de prueba (*.workers.dev) o en localhost, Google no indexa nada.
const dominio = new URL(sitioUrl).host;

export async function esDominioReal() {
  const host = ((await headers()).get("host") ?? "").toLowerCase();
  return host === dominio || host === `www.${dominio}`;
}
