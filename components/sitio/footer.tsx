import Link from "next/link";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { marcas, servicios, taller } from "@/lib/datos";
import { Logo } from "./logo";

export function Footer() {
  return (
    // pb extra en celular para que la barra fija de acciones no tape el footer.
    <footer className="bg-primary pb-20 text-sm text-primary-foreground lg:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <Logo claro />
          <p className="text-gris-azulado">
            {taller.especialidad} en Santiago: Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC.
          </p>
        </div>

        <nav aria-label="Servicios">
          <h2 className="mb-3 font-semibold">Servicios</h2>
          <ul className="flex flex-col gap-2">
            {servicios.map((servicio) => (
              <li key={servicio.slug}>
                <Link
                  href={`/servicios/${servicio.slug}`}
                  className="text-gris-azulado hover:text-primary-foreground"
                >
                  {servicio.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Marcas">
          <h2 className="mb-3 font-semibold">Marcas</h2>
          <ul className="flex flex-col gap-2">
            {marcas.map((marca) => (
              <li key={marca.slug}>
                <Link
                  href={`/marcas/${marca.slug}`}
                  className="text-gris-azulado hover:text-primary-foreground"
                >
                  Transmisiones {marca.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 font-semibold">Contacto</h2>
          <address className="flex flex-col gap-2 not-italic text-gris-azulado">
            <span className="flex gap-2">
              <MapPinIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {taller.direccion}
            </span>
            <span className="flex gap-2">
              <ClockIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {taller.horario}
            </span>
            <a
              href={`tel:${taller.telefonoEnlace}`}
              className="flex gap-2 hover:text-primary-foreground"
            >
              <PhoneIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {taller.telefono}
            </a>
            <a
              href={`mailto:${taller.correo}`}
              className="flex gap-2 break-all hover:text-primary-foreground"
            >
              <MailIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {taller.correo}
            </a>
          </address>
          {taller.redes.length > 0 && (
            <ul className="mt-3 flex gap-3">
              {taller.redes.map((red) => (
                <li key={red.url}>
                  <a href={red.url} className="text-gris-azulado hover:text-primary-foreground">
                    {red.nombre}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-gris-azulado">
          © {new Date().getFullYear()} {taller.razonSocial}
        </p>
      </div>
    </footer>
  );
}
