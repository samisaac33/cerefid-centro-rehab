import { requireDashboardUser } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export default async function DashboardHomePage() {
  const user = await requireDashboardUser();
  const isAdmin = user.role === "ADMIN";

  const now = new Date();
  const dayStart = new Date(now);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(now);
  dayEnd.setHours(23, 59, 59, 999);

  const range = { gte: dayStart, lte: dayEnd };

  const [appointmentsToday, attendedToday, cancelledToday, pendingReminders] = await Promise.all([
    prisma.appointment.count({ where: { startsAt: range } }),
    prisma.appointment.count({ where: { startsAt: range, status: "ATTENDED" } }),
    prisma.appointment.count({ where: { startsAt: range, status: "CANCELLED" } }),
    prisma.reminderLog.count({ where: { status: "PENDING" } }),
  ]);

  const incomeToday = isAdmin
    ? await prisma.payment.aggregate({
        where: { paidAt: range },
        _sum: { amountCents: true },
      })
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Resumen operativo</h1>
        <p className="mt-1 text-sm text-slate-600">
          {isAdmin
            ? "Métricas de agenda y facturación para la jornada actual."
            : "Métricas de agenda para la jornada actual."}
        </p>
      </div>
      <div
        className={`grid gap-4 md:grid-cols-2 ${isAdmin ? "xl:grid-cols-5" : "xl:grid-cols-4"}`}
      >
        <StatCard title="Citas hoy" value={String(appointmentsToday)} />
        <StatCard title="Asistencias hoy" value={String(attendedToday)} />
        <StatCard title="Canceladas hoy" value={String(cancelledToday)} />
        <StatCard title="Recordatorios pendientes" value={String(pendingReminders)} />
        {isAdmin && incomeToday ? (
          <StatCard
            title="Ingresos hoy"
            value={`$${((incomeToday._sum.amountCents ?? 0) / 100).toFixed(2)}`}
          />
        ) : null}
      </div>
    </div>
  );
}

function StatCard({ title, value }: Readonly<{ title: string; value: string }>) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    </article>
  );
}
