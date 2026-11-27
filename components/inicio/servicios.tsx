import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { servicios } from "@/lib/datos";
import { cn } from "@/lib/utils";
import { TituloSeccion } from "./titulo-seccion";

// La primera tarjeta (transmisiones automáticas) va destacada en azul marino:
// es la especialidad y la ventaja competitiva del taller.
export function Servicios() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <TituloSeccion
          etiqueta="Servicios"
          titulo="Todo lo que tu auto necesita"
          bajada="Nuestra especialidad son las transmisiones automáticas, y también hacemos la mantención completa de tu auto."
        />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((servicio, i) => {
            const especialidad = i === 0;
            return (
              <li key={servicio.slug}>
                <Link
                  href={`/servicios/${servicio.slug}`}
                  className={cn(
                    "group flex h-full flex-col gap-2 rounded-xl p-5 transition-shadow hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
                    especialidad ? "bg-primary text-primary-foreground" : "border bg-background",
                  )}
                >
                  {especialidad && (
                    <span className="text-xs font-semibold tracking-wider text-gris-azulado uppercase">
                      Nuestra especialidad
                    </span>
                  )}
                  <span className={cn("text-lg font-bold", !especialidad && "text-primary")}>
                    {servicio.nombre}
                  </span>
                  <span className={especialidad ? "text-gris-azulado" : "text-muted-foreground"}>
                    {servicio.resumen}
                  </span>
                  <span
                    className={cn(
                      "mt-auto flex items-center gap-1 pt-2 font-semibold",
                      !especialidad && "text-primary",
                    )}
                  >
                    Ver servicio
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
      </div>
    </section>
  );
}
