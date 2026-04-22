/**
 * Roles del dashboard (Supabase Auth `app_metadata.role`).
 * Configúralos en Supabase: Authentication → usuario → App metadata → role
 */
export type DashboardRole = "ADMIN" | "RECEPTION";

export function parseDashboardRole(
  appMetadata: Record<string, unknown> | null | undefined,
): DashboardRole | null {
  const r = appMetadata?.role;
  if (r === "ADMIN" || r === "RECEPTION") return r;
  return null;
}

export function isAdminRole(role: DashboardRole | null): boolean {
  return role === "ADMIN";
}
