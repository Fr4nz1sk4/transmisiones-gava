import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, TriangleAlertIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { TituloSeccion } from "@/components/inicio/titulo-seccion";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { PreguntasFrecuentes } from "@/components/paginas/preguntas-frecuentes";
import { Cierre } from "@/components/sitio/cierre";
import { obtenerContenidoMarca } from "@/lib/contenido/marcas";
import { marcas, servicios } from "@/lib/datos";
import { metadatosPagina } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const contenido = obtenerContenidoMarca(slug);
  if (!contenido) return {};
  return metadatosPagina({
    titulo: contenido.tituloSeo,
    descripcion: contenido.descripcionSeo,
    ruta: `/marcas/${slug}`,
  });
}

export default async function PaginaMarca({ params }: Props) {
  const { slug } = await params;
  const marca = marcas.find((m) => m.slug === slug);
  const contenido = obtenerContenidoMarca(slug);
  if (!marca || !contenido) notFound();

  const hrefCotizar = `/cotizar?marca=${slug}`;

  return (
    <>
      <HeroPagina
        migas={[
          { nombre: "Marcas", href: "/marcas" },
          { nombre: marca.nombre, href: `/marcas/${slug}` },
        ]}
        etiqueta={`Taller ${marca.nombre} en Santiago`}
        titulo={contenido.h1}
        bajada={contenido.bajada}
        textoCotizar={`Cotizar mi ${marca.nombre}`}
        hrefCotizar={hrefCotizar}
      />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <TituloSeccion
          etiqueta="Modelos"
          titulo={`Modelos ${marca.nombre} que atendemos`}
          bajada={`Estos son algunos de los ${marca.nombre} que más vemos en el taller. Si el tuyo no está en la lista, escríbenos igual.`}
        />
        <ul className="mt-6 flex flex-wrap gap-2">
          {contenido.modelos.map((modelo) => (
            <li
              key={modelo}
              className="rounded-full border bg-card px-4 py-2 font-semibold text-primary"
            >
              {marca.nombre} {modelo}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <TituloSeccion
            etiqueta="Síntomas comunes"
            titulo={`Problemas comunes en cajas automáticas ${marca.nombre}`}
            bajada="Si tu auto tiene alguno de estos síntomas, conviene revisarlo antes de que la falla crezca."
          />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {contenido.problemas.map((problema) => (
              <li key={problema.titulo} className="flex flex-col gap-3 rounded-xl border bg-background p-5">
                <span className="flex size-11 items-center justify-center rounded-lg bg-destacado/10 text-destacado">
                  <TriangleAlertIcon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold text-primary">{problema.titulo}</h3>
                <p className="text-muted-foreground">{problema.detalle}</p>
              </li>
            ))}
          </ul>
          <Link
            href={hrefCotizar}
            className={cn(buttonVariants({ variant: "cotizar", size: "lg" }), "mt-8 h-12 px-6 text-base")}
          >
            Cotizar la revisión de mi {marca.nombre}
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <TituloSeccion
          etiqueta="Servicios"
          titulo={`Servicios para tu ${marca.nombre}`}
          bajada={`Además de la caja automática, hacemos la mantención completa de tu ${marca.nombre}.`}
        />
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/servicios/${s.slug}`}
                className={cn(
                  "group flex items-center justify-between gap-3 rounded-xl p-4 font-semibold transition-shadow hover:shadow-md",
                  i === 0 ? "bg-primary text-primary-foreground" : "border bg-card text-primary",
                )}
              >
                {s.nombre}
                <ArrowRightIcon
                  className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PreguntasFrecuentes
        titulo={`Preguntas sobre tu ${marca.nombre}`}
        preguntas={contenido.preguntas}
      />

      <Cierre />
    </>
  );
}
