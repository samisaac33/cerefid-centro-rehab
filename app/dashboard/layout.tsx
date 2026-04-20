import { DashboardShell } from "@/components/dashboard-shell";
import { LogoutButton } from "@/components/logout-button";
import { requireDashboardUser } from "@/lib/dashboard-auth";

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await requireDashboardUser();

  return (
    <div className="min-h-[calc(100vh-11rem)]">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <div>
            <p className="text-sm text-slate-500">Sesión activa</p>
            <p className="text-sm font-semibold text-slate-900">
              {user.name} ({user.role === "ADMIN" ? "Administrador" : "Recepción"})
            </p>
          </div>
          <LogoutButton />
        </div>
      </div>
      <DashboardShell role={user.role}>{children}</DashboardShell>
    </div>
  );
}
