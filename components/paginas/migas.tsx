import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { sitioUrl } from "@/lib/datos";
import { JsonLd } from "./json-ld";

export type Miga = { nombre: string; href: string };

// Migas de pan (Inicio › Servicios › Frenos) + BreadcrumbList para Google.
// La última miga es la página actual y no lleva enlace.
export function Migas({ migas, claro = false }: { migas: Miga[]; claro?: boolean }) {
  const todas = [{ nombre: "Inicio", href: "/" }, ...migas];

  return (
    <>
      <nav aria-label="Migas de pan">
        <ol
          className={
            claro
              ? "flex flex-wrap items-center gap-1 text-sm text-gris-azulado"
              : "flex flex-wrap items-center gap-1 text-sm text-muted-foreground"
          }
        >
          {todas.map((miga, i) => {
            const ultima = i === todas.length - 1;
            return (
              <li key={miga.href} className="flex items-center gap-1">
                {ultima ? (
                  <span aria-current="page" className="font-medium">
                    {miga.nombre}
                  </span>
                ) : (
                  <>
                    <Link href={miga.href} className="hover:underline">
                      {miga.nombre}
                    </Link>
                    <ChevronRightIcon className="size-3.5" aria-hidden="true" />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: todas.map((miga, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: miga.nombre,
            item: `${sitioUrl}${miga.href === "/" ? "" : miga.href}`,
          })),
        }}
      />
    </>
  );
}
