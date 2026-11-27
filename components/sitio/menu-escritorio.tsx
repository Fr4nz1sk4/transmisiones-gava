"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { enlacesMenu, marcas, servicios } from "@/lib/datos";

// Menú de escritorio. Servicios y Marcas se despliegan con sus páginas,
// así cada página queda enlazada desde todo el sitio (bueno para Google).
export function MenuEscritorio() {
  return (
    <NavigationMenu className="hidden lg:flex">
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Servicios</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[34rem] grid-cols-2 gap-1 p-2">
              {servicios.map((servicio) => (
                <li key={servicio.slug}>
                  <NavigationMenuLink
                    render={<Link href={`/servicios/${servicio.slug}`} />}
                    className="flex-col items-start gap-0.5"
                  >
                    <span className="font-medium text-primary">{servicio.nombre}</span>
                    <span className="line-clamp-2 text-xs text-muted-foreground">
                      {servicio.resumen}
                    </span>
                  </NavigationMenuLink>
                </li>
              ))}
              <li className="col-span-2">
                <NavigationMenuLink
                  render={<Link href="/servicios" />}
                  className="justify-center font-medium text-primary"
                >
                  Ver todos los servicios
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Marcas</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-72 grid-cols-2 gap-1 p-2">
              {marcas.map((marca) => (
                <li key={marca.slug}>
                  <NavigationMenuLink
                    render={<Link href={`/marcas/${marca.slug}`} />}
                    className="font-medium text-primary"
                  >
                    {marca.nombre}
                  </NavigationMenuLink>
                </li>
              ))}
              <li className="col-span-2">
                <NavigationMenuLink
                  render={<Link href="/marcas" />}
                  className="justify-center font-medium text-primary"
                >
                  Ver todas las marcas
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {enlacesMenu.map((enlace) => (
          <NavigationMenuItem key={enlace.href}>
            <NavigationMenuLink
              render={<Link href={enlace.href} />}
              className={navigationMenuTriggerStyle()}
            >
              {enlace.texto}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
