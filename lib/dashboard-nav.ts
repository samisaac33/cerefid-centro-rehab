import type { DashboardRole } from "@/lib/roles";

export type DashboardNavLink = { href: string; label: string };

/**
 * Enlaces del sidebar / drawer móvil del dashboard, según rol.
 * Facturación y Configuración solo para ADMIN.
 */
export function getDashboardNavLinks(role: DashboardRole): DashboardNavLink[] {
  const core: DashboardNavLink[] = [
    { href: "/dashboard", label: "Resumen" },
    { href: "/dashboard/pacientes", label: "Pacientes" },
    { href: "/dashboard/citas", label: "Citas" },
  ];

  if (role === "ADMIN") {
    core.push({ href: "/dashboard/facturacion", label: "Facturación" });
  }

  core.push({ href: "/dashboard/recordatorios", label: "Recordatorios" });

  if (role === "ADMIN") {
    core.push({ href: "/dashboard/configuracion", label: "Configuración" });
  }

  return core;
}

/** Activo: Resumen solo en `/dashboard` exacto; el resto incluye subrutas. */
export function isDashboardLinkActive(pathname: string, href: string): boolean {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}
