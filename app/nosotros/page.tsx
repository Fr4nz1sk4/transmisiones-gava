import type { Metadata } from "next";
import { metadatosPagina } from "@/lib/seo";
import Image from "next/image";
import {
  CircleCheckIcon,
  ImageIcon,
  MessageCircleIcon,
  ScanSearchIcon,
  ShieldCheckIcon,
  WrenchIcon,
  CarIcon,
} from "lucide-react";
import { TituloSeccion } from "@/components/inicio/titulo-seccion";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { diferencias, fotosTaller, garantia, historia } from "@/lib/contenido/nosotros";

export const metadata: Metadata = metadatosPagina({
  titulo: "Nosotros: taller especialista en transmisiones automáticas",
  descripcion:
    "Conoce Transmisiones GAVA: taller en Santiago centro especializado en cajas automáticas de Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC. Diagnóstico y garantía.",
  ruta: "/nosotros",
});

const iconos = {
  especialistas: WrenchIcon,
  diagnostico: ScanSearchIcon,
  marcas: CarIcon,
  trato: MessageCircleIcon,
} as const;

export default function PaginaNosotros() {
  return (
    <>
      <HeroPagina
        migas={[{ nombre: "Nosotros", href: "/nosotros" }]}
        etiqueta="Nosotros"
        titulo="Conoce a Transmisiones GAVA"
        bajada="Un taller enfocado en cajas automáticas de marcas americanas, con diagnóstico antes de reparar y garantía en nuestro trabajo."
        textoCotizar="Cotizar ahora"
      />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <TituloSeccion etiqueta="Nuestra historia" titulo={historia.titulo} />
          {historia.parrafos.map((parrafo) => (
            <p key={parrafo.slice(0, 30)} className="text-lg text-muted-foreground">
              {parrafo}
            </p>
          ))}
        </div>
        {/* PENDIENTE: foto real del equipo o del taller. */}
        <div
          className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-muted text-muted-foreground"
          role="img"
          aria-label="Foto del equipo (pendiente)"
        >
          <ImageIcon className="size-10" aria-hidden="true" />
          <span className="text-sm">Foto del equipo (pendiente)</span>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <TituloSeccion etiqueta="Lo que nos diferencia" titulo="Por qué elegir GAVA" />
          <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {diferencias.map((d) => {
              const Icono = iconos[d.id];
              return (
                <li key={d.id} className="flex flex-col gap-3">
                  <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Icono className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-primary">{d.titulo}</h3>
                  <p className="text-muted-foreground">{d.detalle}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-6 rounded-2xl border-2 border-primary/15 bg-card p-6 sm:flex-row sm:p-10">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-destacado/10 text-destacado">
            <ShieldCheckIcon className="size-9" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-4">
            <TituloSeccion etiqueta="Garantía" titulo={garantia.titulo} />
            <p className="text-lg text-muted-foreground">{garantia.texto}</p>
            <ul className="flex flex-col gap-2">
              {garantia.puntos.map((punto) => (
                <li key={punto} className="flex gap-3">
                  <CircleCheckIcon className="mt-0.5 size-5 shrink-0 text-whatsapp" aria-hidden="true" />
                  {punto}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* No se muestra hasta que existan fotos reales en lib/contenido/nosotros.ts. */}
      {fotosTaller.length > 0 && (
        <section className="bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <TituloSeccion etiqueta="El taller" titulo="Así trabajamos" />
            <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {fotosTaller.map((foto) => (
                <li key={foto.src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src={foto.src}
                    alt={foto.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, 50vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Cierre />
    </>
  );
}
