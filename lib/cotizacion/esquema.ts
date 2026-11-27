import { z } from "zod";
import { marcas, servicios } from "@/lib/datos";

// Reglas del formulario de cotización. Se usan en el navegador (validación en
// vivo) y en el servidor (Server Action), así nunca se desalinean.
// Todos los campos son texto porque así llegan desde el formulario.

export const OTRA_MARCA = "otra";
export const NECESITO_DIAGNOSTICO = "diagnostico";

export const opcionesMarca = [
  ...marcas.map((m) => ({ valor: m.slug, texto: m.nombre })),
  { valor: OTRA_MARCA, texto: "Otra marca" },
];

export const opcionesServicio = [
  { valor: NECESITO_DIAGNOSTICO, texto: "Necesito un diagnóstico (no sé qué tiene)" },
  ...servicios.map((s) => ({ valor: s.slug, texto: s.nombre })),
];

export const ANIO_MINIMO = 1990;
export function aniosDisponibles() {
  const actual = new Date().getFullYear() + 1; // modelos del año siguiente
  return Array.from({ length: actual - ANIO_MINIMO + 1 }, (_, i) => String(actual - i));
}

const valoresMarca = opcionesMarca.map((o) => o.valor);
const valoresServicio = opcionesServicio.map((o) => o.valor);

// Quita espacios, guiones, puntos y paréntesis: "+56 9 1234-5678" -> "+56912345678"
export const limpiarTelefono = (t: string) => t.replace(/[\s\-().]/g, "");
// Celular (9) o fijo de Santiago (2), con o sin +56.
const TELEFONO_CHILE = /^(\+?56)?[29]\d{8}$/;

export const esquemaCotizacion = z.object({
  marca: z
    .string()
    .refine((v) => valoresMarca.includes(v), "Elige la marca de tu auto."),
  modelo: z
    .string()
    .trim()
    .min(1, "Escribe el modelo de tu auto.")
    .max(60, "El modelo es muy largo."),
  anio: z
    .string()
    .refine((v) => aniosDisponibles().includes(v), "Elige el año de tu auto."),
  kilometraje: z
    .string()
    .trim()
    .min(1, "Escribe el kilometraje aproximado.")
    .refine((v) => /^\d{1,7}$/.test(v.replace(/\./g, "")), "Escribe solo números, por ejemplo 85000."),
  servicio: z
    .string()
    .refine((v) => valoresServicio.includes(v), "Elige qué necesitas."),
  descripcion: z
    .string()
    .trim()
    .min(10, "Cuéntanos un poco más (al menos 10 caracteres).")
    .max(1500, "El texto es muy largo (máximo 1.500 caracteres)."),
  nombre: z
    .string()
    .trim()
    .min(2, "Escribe tu nombre.")
    .max(80, "El nombre es muy largo."),
  telefono: z
    .string()
    .trim()
    .refine((v) => TELEFONO_CHILE.test(limpiarTelefono(v)), "Escribe un teléfono válido, por ejemplo +56 9 1234 5678."),
  correo: z.string().trim().pipe(z.email("Escribe un correo válido, por ejemplo nombre@gmail.com.")),
});

export type DatosCotizacion = z.infer<typeof esquemaCotizacion>;

export function textoMarca(valor: string) {
  return opcionesMarca.find((o) => o.valor === valor)?.texto ?? valor;
}

export function textoServicio(valor: string) {
  return opcionesServicio.find((o) => o.valor === valor)?.texto ?? valor;
}
