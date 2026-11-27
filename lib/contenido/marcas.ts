// Contenido de las páginas de marca (/marcas/[slug]).
// BORRADOR: validar con el taller antes de publicar (modelos que más atienden,
// problemas que más ven). Enfoque: transmisión automática + taller de la marca,
// con variantes "arreglo", "reparación" y "taller" que pidió el cliente.

import type { Pregunta } from "./servicios";

export type ContenidoMarca = {
  slug: string;
  tituloSeo: string;
  descripcionSeo: string;
  h1: string;
  bajada: string;
  modelos: string[];
  problemas: { titulo: string; detalle: string }[];
  preguntas: Pregunta[];
};

// Preguntas que aplican a todas las marcas, con el nombre de cada una.
function preguntasComunes(marca: string): Pregunta[] {
  return [
    {
      pregunta: `¿Reparan cajas automáticas ${marca} de cualquier año?`,
      respuesta: `Atendemos modelos ${marca} de distintos años. Cuéntanos el modelo, el año y qué le pasa a tu auto, y te confirmamos.`,
    },
    {
      pregunta: `¿Hacen la mantención completa de mi ${marca}, o solo la caja?`,
      respuesta: `Hacemos ambas cosas. Nuestra especialidad es la transmisión automática, pero también hacemos mantención, frenos, embrague, afinamiento, escáner y cambio de aceite para tu ${marca}.`,
    },
    {
      pregunta: `¿Cuánto cuesta el arreglo de la caja de mi ${marca}?`,
      respuesta:
        "Depende de la falla y del modelo. Primero hacemos el diagnóstico y te damos un presupuesto claro antes de empezar. Puedes cotizar en línea o por WhatsApp.",
    },
  ];
}

