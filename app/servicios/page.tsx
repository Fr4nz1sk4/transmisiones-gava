import type { Metadata } from "next";
import { Servicios } from "@/components/inicio/servicios";
import { HeroPagina } from "@/components/paginas/hero-pagina";
import { Cierre } from "@/components/sitio/cierre";

export const metadata: Metadata = {
  title: "Servicios: transmisiones automáticas y mantención en Santiago",
  description:
    "Reparación de transmisiones automáticas, mantención, frenos, embrague, escáner, afinamiento y cambio de aceite para autos americanos en Santiago centro.",
  alternates: { canonical: "/servicios" },
};

export default function PaginaServicios() {
  return (
    <>
      <HeroPagina
        migas={[{ nombre: "Servicios", href: "/servicios" }]}
        titulo="Servicios para tu auto americano en Santiago"
        bajada="Somos especialistas en transmisiones automáticas, y además hacemos la mantención completa de tu Ford, Chevrolet, Chrysler, Jeep, Dodge o GMC."
      />
      <Servicios />
      <Cierre />
    </>
  );
}
