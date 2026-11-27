import Link from "next/link";
import { ActivityIcon, ArrowRightIcon, CogIcon, GaugeIcon, TriangleAlertIcon } from "lucide-react";
import { sintomas } from "@/lib/datos";
import { TituloSeccion } from "./titulo-seccion";

const iconos: Record<string, typeof CogIcon> = {
  patina: GaugeIcon,
  golpea: ActivityIcon,
  "luz-falla": TriangleAlertIcon,
  "no-cambia": CogIcon,
};

export function Sintomas() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <TituloSeccion
        etiqueta="Síntomas comunes"
        titulo="¿Tu auto tiene alguno de estos síntomas?"
        bajada="Cuéntanos qué notas y te ayudamos a saber qué tiene. No necesitas saber de mecánica."
      />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {sintomas.map((sintoma) => {
          const Icono = iconos[sintoma.id] ?? CogIcon;
          return (
            <li key={sintoma.id}>
              <Link
                href={`/cotizar?servicio=${sintoma.servicio}`}
                className="group flex h-full flex-col gap-3 rounded-xl border bg-card p-5 transition-shadow hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
              >
                <span className="flex size-11 items-center justify-center rounded-lg bg-destacado/10 text-destacado">
                  <Icono className="size-6" aria-hidden="true" />
                </span>
                <span className="text-lg font-bold text-primary">{sintoma.titulo}</span>
                <span className="text-muted-foreground">{sintoma.detalle}</span>
                <span className="mt-auto flex items-center gap-1 pt-2 font-semibold text-destacado">
                  Cotizar
                  <ArrowRightIcon
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
