import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { IconoWhatsapp } from "@/components/sitio/icono-whatsapp";
import { enlaceWhatsapp } from "@/lib/datos";
import { cn } from "@/lib/utils";

export function Cierre() {
  return (
    <section className="bg-primary">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl font-extrabold tracking-tight text-primary-foreground">
            ¿Problemas con tu caja automática?
          </h2>
          <p className="text-lg text-gris-azulado">
            Cotiza sin compromiso y te respondemos a la brevedad.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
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
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
