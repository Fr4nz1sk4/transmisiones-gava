"use server";

import { headers } from "next/headers";
import { configTurnstile } from "@/lib/cotizacion/config";
import { enviarCorreosCotizacion } from "@/lib/cotizacion/correos";
import { esquemaCotizacion } from "@/lib/cotizacion/esquema";

export type ResultadoCotizacion =
  | { ok: true }
  | { ok: false; error: "validacion" | "antispam" | "envio"; mensaje: string };

async function verificarTurnstile(token: string) {
  const { secretKey } = configTurnstile();
  const ip = (await headers()).get("cf-connecting-ip") ?? undefined;
  const cuerpo = new FormData();
  cuerpo.append("secret", secretKey);
  cuerpo.append("response", token);
  if (ip) cuerpo.append("remoteip", ip);

  const respuesta = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: cuerpo,
  });
  const resultado = (await respuesta.json()) as { success: boolean };
  return resultado.success;
}

export async function enviarCotizacion(
  datos: unknown,
  tokenTurnstile: string,
  trampa: string,
): Promise<ResultadoCotizacion> {
  // Honeypot: un humano no ve este campo. Si viene lleno, es un bot:
  // respondemos "ok" para no darle pistas, pero no enviamos nada.
  if (trampa) return { ok: true };

  if (!tokenTurnstile || !(await verificarTurnstile(tokenTurnstile))) {
    return {
      ok: false,
      error: "antispam",
      mensaje: "No pudimos verificar que no eres un robot. Recarga la página e intenta de nuevo.",
    };
  }

  // Se valida de nuevo en el servidor: nunca confiar solo en el navegador.
  const validado = esquemaCotizacion.safeParse(datos);
  if (!validado.success) {
    return { ok: false, error: "validacion", mensaje: "Revisa los datos del formulario." };
  }

  try {
    await enviarCorreosCotizacion(validado.data);
    return { ok: true };
  } catch (error) {
    console.error("Error al enviar la cotización:", error);
    return {
      ok: false,
      error: "envio",
      mensaje: "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.",
    };
  }
}
