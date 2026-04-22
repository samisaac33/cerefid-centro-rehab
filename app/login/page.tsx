import { redirect } from "next/navigation";

import { LoginForm } from "@/components/login-form";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function LoginPage() {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-11rem)] w-full max-w-md items-center px-4 py-10">
      <div className="w-full rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Ingreso al dashboard</h1>
        <p className="mt-2 text-sm text-slate-600">
          Usa tu cuenta de administrador o recepción para acceder al sistema interno de CEREFID.
        </p>
        <LoginForm />
      </div>
    </div>
  );
}
