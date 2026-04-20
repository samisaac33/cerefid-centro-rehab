"use client";

import { Role } from "@prisma/client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const baseLinks = [
  { href: "/dashboard", label: "Resumen" },
  { href: "/dashboard/pacientes", label: "Pacientes" },
  { href: "/dashboard/citas", label: "Citas" },
  { href: "/dashboard/facturacion", label: "Facturación" },
  { href: "/dashboard/recordatorios", label: "Recordatorios" },
];

export function DashboardShell({
  role,
  children,
}: Readonly<{
  role: Role;
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const links = role === Role.ADMIN ? [...baseLinks, { href: "/dashboard/configuracion", label: "Configuración" }] : baseLinks;

  return (
    <div className="mx-auto flex w-full max-w-7xl gap-6 px-4 py-8 lg:px-8">
      <aside className="hidden w-64 shrink-0 rounded-xl border border-slate-200 bg-white p-4 lg:block">
        <p className="mb-3 text-sm font-semibold text-slate-700">Dashboard CEREFID</p>
        <nav className="space-y-1">
          {links.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`block rounded-lg px-3 py-2 text-sm transition ${
                  isActive ? "bg-teal-100 font-medium text-teal-900" : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
