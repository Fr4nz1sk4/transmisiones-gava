"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { enlacesMenu, marcas, servicios, taller } from "@/lib/datos";
import { cn } from "@/lib/utils";

// Menú hamburguesa para celular. Se cierra al elegir un enlace.
export function MenuCelular() {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <Sheet open={abierto} onOpenChange={setAbierto}>
      <SheetTrigger
        render={<Button variant="ghost" size="icon-lg" className="lg:hidden" />}
        aria-label="Abrir menú"
      >
        <MenuIcon className="size-6 text-primary" />
      </SheetTrigger>
      <SheetContent side="right" className="w-[85%] overflow-y-auto p-0">
        <div className="flex flex-col gap-5 p-5 pt-6">
          <SheetTitle className="text-lg font-bold text-primary">Menú</SheetTitle>

          <nav aria-label="Menú principal" className="flex flex-col gap-5">
            <div>
              <Link
                href="/servicios"
                onClick={cerrar}
                className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
              >
                Servicios
              </Link>
              <ul className="mt-2 flex flex-col">
                {servicios.map((servicio) => (
                  <li key={servicio.slug}>
                    <Link
                      href={`/servicios/${servicio.slug}`}
                      onClick={cerrar}
                      className="block py-2 font-medium text-primary"
                    >
                      {servicio.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            <div>
              <Link
                href="/marcas"
                onClick={cerrar}
                className="text-xs font-semibold tracking-wider text-muted-foreground uppercase"
              >
                Marcas
              </Link>
              <ul className="mt-2 grid grid-cols-2">
                {marcas.map((marca) => (
                  <li key={marca.slug}>
                    <Link
                      href={`/marcas/${marca.slug}`}
                      onClick={cerrar}
                      className="block py-2 font-medium text-primary"
                    >
                      {marca.nombre}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            <ul className="flex flex-col">
              {enlacesMenu.map((enlace) => (
                <li key={enlace.href}>
                  <Link
                    href={enlace.href}
                    onClick={cerrar}
                    className="block py-2 font-medium text-primary"
                  >
                    {enlace.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Link
            href="/cotizar"
            onClick={cerrar}
            className={cn(buttonVariants({ variant: "cotizar", size: "lg" }), "h-11 w-full text-base")}
          >
            Cotizar
          </Link>
          <p className="text-center text-sm text-muted-foreground">
            {taller.direccion} · {taller.horario}
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
