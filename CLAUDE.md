# Transmisiones GAVA — Sitio web

Sitio multipágina de **Transmisiones Automáticas GAVA SpA**, taller especialista en
transmisiones automáticas de marcas americanas en Santiago (Nataniel Cox 1644).
Desarrolla: FaaS Solutions. Objetivo: atraer clientes al taller con un formulario
de cotización, WhatsApp y posicionamiento local en Google.

## Propósito del proyecto

### El cliente

Transmisiones Automáticas GAVA SpA es un taller mecánico en Nataniel Cox 1644,
Santiago centro. Su especialidad es la reparación y mantención de **transmisiones
automáticas** de marcas americanas: Ford, Chevrolet, Chrysler, Jeep, Dodge y GMC.
También ofrece mantención, frenos, embrague, escáner y diagnóstico, afinamiento,
y cambio de aceite y filtros.

Hoy el taller no tiene página web. Sus clientes llegan principalmente por
recomendación, y agenda por teléfono y WhatsApp.

### Qué quiere lograr

La prioridad del cliente es **atraer más clientes al taller**. Concretamente:

1. **Aparecer en Google** cuando alguien busca lo que ellos hacen. El cliente lo
   pidió con este ejemplo: que al buscar "arreglo marca Ford" aparezca su taller.
2. **Recibir solicitudes de cotización** ordenadas, con los datos del vehículo,
   para responder rápido y con la información necesaria.
3. **Facilitar el contacto por WhatsApp**, que es como ya trabajan hoy.
4. **Transmitir confianza**: que quien no los conoce vea un taller serio,
   especializado y real (fotos reales, dirección, garantía, testimonios).

### Para quién es la web

- Dueños de autos de marcas americanas en Santiago, principalmente con problemas
  en la caja automática.
- Llegan desde Google, casi siempre **desde el celular**.
- Muchas veces tienen un problema y algo de urgencia: el auto patina, golpea al
  cambiar o tiene una luz de falla encendida.
