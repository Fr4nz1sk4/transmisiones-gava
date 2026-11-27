import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FranjaContacto } from "./franja-contacto";
import { Logo } from "./logo";
import { MenuCelular } from "./menu-celular";
import { MenuEscritorio } from "./menu-escritorio";

export function Header() {
  return (
    <header className="sticky top-0 z-40 shadow-sm">
      <FranjaContacto />
      <div className="border-b bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
          <Logo />
          <MenuEscritorio />
          <div className="flex items-center gap-1">
            <Link
              href="/cotizar"
              className={cn(buttonVariants({ variant: "cotizar", size: "lg" }), "h-10 px-4")}
            >
              Cotizar
            </Link>
            <MenuCelular />
          </div>
        </div>
      </div>
    </header>
  );
}
