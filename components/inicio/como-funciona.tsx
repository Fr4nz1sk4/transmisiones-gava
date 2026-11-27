import { pasos } from "@/lib/datos";
import { TituloSeccion } from "./titulo-seccion";

export function ComoFunciona() {
  return (
    <section className="bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <TituloSeccion
          etiqueta="Cómo funciona"
          titulo="Simple y sin sorpresas"
          bajada="Antes de reparar, te decimos qué tiene tu auto y cuánto cuesta."
        />
        <ol className="mt-8 grid gap-6 sm:grid-cols-3">
          {pasos.map((paso, i) => (
            <li key={paso.titulo} className="flex gap-4 sm:flex-col">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-destacado text-lg font-extrabold text-destacado-foreground">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-bold text-primary">{paso.titulo}</h3>
                <p className="text-muted-foreground">{paso.detalle}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
