import { taller } from "@/lib/datos";
import { configCorreo } from "./config";
import { type DatosCotizacion, textoMarca, textoServicio } from "./esquema";

// Envío de correos con Brevo (plan gratuito, 300 correos/día).
// Cada solicitud envía 2: uno al taller y una copia al cliente.

const escapar = (t: string) =>
  t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function filas(d: DatosCotizacion): [string, string][] {
  return [
    ["Nombre", d.nombre],
    ["Teléfono", d.telefono],
    ["Correo", d.correo],
    ["Marca", textoMarca(d.marca)],
    ["Modelo", d.modelo],
    ["Año", d.anio],
    ["Kilometraje", `${d.kilometraje} km`],
    ["Servicio", textoServicio(d.servicio)],
  ];
}

function tablaHtml(d: DatosCotizacion) {
  const celdas = filas(d)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#475569;white-space:nowrap">${k}</td><td style="padding:6px 0;color:#0f172a;font-weight:600">${escapar(v)}</td></tr>`,
    )
    .join("");
  return `<table style="border-collapse:collapse;font-size:15px">${celdas}</table>
<h3 style="color:#1e3a5f;margin:20px 0 6px">Problema</h3>
<p style="white-space:pre-wrap;margin:0;color:#0f172a">${escapar(d.descripcion)}</p>`;
}

function textoPlano(d: DatosCotizacion) {
  return `${filas(d).map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nProblema:\n${d.descripcion}`;
}

function envoltorio(titulo: string, cuerpo: string) {
  return `<!doctype html><html lang="es"><body style="margin:0;background:#f5f5f4;font-family:Arial,sans-serif">
<div style="max-width:600px;margin:0 auto;background:#fff">
<div style="background:#1e3a5f;color:#fff;padding:20px 24px"><strong style="font-size:20px">GAVA</strong> <span style="color:#94a3b8;font-size:12px;letter-spacing:2px">TRANSMISIONES</span></div>
<div style="padding:24px"><h2 style="color:#1e3a5f;margin:0 0 16px">${titulo}</h2>${cuerpo}</div>
<div style="padding:16px 24px;background:#f5f5f4;color:#475569;font-size:12px">${escapar(taller.razonSocial)} · ${escapar(taller.direccion)}</div>
</div></body></html>`;
}

type Correo = {
  para: { email: string; name?: string };
  responderA?: { email: string; name?: string };
  asunto: string;
  html: string;
  texto: string;
};

async function enviar(correo: Correo) {
  const { apiKey, correoRemitente } = configCorreo();

  if (!apiKey || !correoRemitente) {
    if (process.env.NODE_ENV !== "production") {
      // Modo prueba: sin clave de Brevo en desarrollo, se muestra en la consola.
      console.log(`\n[modo prueba] Correo a ${correo.para.email}: ${correo.asunto}\n${correo.texto}\n`);
      return;
    }
    throw new Error("Faltan BREVO_API_KEY o CORREO_REMITENTE en los secretos del Worker.");
  }

  const respuesta = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: { name: taller.nombre, email: correoRemitente },
      to: [correo.para],
      replyTo: correo.responderA,
      subject: correo.asunto,
      htmlContent: correo.html,
      textContent: correo.texto,
    }),
  });

  if (!respuesta.ok) {
    throw new Error(`Brevo respondió ${respuesta.status}: ${await respuesta.text()}`);
  }
}

export async function enviarCorreosCotizacion(d: DatosCotizacion) {
  const { correoTaller } = configCorreo();
  if (!correoTaller && process.env.NODE_ENV === "production") {
    throw new Error("Falta CORREO_TALLER en los secretos del Worker.");
  }
  const auto = `${textoMarca(d.marca)} ${d.modelo} ${d.anio}`;

  // 1) Al taller. "Responder" le escribe directo al cliente.
  await enviar({
    para: { email: correoTaller ?? "taller@modo-prueba.local", name: taller.nombre },
    responderA: { email: d.correo, name: d.nombre },
    asunto: `Nueva cotización: ${auto} · ${textoServicio(d.servicio)}`,
    html: envoltorio(
      "Nueva solicitud de cotización",
      `${tablaHtml(d)}<p style="margin-top:20px;color:#475569;font-size:13px">Responde este correo para escribirle directo a ${escapar(d.nombre)}.</p>`,
    ),
    texto: `Nueva solicitud de cotización\n\n${textoPlano(d)}`,
  });

  // 2) Copia al cliente. Si falla, no se pierde la solicitud (ya llegó al taller).
  try {
    await enviar({
      para: { email: d.correo, name: d.nombre },
      asunto: `Recibimos tu solicitud de cotización · ${taller.nombre}`,
      html: envoltorio(
        `Hola ${escapar(d.nombre)}, recibimos tu solicitud`,
        `<p style="color:#0f172a">Gracias por escribirnos. Revisaremos la información de tu ${escapar(auto)} y te responderemos a la brevedad.</p>
<p style="color:#0f172a">Si es urgente, escríbenos por WhatsApp al ${escapar(taller.telefono)}.</p>
<h3 style="color:#1e3a5f;margin:24px 0 8px">Lo que nos enviaste</h3>${tablaHtml(d)}`,
      ),
      texto: `Hola ${d.nombre}, recibimos tu solicitud.\n\nTe responderemos a la brevedad. Si es urgente, escríbenos por WhatsApp al ${taller.telefono}.\n\n${textoPlano(d)}`,
    });
  } catch (error) {
    console.error("No se pudo enviar la copia al cliente:", error);
  }
}
