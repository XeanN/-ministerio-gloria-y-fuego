"use client";

import { useState } from "react";
import Image from "next/image";
import { Building2, Check, Copy, CreditCard, Globe2, MessageCircle, QrCode, Smartphone } from "lucide-react";
import { PendingNote } from "@/components/ui/pending-note";
import { siteConfig, whatsappLink } from "@/lib/site";
import { isRemoteImage } from "@/lib/media/r2-public-url";

type TabId = "nacional" | "internacional";

function CopyFieldButton({
  value,
  label,
  fallbackText = "Por confirmar",
}: {
  value: string | null;
  label: string;
  fallbackText?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  }

  if (!value) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-dashed border-[#1B365D]/18 bg-[#FAF8F5]/80 px-4 py-3">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-[#525B56] uppercase">{label}</p>
          <p className="mt-0.5 text-sm font-medium text-[#525B56]">{fallbackText}</p>
        </div>
        <span className="rounded-full bg-[#F2EFE9] px-3 py-1.5 text-xs font-semibold text-[#525B56]">
          Pendiente oficial
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#1B365D]/12 bg-[#FAF8F5] px-4 py-3">
      <div className="min-w-0">
        <p className="text-[11px] font-semibold tracking-wider text-[#4A6B5D] uppercase">{label}</p>
        <p className="mt-0.5 truncate font-mono text-sm font-semibold text-[#1F2421]">{value}</p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copiar ${label}`}
        className={`inline-flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition ${
          copied
            ? "bg-[#4A6B5D] text-[#FAF8F5]"
            : "bg-[#EEF3F0] text-[#1B365D] hover:bg-[#1B365D] hover:text-[#FAF8F5]"
        }`}
      >
        {copied ? (
          <>
            <Check className="size-3.5" aria-hidden />
            ¡Copiado!
          </>
        ) : (
          <>
            <Copy className="size-3.5" aria-hidden />
            Copiar número / CCI
          </>
        )}
      </button>
    </div>
  );
}

const suggestedUsdAmounts = [10, 25, 50, 100] as const;

export function DonationTabs({
  accounts = siteConfig.donationAccounts,
  qrImage = siteConfig.donationQrImage,
}: {
  accounts?: typeof siteConfig.donationAccounts;
  /** QR de Yape/Plin subido desde /admin/configuracion (o el de site.ts). */
  qrImage?: string | null;
}) {
  const [tab, setTab] = useState<TabId>("nacional");
  const [selectedUsd, setSelectedUsd] = useState<number>(25);

  const waConfirmHref = whatsappLink(
    "Hola, me gustaría colaborar voluntariamente con el Ministerio Gloria y Fuego. ¿Me podrían compartir los datos oficiales para ofrendar?",
  );
  const waInternationalHref = whatsappLink(
    `Hola, deseo realizar una ofrenda internacional voluntaria de $${selectedUsd} USD para el Ministerio Gloria y Fuego.`,
  );

  return (
    <div>
      {/* Selector interactivo de pestañas */}
      <div className="flex justify-center">
        <div
          role="tablist"
          aria-label="Tipo de colaboración voluntaria"
          className="inline-flex w-full max-w-xl flex-col gap-1.5 rounded-3xl border border-[#1B365D]/10 bg-[#F2EFE9] p-1.5 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)] sm:w-auto sm:flex-row sm:rounded-full"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "nacional"}
            onClick={() => setTab("nacional")}
            className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-200 ${
              tab === "nacional"
                ? "bg-[#1B365D] text-[#FAF8F5] shadow-[0_8px_24px_-10px_rgba(27,54,93,0.5)]"
                : "text-[#525B56] hover:text-[#1B365D]"
            }`}
          >
            <Smartphone className="size-4 text-[#C88A36]" aria-hidden />
            Perú (Ofrenda Nacional)
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === "internacional"}
            onClick={() => setTab("internacional")}
            className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-200 ${
              tab === "internacional"
                ? "bg-[#1B365D] text-[#FAF8F5] shadow-[0_8px_24px_-10px_rgba(27,54,93,0.5)]"
                : "text-[#525B56] hover:text-[#1B365D]"
            }`}
          >
            <Globe2 className="size-4 text-[#C88A36]" aria-hidden />
            Extranjero (Ofrenda Internacional)
          </button>
        </div>
      </div>

      {/* Contenido Nacional */}
      {tab === "nacional" ? (
        <div role="tabpanel" aria-label="Perú (Ofrenda Nacional)" className="mt-10 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Tarjeta Yape */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#1B365D]/10 bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#EEF3F0] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#4A6B5D]/12 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#385448] uppercase">
                    Billetera digital · PEN
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-[#4A6B5D] text-sm font-bold text-[#FAF8F5]">
                    Yape
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1F2421]">Yape oficial</h2>
                <p className="mt-1.5 text-sm leading-6 text-[#525B56]">
                  Envía tu ofrenda voluntaria en soles desde tu aplicación Yape escaneando el QR o copiando el número confirmado.
                </p>

                <div className="mt-5 flex justify-center rounded-2xl border border-[#1B365D]/10 bg-[#F2EFE9]/80 p-5">
                  {qrImage ? (
                    <Image
                      src={qrImage}
                      unoptimized={isRemoteImage(qrImage)}
                      alt="Código QR oficial para colaborar con Yape o Plin"
                      width={210}
                      height={210}
                      className="rounded-2xl"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="flex size-36 items-center justify-center rounded-2xl border-2 border-dashed border-[#C88A36]/55 bg-[#FAF8F5]">
                        <QrCode className="size-16 text-[#4A6B5D]/70" aria-hidden />
                      </div>
                      <p className="text-xs text-[#525B56]">QR oficial Yape pendiente de publicación</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <CopyFieldButton
                  value={accounts.yapeNumber}
                  label="Número Yape"
                  fallbackText="Número oficial pendiente de confirmar por el equipo"
                />
              </div>
            </article>

            {/* Tarjeta Plin */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#1B365D]/10 bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#E8EEF5] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#1B365D]/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#1B365D] uppercase">
                    Interoperabilidad · PEN
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-[#1B365D] text-sm font-bold text-[#FAF8F5]">
                    Plin
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1F2421]">Plin oficial</h2>
                <p className="mt-1.5 text-sm leading-6 text-[#525B56]">
                  Colabora al instante desde BBVA, Interbank, Scotiabank, BanBif o Caja Arequipa sin comisiones.
                </p>

                <div className="mt-5 rounded-2xl bg-[#F2EFE9] p-5">
                  <p className="text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">Titular oficial</p>
                  <p className="mt-1 font-serif text-lg font-medium text-[#1F2421]">
                    {accounts.holderName ?? "Ministerio Gloria y Fuego (titular por confirmar)"}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-[#525B56]">
                    Verificamos siempre que el nombre del titular coincida antes de confirmar cualquier transferencia.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                <CopyFieldButton
                  value={accounts.plinNumber}
                  label="Número Plin"
                  fallbackText="Número oficial pendiente de confirmar por el equipo"
                />
              </div>
            </article>
          </div>

          {/* Transferencias BCP / Interbank */}
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[#1B365D]/10 text-[#1B365D]">
                    <Building2 className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#1F2421]">BCP (Soles)</h3>
                    <p className="text-xs text-[#525B56]">Transferencia nacional o interbancaria</p>
                  </div>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <CopyFieldButton
                  value={accounts.bcpAccount}
                  label="Cuenta BCP"
                  fallbackText="Cuenta BCP pendiente de entrega oficial"
                />
                <CopyFieldButton
                  value={accounts.bcpCci}
                  label="CCI BCP"
                  fallbackText="CCI BCP pendiente de entrega oficial"
                />
              </div>
            </article>

            <article className="rounded-3xl border border-[#1B365D]/10 bg-[#FAF8F5] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-[#4A6B5D]/12 text-[#385448]">
                    <Building2 className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#1F2421]">Interbank (Soles)</h3>
                    <p className="text-xs text-[#525B56]">Transferencia directa o CCI</p>
                  </div>
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <CopyFieldButton
                  value={accounts.interbankAccount}
                  label="Cuenta Interbank"
                  fallbackText="Cuenta Interbank pendiente de entrega oficial"
                />
                <CopyFieldButton
                  value={accounts.interbankCci}
                  label="CCI Interbank"
                  fallbackText="CCI Interbank pendiente de entrega oficial"
                />
              </div>
            </article>
          </div>

          {(!accounts.yapeNumber || !accounts.bcpAccount) && (
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#C88A36]/25 bg-[#F2EFE9] p-6 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <PendingNote>
                  Para proteger a nuestra comunidad, nunca publicamos cuentas sin validación oficial. Si deseas ofrendar hoy mientras actualizamos los números en la web, escríbenos al WhatsApp oficial.
                </PendingNote>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {siteConfig.whatsappNumber && (
                  <CopyFieldButton value={`+${siteConfig.whatsappNumber}`} label="WhatsApp oficial" />
                )}
                {waConfirmHref && (
                  <a
                    href={waConfirmHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-[#4A6B5D] px-5 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#385448]"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    Consultar por WhatsApp
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Contenido Internacional */
        <div role="tabpanel" aria-label="Extranjero (Ofrenda Internacional)" className="mt-10 space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Tarjeta Internacional USD */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#1B365D]/10 bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#E8EEF5] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#1B365D]/10 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#1B365D] uppercase">
                    Crédito o débito · USD
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-[#1B365D] text-[#FAF8F5]">
                    <CreditCard className="size-5" aria-hidden />
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1F2421]">
                  Ofrenda con tarjeta desde el exterior
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#525B56]">
                  Si nos acompañas desde Estados Unidos, Europa u otro país, puedes sembrar voluntariamente en dólares americanos (USD).
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold tracking-wider text-[#4A6B5D] uppercase">
                    Monto de referencia (USD)
                  </p>
                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {suggestedUsdAmounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setSelectedUsd(amount)}
                        className={`min-h-11 cursor-pointer rounded-2xl border text-sm font-semibold transition ${
                          selectedUsd === amount
                            ? "border-[#1B365D] bg-[#1B365D] text-[#FAF8F5]"
                            : "border-[#1B365D]/15 bg-[#FAF8F5] text-[#1F2421] hover:bg-[#EEF3F0]"
                        }`}
                      >
                        ${amount}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {accounts.internationalCardUrl ? (
                  <a
                    href={accounts.internationalCardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                  >
                    <CreditCard className="size-4 text-[#C88A36]" aria-hidden />
                    Donar ${selectedUsd} USD con tarjeta
                  </a>
                ) : (
                  <>
                    <PendingNote>
                      La pasarela directa en USD se habilitará cuando el ministerio confirme el enlace oficial.
                    </PendingNote>
                    {waInternationalHref && (
                      <a
                        href={waInternationalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#284875]"
                      >
                        <MessageCircle className="size-4 text-[#C88A36]" aria-hidden />
                        Solicitar enlace oficial (${selectedUsd} USD)
                      </a>
                    )}
                  </>
                )}
              </div>
            </article>

            {/* PayPal USD */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#1B365D]/10 bg-gradient-to-br from-[#FAF8F5] via-[#FAF8F5] to-[#EEF3F0] p-7 shadow-[0_10px_40px_-15px_rgba(27,54,93,0.12)]">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#C88A36]/15 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#8A5A19] uppercase">
                    PayPal · USD
                  </span>
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-[#C88A36] text-[#FAF8F5]">
                    <Globe2 className="size-5" aria-hidden />
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#1F2421]">PayPal Internacional</h2>
                <p className="mt-2 text-sm leading-6 text-[#525B56]">
                  Una alternativa rápida y segura en dólares (USD) desde tu cuenta PayPal, sin compartir tus datos bancarios.
                </p>

                <ul className="mt-5 space-y-2 rounded-2xl bg-[#F2EFE9] p-4 text-xs leading-6 text-[#525B56]">
                  <li>• Moneda admitida: Dólares americanos (USD).</li>
                  <li>• Confirmación inmediata en tu correo electrónico.</li>
                  <li>• Cada aporte se destina íntegramente a sostener la casa de oración y su alcance.</li>
                </ul>
              </div>

              <div className="mt-6 space-y-3">
                {accounts.paypalUrl ? (
                  <a
                    href={accounts.paypalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
                  >
                    Continuar con PayPal (USD)
                  </a>
                ) : (
                  <>
                    <PendingNote>
                      El enlace oficial de PayPal se publicará aquí en cuanto sea vinculado por tesorería.
                    </PendingNote>
                    {waInternationalHref && (
                      <a
                        href={waInternationalHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C88A36] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#B07628]"
                      >
                        <MessageCircle className="size-4" aria-hidden />
                        Coordinar ofrenda por WhatsApp
                      </a>
                    )}
                  </>
                )}
              </div>
            </article>
          </div>
        </div>
      )}
    </div>
  );
}
