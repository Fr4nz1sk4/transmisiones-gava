// Contenido de las páginas de servicio (/servicios/[slug]).
// BORRADOR: validar con el taller antes de publicar. Escrito desde los síntomas,
// en lenguaje simple. No incluir precios, plazos ni garantías sin confirmar.

export type Pregunta = { pregunta: string; respuesta: string };

export type ContenidoServicio = {
  slug: string;
  tituloSeo: string; // <title>, máx. ~60 caracteres (se le suma "| Transmisiones GAVA")
  descripcionSeo: string; // meta description, máx. ~155 caracteres
  h1: string;
  bajada: string;
  sintomas: string[];
  queHacemos: { titulo: string; detalle: string }[];
  preguntas: Pregunta[];
};

export const contenidoServicios: ContenidoServicio[] = [
  {
    slug: "transmisiones-automaticas",
    tituloSeo: "Reparación de transmisiones automáticas en Santiago",
    descripcionSeo:
      "¿Tu caja automática patina, golpea o no cambia? Reparamos transmisiones automáticas de Ford, Chevrolet, Jeep, Dodge, Chrysler y GMC en Santiago centro.",
    h1: "Reparación de transmisiones automáticas en Santiago",
    bajada:
      "Es nuestra especialidad. Revisamos y reparamos cajas automáticas de marcas americanas: primero encontramos la falla y te explicamos qué tiene tu auto, después reparamos.",
    sintomas: [
      "El motor se acelera pero el auto no avanza como debería (la caja patina).",
      "Se siente un golpe o un tirón al pasar de un cambio a otro.",
      "Se queda pegado en un cambio o tarda en pasar al siguiente.",
      "Demora en avanzar al poner Drive o Reversa.",
      "Ruidos o zumbidos que cambian con la velocidad.",
      "Se prendió la luz de falla o el tablero muestra un aviso de transmisión.",
      "Manchas de aceite rojizo bajo el auto.",
    ],
    queHacemos: [
      {
        titulo: "Diagnóstico",
        detalle:
          "Conectamos el escáner, revisamos el aceite de la caja y hacemos una prueba de manejo para encontrar la causa.",
      },
      {
        titulo: "Presupuesto claro",
        detalle: "Te explicamos la falla en simple y te damos el valor antes de empezar.",
      },
      {
        titulo: "Reparación",
        detalle:
          "Desde un cambio de aceite y filtro de caja o un ajuste electrónico, hasta la reparación completa de la transmisión.",
      },
      {
        titulo: "Prueba final",
        detalle: "Probamos el auto en ruta y te lo entregamos funcionando como corresponde.",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cómo sé si el problema es de la caja automática?",
        respuesta:
          "Las señales más comunes son que la caja patine, golpee al cambiar, se quede pegada en un cambio o se prenda una luz de falla. Igual no necesitas saberlo: cuéntanos qué notas y lo revisamos.",
      },
      {
        pregunta: "¿Siempre hay que desarmar la caja?",
        respuesta:
          "No. Muchas fallas se resuelven con un cambio de aceite y filtro, un ajuste electrónico o el cambio de una pieza puntual. El diagnóstico nos dice qué necesita realmente tu auto.",
      },
      {
        pregunta: "¿Puedo seguir manejando si la caja patina?",
        respuesta:
          "No es recomendable. Seguir manejando con la caja patinando puede convertir una reparación simple en una mayor. Lo mejor es revisarla cuanto antes.",
      },
      {
        pregunta: "¿Cuánto cuesta reparar una transmisión automática?",
        respuesta:
          "Depende de la falla, la marca y el modelo. Por eso primero hacemos el diagnóstico y te damos un presupuesto claro antes de empezar. Puedes cotizar en línea o por WhatsApp.",
      },
    ],
  },
  {
    slug: "mantencion",
    tituloSeo: "Mantención de autos americanos en Santiago",
    descripcionSeo:
      "Mantención preventiva por kilometraje para Ford, Chevrolet, Jeep, Dodge, Chrysler y GMC en Santiago centro. Revisamos tu auto antes de que falle.",
    h1: "Mantención de autos americanos en Santiago",
    bajada:
      "La mantención a tiempo evita fallas caras, sobre todo en la caja automática. Revisamos tu auto según su kilometraje y lo que recomienda la marca.",
    sintomas: [
      "Tu auto cumplió el kilometraje de mantención (por ejemplo 10.000, 20.000 o 40.000 km).",
      "Hace tiempo que no le revisas los líquidos ni los filtros.",
      "Vas a salir a carretera o a un viaje largo.",
      "Compraste un auto usado y no sabes cuándo fue su última mantención.",
    ],
    queHacemos: [
      {
        titulo: "Revisión general",
        detalle: "Revisamos frenos, suspensión, luces, correas, mangueras y fugas.",
      },
      {
        titulo: "Líquidos y filtros",
        detalle: "Aceite de motor, filtros, refrigerante, líquido de frenos y aceite de caja según corresponda.",
      },
      {
        titulo: "Escáner",
        detalle: "Revisamos con escáner que no haya fallas guardadas en la computadora del auto.",
      },
      {
        titulo: "Informe",
        detalle: "Te contamos qué encontramos y qué conviene hacer ahora o más adelante.",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cada cuánto hay que hacer la mantención?",
        respuesta:
          "Depende de la marca y el modelo, pero en general cada 10.000 km o una vez al año. Si no sabes cuándo le toca a tu auto, te ayudamos a revisarlo.",
      },
      {
        pregunta: "¿La mantención incluye la caja automática?",
        respuesta:
          "Sí, revisamos el estado y nivel del aceite de la caja y te avisamos si necesita cambio. Es una de las mejores formas de evitar fallas en la transmisión.",
      },
      {
        pregunta: "¿Pierdo la garantía de la marca si no hago la mantención en la concesionaria?",
        respuesta:
          "Te recomendamos revisar las condiciones de tu garantía. Usamos repuestos y aceites según las especificaciones de cada marca.",
      },
    ],
  },
  {
    slug: "frenos",
    tituloSeo: "Reparación de frenos en Santiago centro",
    descripcionSeo:
      "¿Tus frenos chillan, vibran o el pedal está blando? Cambio de pastillas, discos y revisión de frenos para autos americanos en Santiago centro.",
    h1: "Reparación de frenos en Santiago centro",
    bajada:
      "Los frenos son lo primero en seguridad. Revisamos pastillas, discos, líquido y todo el sistema, y te decimos qué necesita cambio y qué no.",
    sintomas: [
      "Los frenos chillan o rechinan al frenar.",
      "El volante o el pedal vibran al frenar.",
      "El pedal se siente blando o baja más de lo normal.",
      "El auto se tira hacia un lado al frenar.",
      "Se prendió la luz de frenos en el tablero.",
    ],
    queHacemos: [
      {
        titulo: "Revisión completa",
        detalle: "Medimos pastillas y discos, y revisamos líquido, mangueras y calipers.",
      },
      {
        titulo: "Cambio de pastillas y discos",
        detalle: "Con repuestos de buena calidad para tu marca y modelo.",
      },
      {
        titulo: "Líquido de frenos",
        detalle: "Cambio y purga del sistema para que el pedal responda firme.",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cada cuánto se cambian las pastillas de freno?",
        respuesta:
          "Depende de cómo y por dónde manejas. En ciudad se gastan más rápido. Lo mejor es revisarlas en cada mantención.",
      },
      {
        pregunta: "¿Por qué chillan mis frenos?",
        respuesta:
          "Muchas veces es señal de que las pastillas están gastadas, pero también puede ser polvo o un disco en mal estado. Una revisión rápida lo aclara.",
      },
      {
        pregunta: "¿Siempre hay que cambiar los discos junto con las pastillas?",
        respuesta:
          "No siempre. Medimos los discos y solo te recomendamos cambiarlos si están bajo la medida mínima o deformados.",
      },
    ],
  },
  {
    slug: "embrague",
    tituloSeo: "Cambio de embrague en Santiago centro",
    descripcionSeo:
      "¿El embrague patina, cuesta pasar los cambios o huele a quemado? Cambio de embrague para autos y camionetas americanas en Santiago centro.",
    h1: "Cambio de embrague en Santiago centro",
    bajada:
      "Si tu auto es mecánico y el embrague empieza a fallar, lo revisamos y cambiamos el kit completo cuando corresponde.",
    sintomas: [
      "El motor se acelera pero el auto no gana velocidad (el embrague patina).",
      "Cuesta pasar los cambios o suenan al entrar.",
      "Olor a quemado después de subir una pendiente o en tráfico.",
      "El pedal está duro, blando o el embrague 'agarra' muy arriba.",
      "Ruido al pisar o soltar el pedal.",
    ],
    queHacemos: [
      {
        titulo: "Diagnóstico",
        detalle: "Revisamos el pedal, el sistema hidráulico y probamos el auto para confirmar la falla.",
      },
      {
        titulo: "Cambio de kit de embrague",
        detalle: "Disco, prensa y rodamiento, y revisión del volante del motor.",
      },
      {
        titulo: "Prueba final",
        detalle: "Probamos que los cambios entren suaves y el embrague agarre en su punto.",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cuánto dura un embrague?",
        respuesta:
          "Depende mucho de la forma de manejar y de cuánto se usa en tráfico o pendientes. Si notas alguno de los síntomas, conviene revisarlo antes de que te deje en pana.",
      },
      {
        pregunta: "¿Puedo seguir manejando si el embrague patina?",
        respuesta:
          "Por poco tiempo, pero el desgaste aumenta rápido y puede dañar otras piezas, como el volante del motor. Mejor revisarlo pronto.",
      },
      {
        pregunta: "¿Trabajan con autos automáticos también?",
        respuesta:
          "Sí. Los autos automáticos no tienen embrague de pedal, pero son nuestra especialidad: revisa nuestro servicio de transmisiones automáticas.",
      },
    ],
  },
  {
    slug: "escaner-y-diagnostico",
    tituloSeo: "Escáner y diagnóstico automotriz en Santiago",
    descripcionSeo:
      "¿Se prendió una luz de falla en el tablero? Diagnóstico con escáner para Ford, Chevrolet, Jeep, Dodge, Chrysler y GMC en Santiago centro.",
    h1: "Escáner y diagnóstico automotriz en Santiago",
    bajada:
      "Cuando se prende una luz en el tablero, el auto está avisando algo. Conectamos el escáner, leemos la falla y te explicamos en simple qué significa y qué hacer.",
    sintomas: [
      "Se prendió la luz de 'check engine' o de falla del motor.",
      "El tablero muestra un aviso de transmisión o de servicio.",
      "El auto entró en 'modo de emergencia' y no pasa de cierta velocidad.",
      "El auto anda raro, pero no sabes qué es.",
      "Vas a comprar un auto usado y quieres revisarlo antes.",
    ],
    queHacemos: [
      {
        titulo: "Lectura con escáner",
        detalle: "Leemos los códigos de falla del motor, la transmisión y otros sistemas.",
      },
      {
        titulo: "Revisión de la causa",
        detalle:
          "Un código indica dónde buscar, no siempre qué cambiar. Revisamos para encontrar la causa real.",
      },
      {
        titulo: "Explicación y presupuesto",
        detalle: "Te contamos qué encontramos y cuánto cuesta repararlo, sin compromiso.",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Es grave si se prende la luz de falla?",
        respuesta:
          "Depende. A veces es algo menor y otras veces es una falla que conviene atender rápido. Si la luz parpadea o el auto anda mal, lo mejor es revisarlo cuanto antes.",
      },
      {
        pregunta: "¿Basta con borrar el código para que se apague la luz?",
        respuesta:
          "Borrarlo solo apaga la luz por un tiempo; si la causa sigue, vuelve a aparecer. Por eso buscamos y reparamos el origen de la falla.",
      },
      {
        pregunta: "¿Hacen revisión antes de comprar un auto usado?",
        respuesta:
          "Sí. Escanear el auto y revisar la caja automática antes de comprar te puede ahorrar una mala sorpresa.",
      },
    ],
  },
  {
    slug: "afinamiento",
    tituloSeo: "Afinamiento de motor en Santiago centro",
    descripcionSeo:
      "¿Tu auto tironea, consume más o le cuesta partir? Afinamiento de motor para autos y camionetas americanas en Santiago centro.",
    h1: "Afinamiento de motor en Santiago centro",
    bajada:
      "Un motor afinado anda parejo, parte bien y gasta menos combustible. Revisamos y cambiamos lo necesario para que tu auto vuelva a andar como corresponde.",
    sintomas: [
      "El auto tironea o 'se ahoga' al acelerar.",
      "Consume más combustible que antes.",
      "Le cuesta partir, sobre todo en las mañanas.",
      "El motor vibra o está inestable en ralentí (detenido).",
      "Perdió fuerza en subidas.",
    ],
    queHacemos: [
      {
        titulo: "Bujías y encendido",
        detalle: "Cambio de bujías y revisión de bobinas y cables.",
      },
      {
        titulo: "Filtros",
        detalle: "Filtro de aire, de combustible y de polen según corresponda.",
      },
      {
        titulo: "Limpieza y escáner",
        detalle: "Limpieza del cuerpo de aceleración y revisión con escáner de los sensores del motor.",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cada cuánto se hace un afinamiento?",
        respuesta:
          "Depende del motor y del tipo de bujías. Muchos autos modernos lo necesitan cada varios miles de kilómetros; lo revisamos según el manual de tu auto.",
      },
      {
        pregunta: "¿El afinamiento baja el consumo de combustible?",
        respuesta:
          "Si el motor tenía bujías gastadas, filtros sucios o sensores con falla, sí se nota. Un motor afinado quema mejor el combustible.",
      },
      {
        pregunta: "¿Es lo mismo afinamiento que mantención?",
        respuesta:
          "No exactamente. El afinamiento se enfoca en el motor (encendido, filtros, combustión); la mantención es una revisión más amplia del auto.",
      },
    ],
  },
  {
    slug: "cambio-de-aceite-y-filtros",
    tituloSeo: "Cambio de aceite y filtros en Santiago centro",
    descripcionSeo:
      "Cambio de aceite de motor y de caja automática, y filtros, con los productos que pide tu marca. Ford, Chevrolet, Jeep, Dodge, Chrysler y GMC en Santiago.",
    h1: "Cambio de aceite y filtros en Santiago centro",
    bajada:
      "Usamos el aceite que pide tu marca. Además del aceite de motor, revisamos el de la caja automática, que es clave para que la transmisión dure.",
    sintomas: [
      "Tu auto cumplió el kilometraje para el cambio de aceite.",
      "Se prendió el aviso de cambio de aceite en el tablero.",
      "El aceite está negro, bajo o el motor suena más de lo normal.",
      "Nunca le has cambiado el aceite a la caja automática.",
    ],
    queHacemos: [
      {
        titulo: "Aceite de motor y filtro",
        detalle: "Con el tipo y la viscosidad que indica el fabricante.",
      },
      {
        titulo: "Aceite de caja automática",
        detalle: "Cambio de aceite y filtro de transmisión con el líquido específico de tu caja.",
      },
      {
        titulo: "Filtros",
        detalle: "Filtro de aire, de combustible y de polen según corresponda.",
      },
      {
        titulo: "Revisión de niveles",
        detalle: "Refrigerante, frenos y dirección, para que no se nos escape nada.",
      },
    ],
    preguntas: [
      {
        pregunta: "¿Cada cuánto se cambia el aceite del motor?",
        respuesta:
          "Depende del aceite y del auto, pero en general cada 5.000 a 10.000 km. Revisamos lo que indica el manual de tu auto.",
      },
      {
        pregunta: "¿La caja automática también necesita cambio de aceite?",
        respuesta:
          "Sí. Aunque algunos fabricantes dicen que es 'de por vida', el aceite de la caja se desgasta. Cambiarlo a tiempo es una de las mejores formas de evitar una reparación cara.",
      },
      {
        pregunta: "¿Puedo usar cualquier aceite en mi caja automática?",
        respuesta:
          "No. Cada caja usa un líquido específico y usar el incorrecto puede causar fallas. Usamos el que corresponde a tu transmisión.",
      },
    ],
  },
];

export function obtenerContenidoServicio(slug: string) {
  return contenidoServicios.find((c) => c.slug === slug);
}
