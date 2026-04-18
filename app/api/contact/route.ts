import { NextResponse } from "next/server";

import { site } from "@/lib/site";

export const runtime = "nodejs";

const MAX = { name: 120, email: 254, phone: 40, message: 4000 } as const;

type Body = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
};

function isValidEmail(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

function validatePayload(body: Body) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const phone =
    typeof body.phone === "string" && body.phone.trim() !== ""
      ? body.phone.trim()
      : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > MAX.name) {
    return { error: "Nombre no válido." as const };
  }
  if (!isValidEmail(email) || email.length > MAX.email) {
    return { error: "Email no válido." as const };
  }
  if (phone && (!/^[\d\s+()-]{6,}$/.test(phone) || phone.length > MAX.phone)) {
    return { error: "Teléfono no válido." as const };
  }
  if (message.length < 10 || message.length > MAX.message) {
    return { error: "Mensaje no válido." as const };
  }

  return {
    data: { name, email, phone: phone || undefined, message },
  };
}

/**
 * Envío de contacto.
 *
 * Modo actual: placeholder (registro en consola del servidor).
 * Para email real con Resend, añade p. ej.:
 * - RESEND_API_KEY
 * - CONTACT_FROM_EMAIL (remitente verificado en Resend)
 * - CONTACT_TO_EMAIL (destino)
 *
 * Opcional: instalar `resend` y enviar desde aquí cuando exista RESEND_API_KEY.
 */
export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Cuerpo inválido." }, { status: 400 });
  }

  if (!json || typeof json !== "object") {
    return NextResponse.json({ ok: false, error: "Petición inválida." }, { status: 400 });
  }

  const result = validatePayload(json as Body);
  if ("error" in result && result.error) {
    return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
  }

  const { data } = result;

  if (process.env.NODE_ENV === "development") {
    console.info("[contact]", {
      to: site.email ?? "(sin email en site)",
      ...data,
    });
  } else {
    console.info("[contact] received", { email: data.email });
  }

  const hasResend = Boolean(process.env.RESEND_API_KEY);
  if (!hasResend) {
    return NextResponse.json({
      ok: true,
      mode: "placeholder" as const,
      message:
        "Mensaje registrado (modo demo). Configura RESEND_API_KEY para envío por email.",
    });
  }

  // Resend podría integrarse aquí sin cambiar el contrato JSON del cliente.
  return NextResponse.json({
    ok: true,
    mode: "email_pending" as const,
    message: "Clave Resend detectada; integra el envío en esta ruta cuando lo necesites.",
  });
}
