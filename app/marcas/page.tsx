import type { Metadata } from "next";
import { metadatosPagina } from "@/lib/seo";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { contenidoMarcas } from "@/lib/contenido/marcas";
import { marcas } from "@/lib/datos";

export const metadata: Metadata = metadatosPagina({
  titulo: "Marcas: transmisiones automáticas Ford, Chevrolet, Jeep y más",
  descripcion:
    "Taller especialista en transmisiones automáticas de Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC en Santiago centro.",
  ruta: "/marcas",
});

export default function PaginaMarcas() {
  return (
    <>
      <HeroPagina
        migas={[{ nombre: "Marcas", href: "/marcas" }]}
        titulo="Transmisiones automáticas de marcas americanas"
        bajada="Conocemos las cajas automáticas de estas marcas. Elige la tuya para ver los modelos que atendemos y los problemas más comunes."
      />
      <section className="mx-auto max-w-6xl px-4 py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {marcas.map((marca) => {
            const modelos = contenidoMarcas.find((c) => c.slug === marca.slug)?.modelos ?? [];
            return (
              <li key={marca.slug}>
                <Link
                  href={`/marcas/${marca.slug}`}
                  className="group flex h-full flex-col gap-2 rounded-xl border bg-card p-6 transition-shadow hover:shadow-md"
                >
                  <span className="text-2xl font-extrabold text-primary">{marca.nombre}</span>
                  <span className="text-muted-foreground">{modelos.slice(0, 4).join(", ")} y más.</span>
                  <span className="mt-auto flex items-center gap-1 pt-2 font-semibold text-destacado">
                    Transmisiones {marca.nombre}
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
      </section>
      <Cierre />
    </>
  );
}
