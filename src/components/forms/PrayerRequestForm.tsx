"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink, Heart, Loader2, ShieldCheck } from "lucide-react";
import { submitPrayerRequest, type PrayerFormState } from "@/features/prayer/actions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: PrayerFormState = { status: "idle" };

const prayerTopics = [
  "Salud",
  "Familia",
  "Trabajo / Provisión",
  "Paz interior",
  "Agradecimiento",
  "Otro",
] as const;

type PrayerTopic = (typeof prayerTopics)[number];

export function PrayerRequestForm() {
  const [state, formAction, pending] = useActionState(submitPrayerRequest, initialState);
  const [topic, setTopic] = useState<PrayerTopic>("Paz interior");
  const [anonymous, setAnonymous] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [messageText, setMessageText] = useState("");

  if (state.status === "success" || state.status === "whatsapp-ready") {
    const stored = state.status === "success";
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-4 rounded-3xl border border-[#4A6B5D]/20 bg-[#EEF3F0] p-8 text-center"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-[#FAF8F5] text-[#4A6B5D] shadow-sm">
          <CheckCircle2 className="size-9" aria-hidden />
        </span>
        <h2 className="font-serif text-3xl font-semibold text-[#1F2421]">
          {stored ? "Recibimos tu petición" : "Tu petición está lista"}
        </h2>
        <p className="max-w-md text-sm leading-7 text-[#525B56]">
          {stored
            ? "Tu petición quedó recibida de forma privada. Si también quieres compartirla por WhatsApp, revisa el mensaje y confirma el envío allí."
            : "Ábrela en WhatsApp para compartirla directamente con el equipo de oración del ministerio."}
        </p>

        {state.whatsappUrl && (
          <div className="mt-2 max-w-md space-y-3">
            <a
              href={state.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.35)] transition hover:bg-[#385448]"
            >
              Revisar y enviar por WhatsApp
              <ExternalLink className="size-4" aria-hidden />
            </a>
            <p className="text-xs leading-5 text-[#525B56]">
              WhatsApp abrirá con el mensaje preparado. Léelo y pulsa Enviar allí si deseas compartirlo.
            </p>
          </div>
        )}

        <Link
          href="/biblia"
          className="mt-2 text-xs font-semibold text-[#1B365D] underline underline-offset-4"
        >
          Leer un pasaje de paz en la Biblia RVR1960
        </Link>
      </div>
    );
  }

  const fieldErrors = state.status === "error" ? state.fieldErrors : undefined;
  const trimmedMessage = messageText.trim();
  const payloadRequest =
    trimmedMessage.length >= 10 ? `[Motivo: ${topic}]\n\n${trimmedMessage}` : trimmedMessage;

  return (
    <form action={formAction} className="space-y-6" noValidate>
      {/* Campo trampa anti-spam */}
      <div aria-hidden className="hidden">
        <label htmlFor="website">No llenar</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {/* Campo real enviado a submitPrayerRequest */}
      <input type="hidden" name="request" value={payloadRequest} />

      {/* Selección de motivo */}
      <div className="space-y-2.5">
        <p className="text-sm font-semibold text-[#1F2421]">¿Por qué área deseas que oremos?</p>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Motivo de oración">
          {prayerTopics.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setTopic(item)}
                className={`min-h-11 cursor-pointer rounded-full border px-4 text-xs font-semibold transition sm:text-sm ${active
                    ? "border-[#1B365D] bg-[#1B365D] text-[#FAF8F5] shadow-sm"
                    : "border-[#1B365D]/14 bg-[#F2EFE9] text-[#525B56] hover:bg-[#EEF3F0] hover:text-[#1B365D]"
                  }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Opción de envío anónimo */}
      <div className="rounded-2xl border border-[#4A6B5D]/18 bg-[#EEF3F0]/85 p-4">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(event) => {
              const checked = event.target.checked;
              setAnonymous(checked);
              if (checked) {
                setName("");
                setContact("");
              }
            }}
            className="mt-1 size-4 accent-[#4A6B5D]"
          />
          <div>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-[#1F2421]">
              <ShieldCheck className="size-4 text-[#4A6B5D]" aria-hidden />
              Enviar de forma anónima
            </span>
            <span className="mt-0.5 block text-xs leading-5 text-[#525B56]">
              Activa esta casilla si prefieres no dejar nombre ni datos de contacto. Igual oraremos con todo nuestro corazón.
            </span>
          </div>
        </label>
      </div>

      {!anonymous ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-[#1F2421]">
              Nombre (opcional)
            </Label>
            <Input
              id="name"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="given-name"
              maxLength={80}
              placeholder="Ej. María / Puedes dejarlo vacío"
              className="min-h-11 rounded-xl border-[#1B365D]/15 bg-[#FAF8F5]"
            />
            {fieldErrors?.name && <p className="text-xs font-medium text-destructive">{fieldErrors.name[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact" className="text-[#1F2421]">
              Correo o WhatsApp (opcional)
            </Label>
            <Input
              id="contact"
              name="contact"
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              maxLength={120}
              placeholder="Solo si deseas respuesta"
              aria-describedby="contact-help"
              className="min-h-11 rounded-xl border-[#1B365D]/15 bg-[#FAF8F5]"
            />
            <p id="contact-help" className="text-[11px] text-[#525B56]">
              Uso exclusivo para acompañarte si lo solicitas.
            </p>
            {fieldErrors?.contact && (
              <p className="text-xs font-medium text-destructive">{fieldErrors.contact[0]}</p>
            )}
          </div>
        </div>
      ) : (
        <>
          <input type="hidden" name="name" value="" />
          <input type="hidden" name="contact" value="" />
        </>
      )}

      <div className="space-y-2">
        <Label htmlFor="request-visible" className="text-[#1F2421]">
          Tu petición de oración *
        </Label>
        <Textarea
          id="request-visible"
          required
          minLength={10}
          maxLength={1900}
          rows={5}
          value={messageText}
          onChange={(event) => setMessageText(event.target.value)}
          placeholder="Escribe aquí lo que hay en tu corazón y cómo podemos orar contigo..."
          aria-invalid={Boolean(fieldErrors?.request)}
          aria-describedby={fieldErrors?.request ? "request-error" : "request-help"}
          className="rounded-2xl border-[#1B365D]/15 bg-[#FAF8F5] p-4 leading-7"
        />
        {!fieldErrors?.request && (
          <p id="request-help" className="text-xs text-[#525B56]">
            Comparte únicamente lo que te sientas cómodo/a expresando (mínimo 10 caracteres).
          </p>
        )}
        {fieldErrors?.request && (
          <p id="request-error" className="text-xs font-medium text-destructive">
            {fieldErrors.request[0]}
          </p>
        )}
      </div>

      {state.status === "error" && (
        <p role="alert" className="rounded-2xl border border-destructive/20 bg-destructive/8 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-[#525B56]">
          Tus datos permanecen privados y nunca se publican en el sitio.
        </p>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A6B5D] px-7 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.35)] transition hover:-translate-y-0.5 hover:bg-[#385448] disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Heart className="size-4 text-[#C88A36]" aria-hidden />}
          {pending ? "Enviando..." : "Enviar petición"}
        </button>
      </div>
    </form>
  );
}
