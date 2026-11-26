"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";

const subjects = ["Primera visita", "Información general", "Voluntariado / Servicio", "Otro"] as const;

export function ContactMessageForm({ whatsappNumber }: { whatsappNumber: string | null }) {
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState("");

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const contact = String(form.get("contact") ?? "").trim();
    const subject = String(form.get("subject") ?? subjects[0]);
    const body = String(form.get("message") ?? "").trim();
    if (!name) {
      setValidationError("Escribe tu nombre para que podamos saludarte.");
      return;
    }
    if (body.length < 10) {
      setValidationError("Cuéntanos un poco más en tu mensaje (mínimo 10 caracteres).");
      return;
    }
    if (!whatsappNumber) {
      setValidationError("El canal directo no está disponible ahora. Puedes escribirnos desde nuestras redes sociales.");
      return;
    }
    const whatsappText = [
      "Hola, Ministerio Gloria y Fuego.",
      `Asunto: ${subject}`,
      `Nombre: ${name}`,
      contact ? `Contacto para responderme: ${contact}` : "",
      "",
      body,
    ].filter(Boolean).join("\n");
    const url = new URL(`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`);
    url.searchParams.set("text", whatsappText);
    setPreparedUrl(url.toString());
    setValidationError("");
    setMessage("Tu mensaje quedó preparado. Se compartirá solo cuando lo confirmes en WhatsApp.");
  }

  if (preparedUrl) {
    return (
      <div role="status" className="rounded-3xl border border-[#4A6B5D]/15 bg-[#EEF3F0] p-7 text-center sm:p-9">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#FAF8F5] text-[#4A6B5D]"><CheckCircle2 className="size-8" aria-hidden="true" /></span>
        <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1B365D]">Tu mensaje está listo</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-[#525B56]">{message}</p>
        <a href={preparedUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#4A6B5D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]">
          Abrir WhatsApp y enviar <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
        <button type="button" onClick={() => { setPreparedUrl(null); setMessage(""); }} className="mx-auto mt-4 flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-semibold text-[#1B365D] underline underline-offset-4">Editar mensaje</button>
      </div>
    );
  }

  return (
    <form onSubmit={prepareMessage} noValidate className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-semibold text-[#1F2421]">Nombre
          <input name="name" required maxLength={100} autoComplete="name" aria-invalid={validationError.startsWith("Escribe tu nombre")} onChange={() => setValidationError("")} className="min-h-12 w-full rounded-xl border border-[#1B365D]/15 bg-[#FAF8F5] px-4 font-normal outline-none transition placeholder:text-[#525B56]/70 focus-visible:ring-2 focus-visible:ring-[#4A6B5D]" placeholder="¿Cómo te llamas?" />
        </label>
        <label className="space-y-2 text-sm font-semibold text-[#1F2421]">Correo o WhatsApp <span className="font-normal text-[#525B56]">(opcional)</span>
          <input name="contact" maxLength={120} autoComplete="email" className="min-h-12 w-full rounded-xl border border-[#1B365D]/15 bg-[#FAF8F5] px-4 font-normal outline-none transition placeholder:text-[#525B56]/70 focus-visible:ring-2 focus-visible:ring-[#4A6B5D]" placeholder="Solo si deseas respuesta" />
        </label>
      </div>

      <label className="block space-y-2 text-sm font-semibold text-[#1F2421]">Asunto
        <select name="subject" defaultValue={subjects[0]} className="min-h-12 w-full rounded-xl border border-[#1B365D]/15 bg-[#FAF8F5] px-4 font-normal outline-none transition focus-visible:ring-2 focus-visible:ring-[#4A6B5D]">
          {subjects.map((subject) => <option key={subject} value={subject}>{subject}</option>)}
        </select>
      </label>

      <label className="block space-y-2 text-sm font-semibold text-[#1F2421]">Mensaje
        <textarea name="message" required minLength={10} maxLength={1500} rows={5} aria-invalid={validationError.startsWith("Cuéntanos")} onChange={() => setValidationError("")} className="w-full resize-y rounded-2xl border border-[#1B365D]/15 bg-[#FAF8F5] p-4 font-normal leading-7 outline-none transition placeholder:text-[#525B56]/70 focus-visible:ring-2 focus-visible:ring-[#4A6B5D]" placeholder="Cuéntanos cómo podemos ayudarte." />
      </label>

      {validationError && <p role="alert" className="rounded-2xl border border-[#C88A36]/25 bg-[#C88A36]/10 px-4 py-3 text-sm leading-6 text-[#1B365D]">{validationError}</p>}
      {message && <p role="alert" className="rounded-2xl bg-[#F2EFE9] px-4 py-3 text-sm leading-6 text-[#1B365D]">{message}</p>}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-xs leading-5 text-[#525B56]">El formulario prepara un mensaje para WhatsApp; tú decides si lo envías allí.</p>
        <button type="submit" className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4A6B5D] px-7 text-sm font-semibold text-[#FAF8F5] shadow-[0_12px_30px_-12px_rgba(27,54,93,0.3)] transition hover:-translate-y-0.5 hover:bg-[#385448]">
          <MessageCircle className="size-4 text-[#C88A36]" aria-hidden="true" />Preparar mensaje
        </button>
      </div>
    </form>
  );
}
