import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";
import { runPendingReminders } from "@/lib/reminders";

export default async function RecordatoriosPage() {
  const [logs, upcoming] = await Promise.all([
    prisma.reminderLog.findMany({
      orderBy: { createdAt: "desc" },
      include: { appointment: { include: { patient: true } } },
      take: 100,
    }),
    prisma.appointment.findMany({
      where: { startsAt: { gte: new Date() }, status: { in: ["SCHEDULED", "CONFIRMED"] } },
      orderBy: { startsAt: "asc" },
      include: { patient: true },
      take: 30,
    }),
  ]);

  async function processNow() {
    "use server";
    await runPendingReminders();
    revalidatePath("/dashboard/recordatorios");
    revalidatePath("/dashboard");
  }

  async function resend(formData: FormData) {
    "use server";
    const appointmentId = String(formData.get("appointmentId") ?? "");
    if (!appointmentId) return;
    const appointment = await prisma.appointment.findUnique({
      where: { id: appointmentId },
      include: { patient: true },
    });
    if (!appointment) return;

    await prisma.reminderLog.create({
      data: {
        appointmentId: appointment.id,
        channel: "EMAIL",
        type: "manual",
        status: appointment.patient.email ? "PENDING" : "FAILED",
        scheduledFor: appointment.startsAt,
        errorMessage: appointment.patient.email ? null : "Paciente sin correo.",
      },
    });
    await runPendingReminders();
    revalidatePath("/dashboard/recordatorios");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Recordatorios por correo</h1>
        <p className="mt-1 text-sm text-slate-600">
          Envío automático de recordatorios 24h y 2h antes de la cita, con bitácora de resultados.
        </p>
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-slate-900">Procesamiento</h2>
          <form action={processNow}>
            <button type="submit" className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800">
              Ejecutar ahora
            </button>
          </form>
        </div>
      </section>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Próximas citas</h2>
        <div className="mt-4 space-y-3">
          {upcoming.map((item) => (
            <article key={item.id} className="rounded-lg border border-slate-200 p-4">
              <p className="font-semibold text-slate-900">{item.patient.fullName}</p>
              <p className="text-sm text-slate-600">{item.startsAt.toLocaleString("es-EC")}</p>
              <p className="text-xs text-slate-500">{item.patient.email ?? "Sin correo"}</p>
              <form action={resend} className="mt-2">
                <input type="hidden" name="appointmentId" value={item.id} />
                <button type="submit" className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50">
                  Reenviar recordatorio
                </button>
              </form>
            </article>
          ))}
        </div>
      </section>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Historial de envíos</h2>
        <div className="mt-4 space-y-2">
          {logs.map((log) => (
            <div key={log.id} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
              <p className="font-medium text-slate-900">
                {log.appointment.patient.fullName} · {log.type} · {log.status}
              </p>
              <p className="text-xs text-slate-500">{log.createdAt.toLocaleString("es-EC")}</p>
            </div>
          ))}
          {logs.length === 0 ? <p className="text-sm text-slate-500">No hay registros aún.</p> : null}
        </div>
      </section>
    </div>
  );
}