export const contenidoMarcas: ContenidoMarca[] = [
  {
    slug: "ford",
    tituloSeo: "Reparación de transmisiones automáticas Ford en Santiago",
    descripcionSeo:
      "Arreglo de caja automática Ford en Santiago centro: Ranger, F-150, Explorer, Escape y más. Taller especialista en transmisiones. Cotiza en línea.",
    h1: "Reparación de transmisiones automáticas Ford en Santiago",
    bajada:
      "Taller especialista para tu Ford: arreglo de caja automática, diagnóstico con escáner, mantención, frenos y más, en Santiago centro.",
    modelos: ["Ranger", "F-150", "Explorer", "Escape", "Territory", "EcoSport", "Edge", "Expedition"],
    problemas: [
      {
        titulo: "Golpes o cambios bruscos",
        detalle: "Se siente un golpe al pasar de un cambio a otro, sobre todo al partir o al frenar.",
      },
      {
        titulo: "Temblor al partir",
        detalle: "El auto tiembla o vibra al salir desde detenido, algo que se ve en algunos modelos con caja de doble embrague.",
      },
      {
        titulo: "La caja patina en caliente",
        detalle: "Después de un rato manejando, el motor se acelera pero el auto no avanza bien.",
      },
    ],
    preguntas: preguntasComunes("Ford"),
  },
  {
    slug: "chevrolet",
    tituloSeo: "Reparación de transmisiones automáticas Chevrolet en Santiago",
    descripcionSeo:
      "Arreglo de caja automática Chevrolet en Santiago centro: Silverado, Tahoe, Captiva, Traverse y más. Taller especialista en transmisiones.",
    h1: "Reparación de transmisiones automáticas Chevrolet en Santiago",
    bajada:
      "Taller especialista para tu Chevrolet: arreglo de caja automática, diagnóstico con escáner, mantención, frenos y más, en Santiago centro.",
    modelos: ["Silverado", "Colorado", "Tahoe", "Suburban", "Captiva", "Traverse", "Trailblazer", "Equinox"],
    problemas: [
      {
        titulo: "Golpe al poner Drive o Reversa",
        detalle: "Un golpe fuerte al cambiar la palanca, o demora en avanzar después de ponerla.",
      },
      {
        titulo: "Vibración a velocidad constante",
        detalle: "Un temblor parecido a pasar por un camino irregular, aunque el camino esté liso.",
      },
      {
        titulo: "Cambios duros o tardíos",
        detalle: "La caja tarda en pasar al siguiente cambio o lo hace con un tirón.",
      },
    ],
    preguntas: preguntasComunes("Chevrolet"),
  },
  {
    slug: "chrysler",
    tituloSeo: "Reparación de transmisiones automáticas Chrysler en Santiago",
    descripcionSeo:
      "Arreglo de caja automática Chrysler en Santiago centro: 300C, Pacifica, Town & Country y más. Taller especialista en transmisiones.",
    h1: "Reparación de transmisiones automáticas Chrysler en Santiago",
    bajada:
      "Taller especialista para tu Chrysler: arreglo de caja automática, diagnóstico con escáner, mantención, frenos y más, en Santiago centro.",
    modelos: ["300C", "Pacifica", "Town & Country", "Grand Voyager", "PT Cruiser"],
    problemas: [
      {
        titulo: "Se queda en un solo cambio",
        detalle: "La caja entra en 'modo de emergencia' y el auto no pasa de cierta velocidad.",
      },
      {
        titulo: "Cambios bruscos",
        detalle: "Tirones al pasar de un cambio a otro, sobre todo en marchas bajas.",
      },
      {
        titulo: "Luz de falla encendida",
        detalle: "El tablero muestra un aviso y la caja empieza a comportarse raro.",
      },
    ],
    preguntas: preguntasComunes("Chrysler"),
  },
  {
    slug: "jeep",
    tituloSeo: "Reparación de transmisiones automáticas Jeep en Santiago",
    descripcionSeo:
      "Arreglo de caja automática Jeep en Santiago centro: Grand Cherokee, Cherokee, Compass, Wrangler y más. Taller especialista en transmisiones.",
    h1: "Reparación de transmisiones automáticas Jeep en Santiago",
    bajada:
      "Taller especialista para tu Jeep: arreglo de caja automática, diagnóstico con escáner, mantención, frenos y más, en Santiago centro.",
    modelos: ["Grand Cherokee", "Cherokee", "Compass", "Wrangler", "Renegade", "Commander"],
    problemas: [
      {
        titulo: "Cambios bruscos o indecisos",
        detalle: "La caja cambia a destiempo, sube y baja de marcha o da tirones.",
      },
      {
        titulo: "Modo de emergencia",
        detalle: "Se prende una luz y la caja se queda en un cambio para protegerse.",
      },
      {
        titulo: "Demora al poner Reversa",
        detalle: "Pasan unos segundos entre poner la palanca y que el auto se mueva.",
      },
    ],
    preguntas: preguntasComunes("Jeep"),
  },
  {
    slug: "dodge",
    tituloSeo: "Reparación de transmisiones automáticas Dodge en Santiago",
    descripcionSeo:
      "Arreglo de caja automática Dodge en Santiago centro: Durango, Journey, Charger, Ram y más. Taller especialista en transmisiones.",
    h1: "Reparación de transmisiones automáticas Dodge en Santiago",
    bajada:
      "Taller especialista para tu Dodge: arreglo de caja automática, diagnóstico con escáner, mantención, frenos y más, en Santiago centro.",
    modelos: ["Durango", "Journey", "Charger", "Challenger", "Ram", "Caliber"],
    problemas: [
      {
        titulo: "La caja patina",
        detalle: "El motor sube de revoluciones pero el auto no acelera como debería.",
      },
      {
        titulo: "Se queda en un solo cambio",
        detalle: "La caja entra en 'modo de emergencia' y no pasa de cierta velocidad.",
      },
      {
        titulo: "Golpes al reducir",
        detalle: "Un golpe al frenar o al bajar de cambio, por ejemplo al llegar a un semáforo.",
      },
    ],
    preguntas: preguntasComunes("Dodge"),
  },
  {
    slug: "gmc",
    tituloSeo: "Reparación de transmisiones automáticas GMC en Santiago",
    descripcionSeo:
      "Arreglo de caja automática GMC en Santiago centro: Sierra, Yukon, Acadia, Terrain y más. Taller especialista en transmisiones.",
    h1: "Reparación de transmisiones automáticas GMC en Santiago",
    bajada:
      "Taller especialista para tu GMC: arreglo de caja automática, diagnóstico con escáner, mantención, frenos y más, en Santiago centro.",
    modelos: ["Sierra", "Yukon", "Acadia", "Terrain", "Canyon"],
    problemas: [
      {
        titulo: "Vibración a velocidad constante",
        detalle: "Un temblor al ir a velocidad pareja, como si el camino estuviera irregular.",
      },
      {
        titulo: "Cambios duros",
        detalle: "Tirones al pasar de un cambio a otro, sobre todo en marchas bajas.",
      },
      {
        titulo: "Golpe al poner Drive o Reversa",
        detalle: "Un golpe al mover la palanca o demora en que el vehículo avance.",
      },
    ],
    preguntas: preguntasComunes("GMC"),
  },
];

export function obtenerContenidoMarca(slug: string) {
  return contenidoMarcas.find((c) => c.slug === slug);
}
