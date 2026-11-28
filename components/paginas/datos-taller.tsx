import { horarioSemana, marcas, servicios, sitioUrl, taller } from "@/lib/datos";
import { JsonLd } from "./json-ld";

// Datos del taller como negocio local (schema.org AutoRepair) para Google.
// Se usa en el Inicio y en Contacto. PENDIENTE: teléfono, correo y horario
// reales (vienen de lib/datos.ts) y el logo cuando llegue.
export function DatosTaller() {
  const abiertos = horarioSemana.filter((h) => h.abre && h.cierra);

  return (
    <JsonLd
      datos={{
        "@context": "https://schema.org",
        "@type": "AutoRepair",
        "@id": `${sitioUrl}/#taller`,
        name: taller.razonSocial,
        alternateName: taller.nombre,
        description: `${taller.especialidad} en Santiago: ${marcas.map((m) => m.nombre).join(", ")}.`,
        url: sitioUrl,
        image: `${sitioUrl}/og.png`,
        telephone: taller.telefono,
        email: taller.correo,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Nataniel Cox 1644",
          addressLocality: "Santiago",
          addressRegion: "Región Metropolitana",
          addressCountry: "CL",
        },
        areaServed: { "@type": "City", name: "Santiago" },
        brand: marcas.map((m) => ({ "@type": "Brand", name: m.nombre })),
        openingHoursSpecification: abiertos.map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${h.codigo}`,
          opens: h.abre,
          closes: h.cierra,
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios",
          itemListElement: servicios.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.nombre,
              description: s.resumen,
              url: `${sitioUrl}/servicios/${s.slug}`,
            },
          })),
        },
        ...(taller.redes.length > 0 && { sameAs: taller.redes.map((r) => r.url) }),
      }}
    />
  );
}
