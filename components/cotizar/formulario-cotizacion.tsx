"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDownIcon, LoaderCircleIcon, TriangleAlertIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { IconoWhatsapp } from "@/components/sitio/icono-whatsapp";
import { enviarCotizacion } from "@/app/cotizar/acciones";
import {
  aniosDisponibles,
  type DatosCotizacion,
  esquemaCotizacion,
  opcionesMarca,
  opcionesServicio,
} from "@/lib/cotizacion/esquema";
import { enlaceWhatsapp } from "@/lib/datos";
import { cn } from "@/lib/utils";
import { Turnstile, type TurnstileRef } from "./turnstile";

// Campos más altos que el estándar de shadcn: cómodos para el pulgar en celular.
const claseCampo = "h-11 text-base md:text-base";
const claseSelect = cn(
  claseCampo,
  "w-full appearance-none rounded-lg border border-input bg-card pr-10 pl-3 outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
);

// Lista nativa: en celular abre el selector del sistema.
function SelectNativo({
  opciones,
  placeholder,
  ...props
}: React.ComponentProps<"select"> & {
  opciones: { valor: string; texto: string }[];
  placeholder: string;
}) {
  return (
    <div className="relative">
      <select className={claseSelect} {...props}>
        <option value="" disabled>
          {placeholder}
        </option>
        {opciones.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.texto}
          </option>
        ))}
      </select>
      <ChevronDownIcon
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  );
}

export function FormularioCotizacion({
  siteKey,
  servicioInicial = "",
  marcaInicial = "",
}: {
  siteKey: string;
  servicioInicial?: string;
  marcaInicial?: string;
}) {
  const router = useRouter();
  const [enviando, iniciarEnvio] = useTransition();
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);
  const [token, setToken] = useState("");
  const [trampa, setTrampa] = useState("");
  const turnstile = useRef<TurnstileRef>(null);

  const form = useForm<DatosCotizacion>({
    resolver: zodResolver(esquemaCotizacion),
    mode: "onTouched",
    defaultValues: {
      marca: marcaInicial,
      modelo: "",
      anio: "",
      kilometraje: "",
      servicio: servicioInicial,
      descripcion: "",
      nombre: "",
      telefono: "",
      correo: "",
    },
  });

  const anios = aniosDisponibles().map((a) => ({ valor: a, texto: a }));

  const alEnviar = form.handleSubmit((datos) => {
    setErrorEnvio(null);
    iniciarEnvio(async () => {
      const resultado = await enviarCotizacion(datos, token, trampa);
      if (resultado.ok) {
        router.push("/cotizar/gracias");
        return;
      }
      setErrorEnvio(resultado.mensaje);
      turnstile.current?.reiniciar(); // cada token sirve una sola vez
    });
  });

  // Campo de texto conectado a react-hook-form con su etiqueta y error.
  const campo = (
    nombre: keyof DatosCotizacion,
    etiqueta: string,
    props: React.ComponentProps<"input"> = {},
  ) => (
    <Controller
      name={nombre}
      control={form.control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={nombre}>{etiqueta}</FieldLabel>
          <Input
            {...field}
            {...props}
            id={nombre}
            aria-invalid={fieldState.invalid}
            className={claseCampo}
          />
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );

  const lista = (
    nombre: "marca" | "anio" | "servicio",
    etiqueta: string,
    opciones: { valor: string; texto: string }[],
    placeholder: string,
  ) => (
    <Controller
      name={nombre}
      control={form.control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={nombre}>{etiqueta}</FieldLabel>
          <SelectNativo
            {...field}
            id={nombre}
            aria-invalid={fieldState.invalid}
            opciones={opciones}
            placeholder={placeholder}
          />
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );

  return (
    <form onSubmit={alEnviar} noValidate className="flex flex-col gap-8">
      <FieldSet>
        <FieldLegend className="text-lg font-bold text-primary">1. Tu auto</FieldLegend>
        <FieldGroup className="grid gap-5 sm:grid-cols-2">
          {lista("marca", "Marca", opcionesMarca, "Elige la marca")}
          {campo("modelo", "Modelo", { placeholder: "Ej: Explorer", autoComplete: "off" })}
          {lista("anio", "Año", anios, "Elige el año")}
          {campo("kilometraje", "Kilometraje aproximado", {
            placeholder: "Ej: 85000",
            inputMode: "numeric",
            autoComplete: "off",
          })}
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend className="text-lg font-bold text-primary">2. Qué le pasa</FieldLegend>
        <FieldGroup className="gap-5">
          {lista("servicio", "¿Qué necesitas?", opcionesServicio, "Elige un servicio")}
          <Controller
            name="descripcion"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="descripcion">Cuéntanos qué le pasa a tu auto</FieldLabel>
                <Textarea
                  {...field}
                  id="descripcion"
                  rows={5}
                  aria-invalid={fieldState.invalid}
                  placeholder="Ej: Cuando pasa de segunda a tercera da un golpe, y a veces se prende una luz en el tablero."
                  className="min-h-32 text-base md:text-base"
                />
                <FieldDescription>Con tus palabras, no necesitas saber de mecánica.</FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>

      <FieldSet>
        <FieldLegend className="text-lg font-bold text-primary">3. Tus datos</FieldLegend>
        <FieldGroup className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            {campo("nombre", "Nombre", { autoComplete: "name", placeholder: "Tu nombre" })}
          </div>
          {campo("telefono", "Teléfono o WhatsApp", {
            type: "tel",
            inputMode: "tel",
            autoComplete: "tel",
            placeholder: "+56 9 1234 5678",
          })}
          {campo("correo", "Correo", {
            type: "email",
            inputMode: "email",
            autoComplete: "email",
            placeholder: "nombre@gmail.com",
          })}
        </FieldGroup>
      </FieldSet>

      {/* Honeypot: invisible para personas; los bots suelen llenarlo. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label htmlFor="sitio_web">No llenar este campo</label>
        <input
          id="sitio_web"
          name="sitio_web"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trampa}
          onChange={(e) => setTrampa(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-4">
        <Turnstile ref={turnstile} siteKey={siteKey} onToken={setToken} />

        {errorEnvio && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-destacado/30 bg-destacado/5 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="flex gap-2 text-destacado">
              <TriangleAlertIcon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              {errorEnvio}
            </p>
            <a
              href={enlaceWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "whatsapp" }), "h-10 shrink-0 px-4")}
            >
              <IconoWhatsapp className="size-4" />
              WhatsApp
            </a>
          </div>
        )}

        <Button
          type="submit"
          variant="cotizar"
          size="lg"
          disabled={enviando || !token}
          className="h-12 w-full text-base sm:w-fit sm:px-8"
        >
          {enviando ? (
            <>
              <LoaderCircleIcon className="size-5 animate-spin" aria-hidden="true" />
              Enviando…
            </>
          ) : (
            "Enviar solicitud"
          )}
        </Button>
        {!token && !enviando && (
          <p className="text-sm text-muted-foreground">
            Verificando que no eres un robot… el botón se activa en unos segundos.
          </p>
        )}
      </div>
    </form>
  );
}
