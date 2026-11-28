import type { MetadataRoute } from "next";
import { marcas, servicios, sitioUrl } from "@/lib/datos";

// /sitemap.xml: todas las páginas públicas que queremos en Google.
// No incluye /cotizar/gracias (noindex) ni la 404.
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (ruta: string) => `${sitioUrl}${ruta === "/" ? "" : ruta}`;

  const principales: { ruta: string; prioridad: number }[] = [
    { ruta: "/", prioridad: 1 },
    { ruta: "/servicios", prioridad: 0.8 },
    { ruta: "/marcas", prioridad: 0.8 },
    { ruta: "/cotizar", prioridad: 0.8 },
    { ruta: "/contacto", prioridad: 0.7 },
    { ruta: "/nosotros", prioridad: 0.6 },
    { ruta: "/preguntas-frecuentes", prioridad: 0.6 },
  ];

  return [
    ...principales.map((p) => ({ url: url(p.ruta), priority: p.prioridad })),
    // Servicio y marca: responden búsquedas concretas, por eso prioridad alta.
    ...servicios.map((s) => ({ url: url(`/servicios/${s.slug}`), priority: 0.9 })),
    ...marcas.map((m) => ({ url: url(`/marcas/${m.slug}`), priority: 0.9 })),
  ];
}
