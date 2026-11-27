import { ClockIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { taller } from "@/lib/datos";

// Franja superior: señales de que es un taller real y ubicable.
// En celular solo se muestra el teléfono para no ocupar alto.
export function FranjaContacto() {
  return (
    <div className="bg-primary text-sm text-primary-foreground">
      <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="hidden items-center gap-5 md:flex">
          <span className="flex items-center gap-1.5">
            <MapPinIcon className="size-4 text-gris-azulado" aria-hidden="true" />
            {taller.direccion}
          </span>
          <span className="flex items-center gap-1.5">
            <ClockIcon className="size-4 text-gris-azulado" aria-hidden="true" />
            {taller.horario}
          </span>
        </div>
        <a
          href={`tel:${taller.telefonoEnlace}`}
          className="flex items-center gap-1.5 font-medium hover:underline"
        >
          <PhoneIcon className="size-4 text-gris-azulado" aria-hidden="true" />
          {taller.telefono}
        </a>
      </div>
    </div>
  );
}
