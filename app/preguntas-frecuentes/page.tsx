import type { Metadata } from "next";
import { metadatosPagina } from "@/lib/seo";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { TituloSeccion } from "@/components/inicio/titulo-seccion";
import { AcordeonPreguntas } from "@/components/paginas/acordeon-preguntas";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { JsonLd } from "@/components/paginas/json-ld";
import { Cierre } from "@/components/sitio/cierre";
import { temasPreguntas } from "@/lib/contenido/preguntas";
import { servicios } from "@/lib/datos";

export const metadata: Metadata = metadatosPagina({
  titulo: "Preguntas frecuentes sobre transmisiones automáticas",
  descripcion:
    "Resolvemos las dudas más comunes sobre diagnóstico, presupuesto, garantía y reparación de cajas automáticas en nuestro taller de Santiago centro.",
  ruta: "/preguntas-frecuentes",
});

export default function PaginaPreguntas() {
  const todas = temasPreguntas.flatMap((t) => t.preguntas);

  return (
    <>
      <HeroPagina
        migas={[{ nombre: "Preguntas frecuentes", href: "/preguntas-frecuentes" }]}
        titulo="Preguntas frecuentes"
        bajada="Las dudas más comunes de nuestros clientes. Si no encuentras la tuya, escríbenos por WhatsApp."
      />

      <div className="mx-auto max-w-3xl px-4 py-12">
        <nav aria-label="Temas" className="flex flex-wrap gap-2">
          {temasPreguntas.map((tema) => (
            <a
              key={tema.id}
              href={`#${tema.id}`}
              className="rounded-full border bg-card px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
            >
              {tema.titulo}
            </a>
          ))}
        </nav>

        <div className="mt-10 flex flex-col gap-12">
          {temasPreguntas.map((tema) => (
            // scroll-mt: que el header fijo no tape el título al usar los atajos.
            <section key={tema.id} id={tema.id} className="scroll-mt-32">
              <h2 className="mb-4 text-2xl font-extrabold tracking-tight text-primary">
                {tema.titulo}
              </h2>
              <AcordeonPreguntas preguntas={tema.preguntas} />
            </section>
          ))}
        </div>
      </div>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <TituloSeccion
            etiqueta="Por servicio"
            titulo="Preguntas sobre cada servicio"
            bajada="Cada servicio tiene sus propias preguntas frecuentes."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {servicios.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicios/${s.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border bg-background p-4 font-semibold text-primary transition-shadow hover:shadow-md"
                >
                  {s.nombre}
                  <ArrowRightIcon
                    className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Cierre />

      {/* Un solo FAQPage con todas las preguntas de la página. */}
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: todas.map((p) => ({
            "@type": "Question",
            name: p.pregunta,
            acceptedAnswer: { "@type": "Answer", text: p.respuesta },
          })),
        }}
      />
    </>
  );
}
