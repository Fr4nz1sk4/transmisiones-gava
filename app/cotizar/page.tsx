import type { Metadata } from "next";
import { metadatosPagina } from "@/lib/seo";
import { ClockIcon, MapPinIcon, PhoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FormularioCotizacion } from "@/components/cotizar/formulario-cotizacion";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { IconoWhatsapp } from "@/components/sitio/icono-whatsapp";
import { configTurnstile } from "@/lib/cotizacion/config";
import { opcionesMarca, opcionesServicio } from "@/lib/cotizacion/esquema";
import { enlaceWhatsapp, taller } from "@/lib/datos";
import { cn } from "@/lib/utils";

export const metadata: Metadata = metadatosPagina({
  titulo: "Cotiza la reparación de tu auto",
  descripcion:
    "Cotiza en línea la reparación de tu transmisión automática o la mantención de tu Ford, Chevrolet, Chrysler, Jeep, Dodge o GMC en Santiago centro.",
  ruta: "/cotizar",
});

type Props = { searchParams: Promise<{ servicio?: string; marca?: string }> };

// Solo acepta valores que existen en las listas (evita datos inventados en la URL).
const elegir = (valor: string | undefined, opciones: { valor: string }[]) =>
  valor && opciones.some((o) => o.valor === valor) ? valor : "";

export default async function PaginaCotizar({ searchParams }: Props) {
  const { servicio, marca } = await searchParams;
  const { siteKey } = configTurnstile();

  return (
    <>
      <HeroPagina
        migas={[{ nombre: "Cotizar", href: "/cotizar" }]}
        titulo="Cotiza la reparación de tu auto"
        bajada="Cuéntanos qué auto tienes y qué le pasa. Te respondemos con un presupuesto o te invitamos a un diagnóstico, sin compromiso."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1fr_20rem]">
        <div className="rounded-xl border bg-card p-5 sm:p-8">
          <FormularioCotizacion
            siteKey={siteKey}
            servicioInicial={elegir(servicio, opcionesServicio)}
            marcaInicial={elegir(marca, opcionesMarca)}
          />
        </div>

        <aside className="flex flex-col gap-4 lg:sticky lg:top-32 lg:self-start">
          <div className="flex flex-col gap-3 rounded-xl bg-primary p-6 text-primary-foreground">
            <h2 className="text-lg font-bold">¿Es urgente?</h2>
            <p className="text-gris-azulado">Escríbenos por WhatsApp y te respondemos más rápido.</p>
            <a
              href={enlaceWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }), "h-12 text-base")}
            >
              <IconoWhatsapp className="size-5" />
              Escribir por WhatsApp
            </a>
          </div>
          <ul className="flex flex-col gap-3 rounded-xl border bg-card p-6">
            <li className="flex gap-3">
              <MapPinIcon className="mt-0.5 size-5 shrink-0 text-destacado" aria-hidden="true" />
              {taller.direccion}
            </li>
            <li className="flex gap-3">
              <ClockIcon className="mt-0.5 size-5 shrink-0 text-destacado" aria-hidden="true" />
              {taller.horario}
            </li>
            <li>
              <a href={`tel:${taller.telefonoEnlace}`} className="flex gap-3 hover:underline">
                <PhoneIcon className="mt-0.5 size-5 shrink-0 text-destacado" aria-hidden="true" />
                {taller.telefono}
              </a>
            </li>
          </ul>
        </aside>
      </section>
    </>
  );
}
