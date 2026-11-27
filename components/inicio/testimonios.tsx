import { QuoteIcon } from "lucide-react";
import { testimonios } from "@/lib/datos";
import { TituloSeccion } from "./titulo-seccion";

// No se muestra hasta que existan testimonios reales en lib/datos.ts.
export function Testimonios() {
  if (testimonios.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <TituloSeccion etiqueta="Testimonios" titulo="Lo que dicen nuestros clientes" />
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {testimonios.map((t) => (
          <li key={t.nombre} className="flex flex-col gap-4 rounded-xl border bg-card p-6">
            <QuoteIcon className="size-6 text-destacado" aria-hidden="true" />
            <blockquote className="text-foreground">{t.texto}</blockquote>
            <p className="mt-auto text-sm">
              <span className="font-semibold text-primary">{t.nombre}</span>
              <span className="text-muted-foreground"> · {t.auto}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
