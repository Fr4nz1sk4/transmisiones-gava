import type { Metadata } from "next";
import Link from "next/link";
import { CircleCheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { IconoWhatsapp } from "@/components/sitio/icono-whatsapp";
import { enlaceWhatsapp } from "@/lib/datos";
import { cn } from "@/lib/utils";

// URL propia para poder medir las cotizaciones enviadas. No se indexa en Google.
export const metadata: Metadata = {
  title: "Recibimos tu solicitud",
  robots: { index: false, follow: false },
};

export default function Gracias() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 px-4 py-20 text-center">
      <CircleCheckIcon className="size-16 text-whatsapp" aria-hidden="true" />
      <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
        ¡Recibimos tu solicitud!
      </h1>
      <p className="text-lg text-muted-foreground">
        Revisaremos la información de tu auto y te responderemos a la brevedad. También te
        enviamos una copia a tu correo.
      </p>
      <p className="text-lg text-muted-foreground">
        Si es urgente, escríbenos por WhatsApp y te atendemos más rápido.
      </p>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <a
          href={enlaceWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }), "h-12 px-6 text-base")}
        >
          <IconoWhatsapp className="size-5" />
          Escribir por WhatsApp
        </a>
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
