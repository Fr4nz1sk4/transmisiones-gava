// Contenido de /nosotros.
// BORRADOR: validar con el taller. No inventar datos del negocio: donde falta
// un dato real, el texto queda neutro y marcado PENDIENTE.

export const historia = {
  titulo: "Un taller dedicado a las transmisiones automáticas",
  // PENDIENTE: años de trayectoria, quién fundó el taller y cómo partió.
  parrafos: [
    "En Transmisiones GAVA nos dedicamos a lo que mejor sabemos hacer: reparar y mantener cajas automáticas de autos y camionetas americanas. Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC son las marcas que vemos todos los días en nuestro taller de Santiago centro.",
    "Sabemos que cuando la caja falla, el auto no espera. Por eso trabajamos con diagnóstico antes de reparar: primero encontramos la causa, te la explicamos en simple y recién después hacemos el trabajo, con tu aprobación.",
    "Además de la transmisión, hacemos la mantención completa de tu auto: frenos, embrague, afinamiento, escáner y cambio de aceite, para que tengas un solo taller de confianza.",
  ],
};

export const diferencias = [
  {
    id: "especialistas",
    titulo: "Especialistas, no generalistas",
    detalle: "Las transmisiones automáticas son nuestro trabajo principal, no un servicio más de la lista.",
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico antes de reparar",
    detalle: "Usamos escáner y prueba de manejo para encontrar la falla real y no cambiar piezas de más.",
  },
  {
    id: "marcas",
    titulo: "Conocemos las marcas americanas",
    detalle: "Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC: sus cajas y sus fallas más comunes.",
  },
  {
    id: "trato",
    titulo: "Trato directo y claro",
    detalle: "Te explicamos qué tiene tu auto sin tecnicismos y te damos el valor antes de empezar.",
  },
] as const;

export const garantia = {
  titulo: "Respondemos por nuestro trabajo",
  // PENDIENTE: qué cubre la garantía y por cuánto tiempo (meses o kilómetros).
  texto:
    "Todas nuestras reparaciones tienen garantía. Al entregarte el auto te explicamos qué cubre y por cuánto tiempo. Si algo no queda bien, vuelves y lo revisamos.",
  puntos: [
    "Garantía en los trabajos que realizamos.", // PENDIENTE: ¿cubre mano de obra, repuestos o ambos?
    "Te entregamos el detalle del trabajo realizado.",
    "Si tienes dudas después de la reparación, escríbenos por WhatsApp.",
  ],
};

// PENDIENTE: fotos reales del taller, el equipo y trabajos. Mientras esté vacío,
// la galería no se muestra.
export const fotosTaller: { src: string; alt: string }[] = [];
