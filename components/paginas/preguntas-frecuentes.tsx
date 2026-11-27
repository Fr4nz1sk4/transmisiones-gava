import { TituloSeccion } from "@/components/inicio/titulo-seccion";
import type { Pregunta } from "@/lib/contenido/servicios";
import { AcordeonPreguntas } from "./acordeon-preguntas";
import { JsonLd } from "./json-ld";

// Sección de preguntas frecuentes + FAQPage para Google.
export function PreguntasFrecuentes({
  titulo = "Preguntas frecuentes",
  preguntas,
}: {
  titulo?: string;
  preguntas: Pregunta[];
}) {
  if (preguntas.length === 0) return null;

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <TituloSeccion etiqueta="Preguntas frecuentes" titulo={titulo} />
      <div className="mt-8">
        <AcordeonPreguntas preguntas={preguntas} />
      </div>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: preguntas.map((p) => ({
            "@type": "Question",
            name: p.pregunta,
            acceptedAnswer: { "@type": "Answer", text: p.respuesta },
          })),
        }}
      />
    </section>
  );
}
