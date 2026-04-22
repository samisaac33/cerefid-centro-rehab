import Link from "next/link";

import { primaryPhone, site } from "@/lib/site";

type Variant = "light" | "dark";

type PhoneLinkVisibility = "always" | "smAndUp";

export function CtaButtons({
  variant = "light",
  phoneLinkVisibility = "always",
  primaryCtaLabel = "Más información",
  primaryCtaLabelMobile,
}: {
  variant?: Variant;
  /** `smAndUp`: oculta el enlace de teléfono por debajo del breakpoint `sm` (p. ej. hero móvil). */
  phoneLinkVisibility?: PhoneLinkVisibility;
  /** Texto del primer botón (enlace a `/contacto`) en vista ≥ `sm`. */
  primaryCtaLabel?: string;
  /** Si se define, sustituye a `primaryCtaLabel` solo por debajo de `sm`. */
  primaryCtaLabelMobile?: string;
}) {
  const isDark = variant === "dark";
  const mainPhone = primaryPhone();
  const phoneDisplayClass =
    phoneLinkVisibility === "smAndUp" ? "hidden sm:inline-flex" : "inline-flex";

  const primaryLabel =
    primaryCtaLabelMobile !== undefined ? (
      <>
        <span className="sm:hidden">{primaryCtaLabelMobile}</span>
        <span className="hidden sm:inline">{primaryCtaLabel}</span>
      </>
    ) : (
      primaryCtaLabel
    );

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Link
        href="/contacto"
        className={
          isDark
            ? "inline-flex h-11 items-center justify-center rounded-lg bg-white px-5 text-sm font-semibold text-teal-900 shadow-sm transition hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            : "inline-flex h-11 items-center justify-center rounded-lg bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        }
      >
        {primaryLabel}
      </Link>
      <a
        href={`https://wa.me/${site.whatsapp}`}
        className={
          isDark
            ? "inline-flex h-11 items-center justify-center rounded-lg border border-white/80 bg-transparent px-5 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            : "inline-flex h-11 items-center justify-center rounded-lg border border-teal-700 bg-white px-5 text-sm font-semibold text-teal-900 transition hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
        }
        target="_blank"
        rel="noopener noreferrer"
      >
        Reservar Cita
      </a>
      <a
        href={`tel:${mainPhone.tel.replace(/\s/g, "")}`}
        className={
          isDark
            ? `${phoneDisplayClass} h-11 items-center justify-center rounded-lg px-2 text-sm font-semibold text-teal-100 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-3`
            : `${phoneDisplayClass} h-11 items-center justify-center rounded-lg px-2 text-sm font-semibold text-slate-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 sm:px-3`
        }
      >
        Llamar: {mainPhone.display}
      </a>
    </div>
  );
}
