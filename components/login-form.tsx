"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { createBrowserSupabaseClient } from "@/lib/supabase/client";

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const router = useRouter();

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    const supabase = createBrowserSupabaseClient();
    const { error: signError } = await supabase.auth.signInWithPassword({ email, password });

    if (signError) {
      setError("Credenciales inválidas.");
      setLoading(false);
      return;
    }

    const redirectTo = searchParams.get("redirect") ?? "/dashboard";
    router.push(redirectTo.startsWith("/") ? redirectTo : "/dashboard");
    router.refresh();
  }

  const externalError = searchParams.get("error");
  const errorMessage =
    externalError === "missing_role"
      ? "Tu usuario no tiene rol asignado. Pide a un administrador que configure app_metadata.role (ADMIN o RECEPTION) en Supabase."
      : externalError;

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      {error || errorMessage ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {error ?? errorMessage}
        </p>
      ) : null}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-1 h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none ring-teal-700 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
        />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-medium text-slate-700">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="mt-1 h-11 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 outline-none ring-teal-700 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Ingresando..." : "Ingresar"}
      </button>
    </form>
  );
}
