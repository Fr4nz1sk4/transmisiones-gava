import { env } from "cloudflare:workers";

// Claves del formulario. Solo se usan en el servidor.
// - Desarrollo: archivo .dev.vars (ver .dev.vars.example).
// - Producción: secretos del Worker (`npx wrangler secret put NOMBRE`).

type Secretos = {
  BREVO_API_KEY?: string;
  CORREO_TALLER?: string;
  CORREO_REMITENTE?: string;
  TURNSTILE_SITE_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
};

const secretos = env as unknown as Secretos;

// Claves de prueba oficiales de Cloudflare: el widget siempre pasa.
// Solo se usan si no hay claves reales (modo prueba).
const TURNSTILE_PRUEBA_SITE = "1x00000000000000000000AA";
const TURNSTILE_PRUEBA_SECRET = "1x0000000000000000000000000000000AA";

export function configTurnstile() {
  const real = Boolean(secretos.TURNSTILE_SITE_KEY && secretos.TURNSTILE_SECRET_KEY);
  return {
    siteKey: real ? secretos.TURNSTILE_SITE_KEY! : TURNSTILE_PRUEBA_SITE,
    secretKey: real ? secretos.TURNSTILE_SECRET_KEY! : TURNSTILE_PRUEBA_SECRET,
    modoPrueba: !real,
  };
}

export function configCorreo() {
  return {
    apiKey: secretos.BREVO_API_KEY,
    correoTaller: secretos.CORREO_TALLER,
    correoRemitente: secretos.CORREO_REMITENTE,
  };
}
