import Link from "next/link";
import { cn } from "@/lib/utils";

// Logo provisorio en texto. PENDIENTE: reemplazar por el logo del cliente.
export function Logo({ claro = false, className }: { claro?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Transmisiones GAVA, ir al inicio"
      className={cn("flex flex-col leading-none", className)}
    >
      <span
        className={cn(
          "text-2xl font-extrabold tracking-tight",
          claro ? "text-primary-foreground" : "text-primary",
        )}
      >
        GAVA
      </span>
      <span
        className={cn(
          "text-[0.65rem] font-semibold tracking-[0.18em] uppercase",
          claro ? "text-gris-azulado" : "text-destacado",
        )}
      >
        Transmisiones
      </span>
    </Link>
  );
}
