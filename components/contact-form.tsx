"use client";

import { useState } from "react";

import { site } from "@/lib/site";

type FieldErrors = Partial<Record<"name" | "email" | "phone" | "message" | "privacy", string>>;

function validate(
  data: FormData,
): { values: Record<string, string>; errors: FieldErrors } | { values: null; errors: FieldErrors } {
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const privacy = data.get("privacy") === "on" || data.get("privacy") === "true";

  const errors: FieldErrors = {};
  if (name.length < 2) errors.name = "Indica al menos 2 caracteres.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Introduce un email válido.";
  if (phone && !/^[\d\s+()-]{6,}$/.test(phone))
    errors.phone = "Revisa el formato del teléfono.";
  if (message.length < 10) errors.message = "Escribe un mensaje de al menos 10 caracteres.";
  if (!privacy) errors.privacy = "Debes aceptar la política de privacidad.";

  if (Object.keys(errors).length > 0) {
    return { values: null, errors };
  }

  return {
    values: { name, email, phone, message },
    errors: {},
  };
}

export function ContactForm() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const result = validate(data);

    if (!result.values) {
      setErrors(result.errors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setServerMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.values),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

      if (!res.ok || !json.ok) {
        setStatus("error");
        setServerMessage(json.error ?? "No se pudo enviar. Inténtalo de nuevo más tarde.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setServerMessage("Error de red. Comprueba tu conexión e inténtalo de nuevo.");
    }
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Enviar mensaje</h2>
      <p className="mt-1 text-sm text-slate-600">
        {site.email ? (
          <>
            Responderemos lo antes posible a{" "}
            <a
              className="font-medium text-teal-800 underline-offset-2 hover:underline"
              href={`mailto:${site.email}`}
            >
              {site.email}
            </a>
            .
          </>
        ) : (
          <>
            Te responderemos lo antes posible. También puedes llamarnos o escribir por WhatsApp desde la
            columna de contacto.
          </>
        )}
      </p>

      {status === "success" ? (
        <p
          className="mt-6 rounded-lg border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900"
          role="status"
        >
          Mensaje enviado correctamente. Te contactaremos pronto.
        </p>
      ) : null}

      {status === "error" && serverMessage ? (
        <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
          {serverMessage}
        </p>
      ) : null}

      <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-800">
            Nombre y apellidos <span className="text-red-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 shadow-sm outline-none ring-teal-700 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 sm:text-sm"
          />
          {errors.name ? (
            <p id="name-error" className="mt-1 text-sm text-red-700">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-800">
            Email <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 shadow-sm outline-none ring-teal-700 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 sm:text-sm"
          />
          {errors.email ? (
            <p id="email-error" className="mt-1 text-sm text-red-700">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-800">
            Teléfono (opcional)
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 shadow-sm outline-none ring-teal-700 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 sm:text-sm"
          />
          {errors.phone ? (
            <p id="phone-error" className="mt-1 text-sm text-red-700">
              {errors.phone}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-slate-800">
            Mensaje <span className="text-red-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            className="mt-1 min-h-[8.5rem] w-full rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 shadow-sm outline-none ring-teal-700 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 sm:min-h-0 sm:text-sm"
          />
          {errors.message ? (
            <p id="message-error" className="mt-1 text-sm text-red-700">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex items-start gap-3">
          <input
            id="privacy"
            name="privacy"
            type="checkbox"
            required
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-teal-700 focus:ring-teal-600 sm:mt-1 sm:h-4 sm:w-4"
            aria-invalid={errors.privacy ? true : undefined}
            aria-describedby={errors.privacy ? "privacy-error" : "privacy-hint"}
          />
          <div>
            <label htmlFor="privacy" className="text-sm text-slate-700" id="privacy-hint">
              He leído la{" "}
              <a href="/privacidad" className="font-medium text-teal-800 underline-offset-2 hover:underline">
                información básica sobre protección de datos
              </a>
              . <span className="text-red-600">*</span>
            </label>
            {errors.privacy ? (
              <p id="privacy-error" className="mt-1 text-sm text-red-700">
                {errors.privacy}
              </p>
            ) : null}
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Enviando…" : "Enviar mensaje"}
        </button>
      </form>
    </div>
  );
}
