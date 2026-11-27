import { cn } from "@/lib/utils";

// Encabezado común de las secciones del Inicio.
export function TituloSeccion({
  etiqueta,
  titulo,
  bajada,
  claro = false,
  className,
}: {
  etiqueta?: string;
  titulo: string;
  bajada?: string;
  claro?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", className)}>
      {etiqueta && (
        <p
          className={cn(
            "text-sm font-semibold tracking-wider uppercase",
            claro ? "text-gris-azulado" : "text-destacado",
          )}
        >
          {etiqueta}
        </p>
      )}
      <h2
        className={cn(
          "text-3xl font-extrabold tracking-tight sm:text-4xl",
          claro ? "text-primary-foreground" : "text-primary",
        )}
      >
        {titulo}
      </h2>
      {bajada && (
        <p className={cn("text-lg", claro ? "text-gris-azulado" : "text-muted-foreground")}>
          {bajada}
        </p>
      )}
    </div>
  );
}
