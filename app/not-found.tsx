import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false },
};

// 404: sin callejón sin salida, siempre una salida a cotizar o a servicios.
export default function NoEncontrada() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-24 text-center">
      <p className="text-sm font-semibold tracking-wider text-destacado uppercase">Error 404</p>
      <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
        No encontramos esta página
      </h1>
      <p className="text-lg text-muted-foreground">
        Puede que el enlace esté mal escrito o que la página ya no exista. Si tu auto tiene un
        problema, igual te podemos ayudar.
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Link
          href="/cotizar"
          className={cn(buttonVariants({ variant: "cotizar", size: "lg" }), "h-12 px-6 text-base")}
        >
          Cotizar
        </Link>
        <Link
          href="/servicios"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 px-6 text-base")}
        >
          Ver servicios
        </Link>
      </div>
    </section>
  );
}
