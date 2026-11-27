// Preguntas generales de /preguntas-frecuentes, agrupadas por tema.
// Las preguntas específicas de cada servicio y marca viven en sus páginas.
// BORRADOR: validar con el taller. Las marcadas PENDIENTE dependen de datos
// del negocio que aún no tenemos; su respuesta es neutra a propósito.

import type { Pregunta } from "./servicios";

export type TemaPreguntas = { id: string; titulo: string; preguntas: Pregunta[] };

export const temasPreguntas: TemaPreguntas[] = [
  {
    id: "diagnostico",
    titulo: "Diagnóstico y presupuesto",
    preguntas: [
      {
        // PENDIENTE: ¿cobran el diagnóstico? ¿se descuenta si se hace la reparación?
        pregunta: "¿Cobran por el diagnóstico?",
        respuesta:
          "Te informamos el valor del diagnóstico al momento de cotizar, antes de recibir tu auto. Así sabes desde el principio cuánto cuesta revisarlo.",
      },
      {
        // PENDIENTE: plazo real para entregar el presupuesto.
        pregunta: "¿Cuánto se demoran en darme el presupuesto?",
        respuesta:
          "Depende de la falla. Algunas se ven con el escáner en el momento y otras requieren una revisión más detallada. Siempre te avisamos cuándo vas a tener el presupuesto.",
      },
      {
        pregunta: "¿Reparan algo sin mi autorización?",
        respuesta:
          "No. Primero te explicamos la falla y el valor, y solo reparamos cuando tú lo apruebas.",
      },
    ],
  },
  {
    id: "transmision",
    titulo: "Transmisión automática",
    preguntas: [
      {
        pregunta: "¿Cómo sé si mi caja automática tiene un problema?",
        respuesta:
          "Las señales más comunes son que la caja patine, golpee al cambiar, se quede pegada en un cambio, demore en avanzar al poner Drive o Reversa, o que se prenda una luz de falla.",
      },
      {
        pregunta: "¿Conviene reparar la caja o cambiarla por otra?",
        respuesta:
          "Depende de la falla y del estado de la caja. Muchas veces la reparación es la mejor opción. Después del diagnóstico te explicamos las alternativas y te recomendamos la que más conviene.",
      },
      {
        pregunta: "¿Cada cuánto hay que cambiar el aceite de la caja automática?",
        respuesta:
          "Depende del modelo y del uso, pero muchas cajas lo necesitan aunque el fabricante diga que es 'de por vida'. En cada mantención revisamos su estado y te avisamos cuándo conviene cambiarlo.",
      },
    ],
  },
  {
    id: "taller",
    titulo: "El taller",
    preguntas: [
      {
        pregunta: "¿Dónde están y cuál es su horario?",
        respuesta:
          "Estamos en Nataniel Cox 1644, Santiago centro. Puedes ver el horario completo y el mapa en la página de Contacto.",
      },
      {
        // PENDIENTE: detalle real de la garantía.
        pregunta: "¿Qué garantía tienen los trabajos?",
        respuesta:
          "Todas nuestras reparaciones tienen garantía. Al entregarte el auto te explicamos qué cubre y por cuánto tiempo.",
      },
      {
        pregunta: "¿Atienden autos que no son de marcas americanas?",
        respuesta:
          "Nuestra especialidad son Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC. Si tu auto es de otra marca, escríbenos y te decimos si podemos ayudarte.",
      },
    ],
  },
  {
    id: "cotizar",
    titulo: "Cotizar",
    preguntas: [
      {
        pregunta: "¿Cómo cotizo una reparación?",
        respuesta:
          "Completa el formulario de cotización con los datos de tu auto y lo que le pasa, o escríbenos por WhatsApp. No necesitas saber de mecánica: cuéntanos lo que notas.",
      },
      {
        // PENDIENTE: tiempo real de respuesta.
        pregunta: "¿Cuánto se demoran en responder?",
        respuesta:
          "Respondemos las solicitudes a la brevedad dentro del horario de atención. Si es urgente, escríbenos por WhatsApp.",
      },
    ],
  },
];
