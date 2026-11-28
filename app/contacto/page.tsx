import type { Metadata } from "next";
import { metadatosPagina } from "@/lib/seo";
import Link from "next/link";
import { ArrowRightIcon, ClipboardListIcon, ClockIcon, MailIcon, PhoneIcon } from "lucide-react";
import { Ubicacion } from "@/components/inicio/ubicacion";
import { DatosTaller } from "@/components/paginas/datos-taller";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { IconoWhatsapp } from "@/components/sitio/icono-whatsapp";
import { enlaceWhatsapp, horarioSemana, taller } from "@/lib/datos";
import { cn } from "@/lib/utils";

export const metadata: Metadata = metadatosPagina({
  titulo: "Contacto: dirección, horario y WhatsApp",
  descripcion:
    "Visítanos en Nataniel Cox 1644, Santiago centro. Escríbenos por WhatsApp, llámanos o cotiza en línea la reparación de tu transmisión automática.",
  ruta: "/contacto",
});

const claseTarjeta =
  "group flex h-full flex-col gap-3 rounded-xl p-6 transition-shadow hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none";

export default function PaginaContacto() {
  return (
    <>
      <HeroPagina
        migas={[{ nombre: "Contacto", href: "/contacto" }]}
        titulo="Contáctanos"
        bajada="Elige la forma que te acomode. Si tu auto tiene un problema urgente, WhatsApp es lo más rápido."
      />
      <DatosTaller />

      <section className="mx-auto max-w-6xl px-4 py-12">
        <ul className="grid gap-4 md:grid-cols-3">
          <li>
            <a
              href={enlaceWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(claseTarjeta, "bg-whatsapp text-whatsapp-foreground")}
            >
              <IconoWhatsapp className="size-8" />
              <span className="text-xl font-bold">WhatsApp</span>
              <span className="text-whatsapp-foreground/85">La forma más rápida de hablar con nosotros.</span>
              <span className="mt-auto flex items-center gap-1 pt-2 font-semibold">
                Escribir ahora
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          </li>
          <li>
            <a href={`tel:${taller.telefonoEnlace}`} className={cn(claseTarjeta, "bg-primary text-primary-foreground")}>
              <PhoneIcon className="size-8" aria-hidden="true" />
              <span className="text-xl font-bold">Llamar</span>
              <span className="text-gris-azulado">{taller.telefono}</span>
              <span className="mt-auto flex items-center gap-1 pt-2 font-semibold">
                Llamar al taller
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          </li>
          <li>
            <Link href="/cotizar" className={cn(claseTarjeta, "bg-destacado text-destacado-foreground")}>
              <ClipboardListIcon className="size-8" aria-hidden="true" />
              <span className="text-xl font-bold">Cotizar en línea</span>
              <span className="text-destacado-foreground/85">
                Cuéntanos qué auto tienes y qué le pasa. Te respondemos con un presupuesto.
              </span>
              <span className="mt-auto flex items-center gap-1 pt-2 font-semibold">
                Ir al formulario
                <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>
      </section>

      <div className="bg-card">
        <Ubicacion />
      </div>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-2">
        <div className="rounded-xl border bg-card p-6">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-primary">
            <ClockIcon className="size-5 text-destacado" aria-hidden="true" />
            Horario de atención
          </h2>
          <table className="w-full">
            <tbody>
              {horarioSemana.map((h) => (
                <tr key={h.codigo} className="border-b last:border-0">
                  <th scope="row" className="py-2 text-left font-medium">
                    {h.dia}
                  </th>
                  <td className={cn("py-2 text-right", !h.abre && "text-muted-foreground")}>
                    {h.abre ? `${h.abre} a ${h.cierra}` : "Cerrado"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-3 rounded-xl border bg-card p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-primary">
            <MailIcon className="size-5 text-destacado" aria-hidden="true" />
            Correo
          </h2>
          <a href={`mailto:${taller.correo}`} className="text-lg break-all hover:underline">
            {taller.correo}
          </a>
          <p className="text-muted-foreground">
            Para cotizaciones, usa el formulario: nos llega con todos los datos de tu auto y te
            respondemos más rápido.
          </p>
          {taller.redes.length > 0 && (
            <ul className="mt-2 flex gap-4">
              {taller.redes.map((red) => (
                <li key={red.url}>
                  <a href={red.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                    {red.nombre}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
