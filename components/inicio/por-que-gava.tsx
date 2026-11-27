import { MapPinIcon, ScanSearchIcon, ShieldCheckIcon, WrenchIcon } from "lucide-react";
import { razones } from "@/lib/datos";
import { TituloSeccion } from "./titulo-seccion";

const iconos = {
  especialistas: WrenchIcon,
  diagnostico: ScanSearchIcon,
  garantia: ShieldCheckIcon,
  ubicacion: MapPinIcon,
} as const;

export function PorQueGava() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <TituloSeccion etiqueta="Por qué GAVA" titulo="Un taller que conoce tu caja automática" />
      <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {razones.map((razon) => {
          const Icono = iconos[razon.id];
          return (
            <li key={razon.id} className="flex flex-col gap-3">
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Icono className="size-6" aria-hidden="true" />
              </span>
              <h3 className="text-lg font-bold text-primary">{razon.titulo}</h3>
              <p className="text-muted-foreground">{razon.detalle}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
