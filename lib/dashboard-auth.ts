import { redirect } from "next/navigation";

import { parseDashboardRole, type DashboardRole } from "@/lib/roles";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type DashboardUser = {
  id: string;
  email: string;
  name: string;
  role: DashboardRole;
};

export async function requireDashboardUser(): Promise<DashboardUser> {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const role = parseDashboardRole(user.app_metadata);
  if (!role) {
    redirect("/login?error=missing_role");
  }

  const name =
    (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name) ||
    (typeof user.user_metadata?.name === "string" && user.user_metadata.name) ||
    user.email ||
    "Usuario";

  return {
    id: user.id,
    email: user.email ?? "",
    name,
    role,
  };
}

export async function requireAdminUser(): Promise<DashboardUser> {
  const user = await requireDashboardUser();
  if (user.role !== "ADMIN") {
    redirect("/dashboard");
  }
  return user;
}
