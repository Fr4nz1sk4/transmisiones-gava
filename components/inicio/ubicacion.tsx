import { ClockIcon, MapPinIcon, NavigationIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { enlaceComoLlegar, mapaEmbed, taller } from "@/lib/datos";
import { cn } from "@/lib/utils";
import { TituloSeccion } from "./titulo-seccion";

export function Ubicacion() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <TituloSeccion etiqueta="Ubicación" titulo="Visítanos en Santiago centro" />
          <ul className="flex flex-col gap-3 text-lg">
            <li className="flex gap-3">
              <MapPinIcon className="mt-1 size-5 shrink-0 text-destacado" aria-hidden="true" />
              {taller.direccion}
            </li>
            <li className="flex gap-3">
              <ClockIcon className="mt-1 size-5 shrink-0 text-destacado" aria-hidden="true" />
              {taller.horario}
            </li>
            <li>
              <a href={`tel:${taller.telefonoEnlace}`} className="flex gap-3 hover:underline">
                <PhoneIcon className="mt-1 size-5 shrink-0 text-destacado" aria-hidden="true" />
                {taller.telefono}
              </a>
            </li>
          </ul>
          <a
            href={enlaceComoLlegar}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "h-12 w-full px-6 text-base sm:w-fit",
            )}
          >
            <NavigationIcon className="size-5" aria-hidden="true" />
            Cómo llegar
          </a>
        </div>
        {/* loading="lazy": el mapa solo carga cuando el usuario llega a esta sección. */}
        <iframe
          src={mapaEmbed}
          title={`Mapa: ${taller.nombre}, ${taller.direccion}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full rounded-xl border bg-muted"
        />
      </div>
    </section>
  );
}
