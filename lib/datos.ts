// Fuente única de datos del sitio: páginas, menús, footer y listas del formulario
// leen desde aquí. Al cambiar un dato, cambia en todo el sitio.

export const taller = {
  nombre: "Transmisiones GAVA",
  razonSocial: "Transmisiones Automáticas GAVA SpA",
  especialidad: "Especialistas en transmisiones automáticas de marcas americanas",
  direccion: "Nataniel Cox 1644, Santiago",
  comuna: "Santiago",
  // PENDIENTE: teléfono, WhatsApp, correo y horario los entrega el cliente.
  telefono: "+56 9 0000 0000",
  telefonoEnlace: "+56900000000",
  whatsapp: "56900000000", // Solo números, con código de país, para wa.me
  mensajeWhatsapp: "Hola, quiero cotizar una reparación para mi auto.",
  correo: "contacto@transmisionesgava.cl",
  horario: "Lun a Vie 9:00 a 18:00",
  // PENDIENTE: redes sociales del taller, si existen.
  redes: [] as { nombre: string; url: string }[],
} as const;

export const enlaceWhatsapp = `https://wa.me/${taller.whatsapp}?text=${encodeURIComponent(
  taller.mensajeWhatsapp,
)}`;

export type Servicio = {
  slug: string;
  nombre: string;
  resumen: string;
};

export const servicios: Servicio[] = [
  {
    slug: "transmisiones-automaticas",
    nombre: "Transmisiones automáticas",
    resumen: "Reparación y mantención de cajas automáticas que patinan, golpean o no cambian.",
  },
  {
    slug: "mantencion",
    nombre: "Mantención",
    resumen: "Mantención preventiva según kilometraje para evitar fallas mayores.",
  },
  {
    slug: "frenos",
    nombre: "Frenos",
    resumen: "Pastillas, discos y revisión del sistema cuando el auto chilla o frena mal.",
  },
  {
    slug: "embrague",
    nombre: "Embrague",
    resumen: "Cambio de embrague cuando patina, cuesta pasar los cambios o huele a quemado.",
  },
  {
    slug: "escaner-y-diagnostico",
    nombre: "Escáner y diagnóstico",
    resumen: "Revisión computarizada cuando se prende una luz de falla en el tablero.",
  },
  {
    slug: "afinamiento",
    nombre: "Afinamiento",
    resumen: "Para que el motor funcione parejo, sin tirones y con buen consumo.",
  },
  {
    slug: "cambio-de-aceite-y-filtros",
    nombre: "Cambio de aceite y filtros",
    resumen: "Aceite de motor y de caja, y filtros, con los productos que pide tu marca.",
  },
];

export type Marca = {
  slug: string;
  nombre: string;
};

// Los slug son estables: el catálogo de repuestos futuro filtrará por ellos.
export const marcas: Marca[] = [
  { slug: "ford", nombre: "Ford" },
  { slug: "chevrolet", nombre: "Chevrolet" },
  { slug: "chrysler", nombre: "Chrysler" },
  { slug: "jeep", nombre: "Jeep" },
  { slug: "dodge", nombre: "Dodge" },
  { slug: "gmc", nombre: "GMC" },
];

// Enlaces simples del menú (Servicios y Marcas se arman desde sus listas).
export const enlacesMenu = [
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/preguntas-frecuentes", texto: "Preguntas frecuentes" },
  { href: "/contacto", texto: "Contacto" },
] as const;
