import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRightIcon, CircleCheckIcon } from "lucide-react";
import { TituloSeccion } from "@/components/inicio/titulo-seccion";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { PreguntasFrecuentes } from "@/components/paginas/preguntas-frecuentes";
import { Cierre } from "@/components/sitio/cierre";
import { obtenerContenidoServicio } from "@/lib/contenido/servicios";
import { marcas, servicios } from "@/lib/datos";
import { metadatosPagina } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const contenido = obtenerContenidoServicio(slug);
  if (!contenido) return {};
  return metadatosPagina({
    titulo: contenido.tituloSeo,
    descripcion: contenido.descripcionSeo,
    ruta: `/servicios/${slug}`,
  });
}

export default async function PaginaServicio({ params }: Props) {
  const { slug } = await params;
  const servicio = servicios.find((s) => s.slug === slug);
  const contenido = obtenerContenidoServicio(slug);
  if (!servicio || !contenido) notFound();

  const otros = servicios.filter((s) => s.slug !== slug);

  return (
    <>
      <HeroPagina
        migas={[
          { nombre: "Servicios", href: "/servicios" },
          { nombre: servicio.nombre, href: `/servicios/${slug}` },
        ]}
        etiqueta={servicio.nombre}
        titulo={contenido.h1}
        bajada={contenido.bajada}
        textoCotizar="Cotizar este servicio"
        hrefCotizar={`/cotizar?servicio=${slug}`}
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 lg:grid-cols-2">
        <div>
          <TituloSeccion etiqueta="Síntomas" titulo="¿Cuándo lo necesitas?" />
          <ul className="mt-6 flex flex-col gap-3">
            {contenido.sintomas.map((sintoma) => (
              <li key={sintoma} className="flex gap-3 text-lg">
                <CircleCheckIcon className="mt-1 size-5 shrink-0 text-destacado" aria-hidden="true" />
                {sintoma}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <TituloSeccion etiqueta="Nuestro trabajo" titulo="Qué hacemos" />
          <ol className="mt-6 flex flex-col gap-4">
            {contenido.queHacemos.map((paso, i) => (
              <li key={paso.titulo} className="flex gap-4 rounded-xl border bg-card p-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-bold text-primary">{paso.titulo}</h3>
                  <p className="text-muted-foreground">{paso.detalle}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <TituloSeccion
            etiqueta="Marcas"
            titulo={`${servicio.nombre} para marcas americanas`}
            bajada="Atendemos estas marcas en nuestro taller de Santiago centro."
          />
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {marcas.map((marca) => (
              <li key={marca.slug}>
                <Link
                  href={`/marcas/${marca.slug}`}
                  className="flex h-14 items-center justify-center rounded-xl border bg-background text-lg font-bold text-primary transition-shadow hover:shadow-md"
                >
                  {marca.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PreguntasFrecuentes
        titulo={`Preguntas sobre ${servicio.nombre.toLowerCase()}`}
        preguntas={contenido.preguntas}
      />

      <section className="bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <TituloSeccion etiqueta="Otros servicios" titulo="También te podemos ayudar con" />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otros.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/servicios/${s.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border bg-background p-4 font-semibold text-primary transition-shadow hover:shadow-md"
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
        </div>
      </section>

      <Cierre />
    </>
  );
}
