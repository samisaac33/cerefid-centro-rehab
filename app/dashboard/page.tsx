import { prisma } from "@/lib/prisma";

export default async function DashboardHomePage() {
  const now = new Date();
  const dayStart = new Date(now);
  dayStart.setHours(0, 0, 0, 0);
  const dayEnd = new Date(now);
  dayEnd.setHours(23, 59, 59, 999);

  const [appointmentsToday, attendedToday, cancelledToday, pendingReminders, incomeToday] = await Promise.all([
    prisma.appointment.count({ where: { startsAt: { gte: dayStart, lte: dayEnd } } }),
    prisma.appointment.count({ where: { startsAt: { gte: dayStart, lte: dayEnd }, status: "ATTENDED" } }),
    prisma.appointment.count({ where: { startsAt: { gte: dayStart, lte: dayEnd }, status: "CANCELLED" } }),
    prisma.reminderLog.count({ where: { status: "PENDING" } }),
    prisma.payment.aggregate({
      where: { paidAt: { gte: dayStart, lte: dayEnd } },
      _sum: { amountCents: true },
    }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Resumen operativo</h1>
        <p className="mt-1 text-sm text-slate-600">Métricas de agenda y facturación para la jornada actual.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Citas hoy" value={String(appointmentsToday)} />
        <StatCard title="Asistencias hoy" value={String(attendedToday)} />
        <StatCard title="Canceladas hoy" value={String(cancelledToday)} />
        <StatCard title="Recordatorios pendientes" value={String(pendingReminders)} />
        <StatCard
          title="Ingresos hoy"
          value={`$${((incomeToday._sum.amountCents ?? 0) / 100).toFixed(2)}`}
        />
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
