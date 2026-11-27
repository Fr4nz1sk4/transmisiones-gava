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

// Horario por día. Lo usan Contacto y los datos del taller para Google (AutoRepair).
// PENDIENTE: confirmar con el cliente (¿atienden sábado?). `null` = cerrado.
export const horarioSemana: { dia: string; codigo: string; abre: string | null; cierra: string | null }[] = [
  { dia: "Lunes", codigo: "Monday", abre: "09:00", cierra: "18:00" },
  { dia: "Martes", codigo: "Tuesday", abre: "09:00", cierra: "18:00" },
  { dia: "Miércoles", codigo: "Wednesday", abre: "09:00", cierra: "18:00" },
  { dia: "Jueves", codigo: "Thursday", abre: "09:00", cierra: "18:00" },
  { dia: "Viernes", codigo: "Friday", abre: "09:00", cierra: "18:00" },
  { dia: "Sábado", codigo: "Saturday", abre: null, cierra: null },
  { dia: "Domingo", codigo: "Sunday", abre: null, cierra: null },
];

// PENDIENTE: dominio definitivo (lo registra el cliente en NIC Chile).
export const sitioUrl = "https://transmisionesgava.cl";

const direccionMapa = encodeURIComponent("Nataniel Cox 1644, Santiago, Chile");
export const mapaEmbed = `https://www.google.com/maps?q=${direccionMapa}&output=embed`;
export const enlaceComoLlegar = `https://www.google.com/maps/dir/?api=1&destination=${direccionMapa}`;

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

// Síntomas que el cliente reconoce (no fallas técnicas). Cada uno lleva a
// /cotizar con el servicio ya elegido en el formulario.
export type Sintoma = {
  id: string;
  titulo: string;
  detalle: string;
  servicio: Servicio["slug"];
};

export const sintomas: Sintoma[] = [
  {
    id: "patina",
    titulo: "La caja patina",
    detalle: "El motor se acelera pero el auto no avanza como debería.",
    servicio: "transmisiones-automaticas",
  },
  {
    id: "golpea",
    titulo: "Golpea o da tirones al cambiar",
    detalle: "Se siente un golpe o un tirón cuando la caja pasa de un cambio a otro.",
    servicio: "transmisiones-automaticas",
  },
  {
    id: "luz-falla",
    titulo: "Se prendió una luz de falla",
    detalle: "Apareció un testigo en el tablero y no sabes qué significa.",
    servicio: "escaner-y-diagnostico",
  },
  {
    id: "no-cambia",
    titulo: "No pasa los cambios",
    detalle: "Se queda pegado en un cambio o tarda mucho en pasar al siguiente.",
    servicio: "transmisiones-automaticas",
  },
];

// PENDIENTE: completar con la garantía y trayectoria reales que entregue el cliente.
export const razones = [
  {
    id: "especialistas",
    titulo: "Especialistas en transmisiones automáticas",
    detalle: "Es lo que más hacemos, no un servicio más de la lista.",
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico con escáner antes de reparar",
    detalle: "Te explicamos qué tiene tu auto antes de tocar nada.",
  },
  {
    id: "garantia",
    titulo: "Garantía en nuestros trabajos",
    detalle: "Respondemos por cada reparación que hacemos.",
  },
  {
    id: "ubicacion",
    titulo: "Fácil de llegar, en Santiago centro",
    detalle: "Estamos en Nataniel Cox 1644, Santiago.", // PENDIENTE: referencia de cómo llegar (metro, calles).
  },
] as const;

export const pasos = [
  { titulo: "Cotiza", detalle: "Cuéntanos qué le pasa a tu auto en el formulario o por WhatsApp." },
  { titulo: "Revisamos", detalle: "Diagnosticamos tu auto y te explicamos la falla en simple." },
  { titulo: "Reparamos", detalle: "Hacemos el trabajo solo con tu aprobación y con garantía." },
] as const;

// PENDIENTE: testimonios reales del cliente. Mientras esté vacío, la sección no se muestra.
export const testimonios: { nombre: string; auto: string; texto: string }[] = [];

// Enlaces simples del menú (Servicios y Marcas se arman desde sus listas).
export const enlacesMenu = [
  { href: "/nosotros", texto: "Nosotros" },
  { href: "/preguntas-frecuentes", texto: "Preguntas frecuentes" },
  { href: "/contacto", texto: "Contacto" },
] as const;
