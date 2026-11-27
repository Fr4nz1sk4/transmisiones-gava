import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { enlaceWhatsapp, taller } from "@/lib/datos";
import { cn } from "@/lib/utils";

// Inicio provisorio para revisar el layout. El Inicio definitivo es el próximo paso.
export default function Inicio() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 sm:py-24">
      <p className="text-sm font-semibold tracking-wider text-destacado uppercase">
        Taller en Santiago centro
      </p>
      <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
        {taller.especialidad}
      </h1>
      <p className="max-w-2xl text-lg text-muted-foreground">
        ¿Tu caja patina, golpea al cambiar o se prendió una luz en el tablero? Revisamos tu
        Ford, Chevrolet, Chrysler, Jeep, Dodge o GMC.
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
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 text-base")}
        >
          Escríbenos por WhatsApp
        </a>
      </div>
    </section>
  );
}