- No son técnicos: describen síntomas, no fallas ("la caja patina", no "falla
  del convertidor de torque").

### Qué significa esto para el desarrollo

- **El objetivo de cada página es llevar al usuario a cotizar o escribir por
  WhatsApp.** Los botones "Cotizar" y de WhatsApp deben estar siempre a mano.
- **La especialización es la ventaja competitiva.** "Transmisiones automáticas"
  debe destacar en todo el sitio, porque tiene mucha menos competencia en Google
  que "taller mecánico".
- **Una página por servicio y por marca** existe para el SEO local: cada una debe
  responder a una búsqueda concreta (por ejemplo, "reparación transmisión
  automática Ford Santiago").
- **Los textos se escriben desde los síntomas del cliente**, en lenguaje simple y
  sin jerga técnica.
- **Rápida y liviana en el celular**: es el dispositivo principal de los usuarios.
- **Confianza antes que adorno**: diseño sobrio, ordenado y profesional, acorde a
  un taller especializado.

### Qué NO es esta web

- No es una tienda: no hay pagos en línea ni carrito.
- No tiene reservas automáticas: las reparaciones de transmisión suelen requerir
  diagnóstico previo, por eso se usa un formulario de cotización.
- No incluye marketing: solo optimización técnica del sitio para Google.

### A futuro

El cliente evalúa importar y vender repuestos para marcas americanas (decisión
en el primer trimestre de 2027). La estructura debe permitir sumar más adelante
un catálogo de repuestos con búsqueda por marca, modelo y año, sin rehacer el
sitio.

## Cómo trabajo (reglas fijas)

- Todo en **español de Chile**: textos del sitio, código visible, mensajes y explicaciones.
- Antes de hacer algo nuevo: mostrar opciones y esperar que elija.
- Preguntar antes de crear, borrar o cambiar archivos.
- Antes de cada decisión de diseño o contenido, preguntarse: ¿esto acerca al
  usuario a cotizar o a escribir por WhatsApp?
- **Git: Claude hace los commits y el push** con mi usuario (Fr4nz1sk4,
  franalarcon.work@gmail.com). **Sin rastro de Claude:** nada de "Co-Authored-By",
  "Generated with Claude Code" ni menciones a Claude en commits o PRs.
- Cuenta de GitHub: solo **Fr4nz1sk4** (repo Fr4nz1sk4/transmisiones-gava).
- Gestor de paquetes: **npm**.

## Stack

| Pieza | Elección |
|---|---|
| Framework | vinext (Next.js sobre Vite, de Cloudflare) + TypeScript, App Router |
| Hosting | Cloudflare Workers, plan gratuito |
| Estilos | Tailwind CSS v4 |
| Componentes | shadcn/ui con **Base UI**, estilo **Nova** |
| Formulario | react-hook-form + zod + @hookform/resolvers |
| Anti-spam | Cloudflare Turnstile + campo honeypot |
| Envío de correos | Brevo (plan gratuito, 300/día) vía API desde el servidor |

## Notas técnicas de vinext / Cloudflare

- vinext no prerenderiza en build: las páginas se generan en el servidor.
- El `matcher` del middleware debe ser una lista explícita de rutas (sin regex).
- `components/ui/navigation-menu.tsx` no trae `"use client"`: usarlo solo dentro de
  componentes de cliente (como `components/sitio/menu-escritorio.tsx`).
- En `globals.css` no poner estilos sueltos sobre etiquetas (`a`, `body`…) fuera de
  `@layer`: le ganan a las clases de Tailwind (pasó con `a { color: inherit }`).
- "Invalid hook call" en dev = Vite re-optimizó dependencias a mitad de sesión
  (dos copias de React). Solución aplicada: `environments.client.optimizeDeps.include`
  en `vite.config.ts`. **Al usar una librería nueva en un componente de cliente,
  agregarla a esa lista.** No ponerla en `optimizeDeps` general: aplica también al
  entorno rsc y el servidor no arranca (`createContext is not a function`).
- **Windows + build:** `vite.config.ts` hace `process.chdir(realpathSync.native(...))`
  al inicio. Sin eso, si la terminal está en `c:\` (minúscula, como la abre VS Code),
  el registro de Server Actions del build queda vacío
  (`bundle/__vinext_action_owner_manifest.js` = `{}`) y en producción el formulario
  falla con "Server Action not found". No quitarlo.
- **Probar en modo producción antes de publicar:** `npm run build && npm run start`
  (puerto 4173). El modo dev no detecta errores del build.
- Secretos: se leen con `import { env } from "cloudflare:workers"` (ver
  `lib/cotizacion/config.ts`). Dev: `.dev.vars`. Producción: `npx wrangler secret put`.
  Usar `process.env.NODE_ENV` (no `import.meta.env`, TypeScript no lo reconoce aquí).
- En dev la primera carga de cada página es lenta (vinext no optimiza los íconos
  de lucide con sufijo `Icon`). No afecta producción.
- `metadataBase` (layout) usa `sitioUrl` de `lib/datos.ts`: actualizar al tener el dominio.
- `.env.local` en dev; solo `NEXT_PUBLIC_*` llega al navegador. Las claves de Brevo y
  el secreto de Turnstile van como secretos del Worker, nunca en el código.
- Plan gratis = **10 ms de procesador por visita**. Mantener las páginas livianas,
  contenido estático en archivos de datos y medir con `npx wrangler tail --format json`
  (campo `cpuTime`). Si se pasa, evaluar caché de páginas como en rojas-pastry.

## Estructura de rutas

- `/` Inicio (especialidad, servicios, marcas, contacto)
- `/servicios` + `/servicios/[slug]` (7)
- `/marcas` + `/marcas/[slug]` (6)
- `/nosotros`, `/preguntas-frecuentes`, `/contacto`, `/cotizar`
- Botones "Cotizar" y WhatsApp siempre a mano: WhatsApp flotante en todas las
  páginas y "Cotizar" en el header y al final de cada página.
- `/repuestos` queda reservado para el catálogo futuro (no se crea aún).

## Contenido

**Servicios:** transmisiones automáticas, mantención, frenos, embrague, escáner y
diagnóstico, afinamiento, cambio de aceite y filtros.

**Marcas:** Ford, Chevrolet, Chrysler, Jeep, Dodge, GMC.

Los servicios y marcas viven en un solo archivo de datos (`lib/datos.ts`), que usan
las páginas, los menús y las listas del formulario.

**Pendiente del cliente:** logo, fotos, teléfono, WhatsApp, correo, horarios,
redes sociales, garantía, testimonios, dominio (.cl en NIC Chile).

### Cómo escribir los textos

- Desde los síntomas del cliente, en lenguaje simple: "la caja patina",
  "golpea al cambiar", "se prendió la luz de falla". Sin jerga técnica.
- "Transmisiones automáticas" destaca en todo el sitio: es la ventaja competitiva.
- Cada página de servicio y de marca responde a una búsqueda concreta
  (ej.: "reparación transmisión automática Ford Santiago").

### Preparado para el catálogo de repuestos (decisión del cliente: 1er trimestre 2027)

- Las marcas tienen un `slug` estable y viven en `lib/datos.ts`, para que el
  catálogo futuro pueda filtrar por marca reusando los mismos datos.
- Header y menús pensados para sumar una sección "Repuestos" sin rediseñar.

## Formulario de cotización

Campos: nombre, teléfono, correo, marca (lista), modelo, año, kilometraje,
servicio (lista + "Necesito un diagnóstico"), descripción del problema.

- Debe leer `?servicio=<slug>` y `?marca=<slug>` de la URL y dejarlos elegidos
  (los usan las tarjetas de síntomas del Inicio y las páginas de servicio y marca).
- Validación con zod en cliente y servidor (mismo esquema).
- Llega al correo del taller vía Brevo; el cliente ve confirmación en pantalla.
- Sin inicio de sesión, sin base de datos, sin PDF ni historial propio.

## SEO

- Títulos y descripciones únicos por página, enfocados en búsquedas locales
  ("transmisión automática Ford Santiago").
- El cliente pidió explícitamente aparecer al buscar "arreglo marca Ford": las
  páginas de marca deben incluir variantes como "arreglo", "reparación" y
  "taller" + marca + "Santiago".
- Datos estructurados `AutoRepair` (LocalBusiness) con dirección y horarios.
- Página de preguntas frecuentes con datos estructurados `FAQPage`.
- Open Graph para la vista previa en redes, `sitemap.xml`, `robots.txt`.
- `lang="es-CL"`. Search Console y Perfil de Empresa en Google quedan a nombre del cliente.

## Diseño

Paleta "azul marino + rojo" (ajustable cuando llegue el logo):

| Uso | Color |
|---|---|
| Principal (header, footer, títulos) | `#1E3A5F` azul marino |
| Acento (botones "Cotizar") | `#C8102E` rojo |
| Fondo | `#F5F5F4` blanco hueso |
| Texto | `#0F172A` |
| Secundario | `#94A3B8` gris azulado |

- Primero celular. Botones de acción visibles (Cotizar y WhatsApp).
- Confianza antes que adorno: sobrio, ordenado y profesional.
- Prioridad a fotos reales del taller, dirección visible, garantía y testimonios.
- Rápido y liviano en celular: imágenes optimizadas, poco JavaScript en el navegador
  (componentes de cliente solo donde hace falta: formulario, menú celular).

## Fuera de alcance

- Reservas, tienda, pagos en línea, marketing y correo corporativo.
- Sin reservas automáticas: las reparaciones de transmisión requieren
  diagnóstico previo, por eso se usa formulario de cotización.
- Segunda etapa (se cotiza aparte): catálogo de repuestos, reservas, cotizaciones en PDF.

## Estado actual

- [x] Proyecto creado con vinext
- [x] Configurar shadcn/ui (Base UI, estilo `base-nova`, íconos lucide, fuente Geist)
      y agregar componentes en `components/ui/`: button, card, input, textarea,
      select, field, label, navigation-menu, sheet (menú celular),
      accordion (preguntas frecuentes), separator
- [x] Instalar react-hook-form, zod (v4) y @hookform/resolvers
- [x] Layout base y paleta: franja de contacto + header con menús desplegables
      (Servicios, Marcas), menú celular (Sheet), footer de 4 columnas, barra fija
      Cotizar/WhatsApp en celular y botón flotante de WhatsApp en escritorio.
      Componentes en `components/sitio/`; variantes de botón `cotizar` y `whatsapp`.
- [x] Inicio "síntomas primero" (`components/inicio/`): hero con foto al lado
      (provisoria), fila de marcas, síntomas, servicios (transmisiones destacada),
      por qué GAVA, cómo funciona, testimonios (oculta mientras no haya), ubicación
      con mapa diferido y cierre. Textos y datos en `lib/datos.ts`.
- [x] Páginas de servicios y marcas: índices + `[slug]` (13 páginas), con migas
      (BreadcrumbList), preguntas frecuentes (FAQPage, acordeón con `keepMounted`),
      título/descripción/canónica por página y 404 en español (`app/not-found.tsx`).
      Textos en `lib/contenido/` marcados BORRADOR: validar con el taller.
- [x] Formulario de cotización (`/cotizar` + `/cotizar/gracias`): una página en
      3 bloques, Server Action (`app/cotizar/acciones.ts`), esquema en
      `lib/cotizacion/esquema.ts`, Turnstile + honeypot, correo al taller (responder
      a = cliente) y copia al cliente vía Brevo (`lib/cotizacion/correos.ts`).
      Sin claves funciona en "modo prueba" (ver `.dev.vars.example`).
- [ ] Cargar secretos reales (Brevo, CORREO_TALLER, Turnstile) antes de publicar
- [x] Nosotros (historia, diferencias, garantía, galería oculta sin fotos),
      Preguntas frecuentes (4 temas con atajos, un solo FAQPage) y Contacto
      (tarjetas WhatsApp/Llamar/Cotizar, mapa, horario por día). Contenido en
      `lib/contenido/nosotros.ts` y `lib/contenido/preguntas.ts` (BORRADOR);
      horario por día en `horarioSemana` de `lib/datos.ts` (PENDIENTE confirmar).
- [x] SEO técnico: `app/sitemap.ts` (20 URLs), `app/robots.ts`, AutoRepair en
      Inicio y Contacto (`components/paginas/datos-taller.tsx`), Open Graph por
      página con `metadatosPagina()` de `lib/seo.ts` (toda página nueva debe usarla),
      imagen fija `public/og.png` e ícono provisorio (`app/icon.svg`,
      `app/apple-icon.png`). **Indexación solo en el dominio real:** `esDominioReal()`
      compara el host con `sitioUrl`; en workers.dev/localhost robots.txt bloquea
      todo y las páginas llevan noindex. Probar el dominio en dev con
      `__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS=transmisionesgava.cl npm run dev` y
      `curl -H "Host: transmisionesgava.cl"`.
- [ ] Al llegar el logo: rehacer `og.png`, `icon.svg` y `apple-icon.png`, y sumar
      `logo` a AutoRepair
- [ ] Publicación: dominio, secretos, Search Console, Perfil de Empresa en Google
