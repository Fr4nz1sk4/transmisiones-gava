import Link from "next/link";
import { ImageIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { IconoWhatsapp } from "@/components/sitio/icono-whatsapp";
import { enlaceWhatsapp, marcas } from "@/lib/datos";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="bg-card">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:py-16 lg:grid-cols-2 lg:py-20">
        <div className="flex flex-col gap-6">
          <p className="text-sm font-semibold tracking-wider text-destacado uppercase">
            Taller en Santiago centro
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
            Especialistas en transmisiones automáticas en Santiago
          </h1>
          <p className="text-lg text-muted-foreground">
            ¿Tu caja patina, golpea al cambiar o se prendió una luz en el tablero? Reparamos
            transmisiones de Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/cotizar"
              className={cn(buttonVariants({ variant: "cotizar", size: "lg" }), "h-12 px-6 text-base")}
            >
              Cotizar ahora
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
        </div>

        {/* PENDIENTE: reemplazar por una foto real del taller (optimizada). */}
        <div
          className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-muted text-muted-foreground"
          role="img"
          aria-label="Foto del taller (pendiente)"
        >
          <ImageIcon className="size-10" aria-hidden="true" />
          <span className="text-sm">Foto del taller (pendiente)</span>
        </div>
      </div>

      <div className="border-t">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-5 sm:justify-between">
          {marcas.map((marca) => (
            <li key={marca.slug}>
              <Link
                href={`/marcas/${marca.slug}`}
                className="text-lg font-bold tracking-tight text-primary/70 transition-colors hover:text-primary"
              >
                {marca.nombre}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
