import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { IconoWhatsapp } from "@/components/sitio/icono-whatsapp";
import { enlaceWhatsapp } from "@/lib/datos";
import { cn } from "@/lib/utils";
import { Migas, type Miga } from "./migas";

// Encabezado de las páginas internas (servicios, marcas, índices).
// Sin `textoCotizar` no muestra botones (por ejemplo en los índices).
export function HeroPagina({
  migas,
  etiqueta,
  titulo,
  bajada,
  textoCotizar,
  hrefCotizar = "/cotizar",
}: {
  migas: Miga[];
  etiqueta?: string;
  titulo: string;
  bajada: string;
  textoCotizar?: string;
  hrefCotizar?: string;
}) {
  return (
    <section className="bg-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-10 sm:py-14">
        <Migas migas={migas} claro />
        {etiqueta && (
          <p className="text-sm font-semibold tracking-wider text-gris-azulado uppercase">
            {etiqueta}
          </p>
        )}
        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-primary-foreground sm:text-5xl">
          {titulo}
        </h1>
        <p className="max-w-3xl text-lg text-gris-azulado">{bajada}</p>
        {textoCotizar && (
          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <Link
              href={hrefCotizar}
              className={cn(buttonVariants({ variant: "cotizar", size: "lg" }), "h-12 px-6 text-base")}
            >
              {textoCotizar}
            </Link>
            <a
              href={enlaceWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }), "h-12 px-6 text-base")}
            >
              <IconoWhatsapp className="size-5" />
              Escríbenos por WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
