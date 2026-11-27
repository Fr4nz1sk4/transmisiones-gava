import { Cierre } from "@/components/inicio/cierre";
import { ComoFunciona } from "@/components/inicio/como-funciona";
import { Hero } from "@/components/inicio/hero";
import { PorQueGava } from "@/components/inicio/por-que-gava";
import { Servicios } from "@/components/inicio/servicios";
import { Sintomas } from "@/components/inicio/sintomas";
import { Testimonios } from "@/components/inicio/testimonios";
import { Ubicacion } from "@/components/inicio/ubicacion";

// Inicio "síntomas primero": cada sección empuja a cotizar o escribir por WhatsApp.
export default function Inicio() {
  return (
    <>
      <Hero />
      <Sintomas />
      <Servicios />
      <PorQueGava />
      <ComoFunciona />
      <Testimonios />
      <Ubicacion />
      <Cierre />
    </>
  );
}
