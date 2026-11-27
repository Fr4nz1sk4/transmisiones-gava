"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { Pregunta } from "@/lib/contenido/servicios";

// Acordeón de preguntas. keepMounted deja las respuestas en el HTML aunque
// estén cerradas, para que Google pueda leerlas.
export function AcordeonPreguntas({ preguntas }: { preguntas: Pregunta[] }) {
  return (
    <Accordion className="rounded-xl border bg-card px-5">
      {preguntas.map((p) => (
        <AccordionItem key={p.pregunta}>
          <AccordionTrigger className="py-4 text-base font-semibold text-primary">
            {p.pregunta}
          </AccordionTrigger>
          <AccordionContent keepMounted className="pb-4 text-base text-muted-foreground">
            {p.respuesta}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
