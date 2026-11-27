"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { enlaceWhatsapp } from "@/lib/datos";
import { cn } from "@/lib/utils";
import { IconoWhatsapp } from "./icono-whatsapp";

// Cotizar y WhatsApp siempre a mano:
// - Celular: barra fija abajo, al alcance del pulgar.
// - Escritorio: botón flotante de WhatsApp (Cotizar ya está en el header).
// En /cotizar (y su página de gracias) la barra muestra solo WhatsApp:
// el botón Cotizar llevaría a la misma página.
export function AccionesContacto() {
  const enCotizar = usePathname().startsWith("/cotizar");

  return (
    <>
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 grid gap-2 border-t bg-card/95 p-2 backdrop-blur lg:hidden",
          enCotizar ? "grid-cols-1" : "grid-cols-2",
        )}
      >
        {!enCotizar && (
          <Link
            href="/cotizar"
            className={cn(buttonVariants({ variant: "cotizar" }), "h-12 text-base")}
          >
            Cotizar
          </Link>
        )}
        <a
          href={enlaceWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "whatsapp" }), "h-12 text-base")}
        >
          <IconoWhatsapp className="size-5" />
          WhatsApp
        </a>
      </div>

      <a
        href={enlaceWhatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed right-6 bottom-6 z-40 hidden size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg transition-transform hover:scale-105 focus-visible:ring-4 focus-visible:ring-whatsapp/40 focus-visible:outline-none lg:flex"
      >
        <IconoWhatsapp className="size-7" />
      </a>
    </>
  );
}
