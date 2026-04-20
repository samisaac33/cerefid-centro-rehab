import { revalidatePath } from "next/cache";
import { addMinutes, subHours } from "date-fns";

import { prisma } from "@/lib/prisma";

export default async function CitasPage() {
  const lowerBound = subHours(new Date(), 24);
  const [patients, services, appointments] = await Promise.all([
    prisma.patient.findMany({ orderBy: { fullName: "asc" }, where: { isActive: true }, take: 200 }),
    prisma.serviceCatalog.findMany({ orderBy: { name: "asc" }, where: { isActive: true } }),
    prisma.appointment.findMany({
      orderBy: { startsAt: "asc" },
      include: { patient: true, serviceCatalog: true },
      where: { startsAt: { gte: lowerBound } },
      take: 100,
    }),
  ]);

  async function createAppointment(formData: FormData) {
    "use server";
    const patientId = String(formData.get("patientId") ?? "");
    const serviceCatalogIdRaw = String(formData.get("serviceCatalogId") ?? "");
    const professionalName = String(formData.get("professionalName") ?? "").trim();
    const startsAtRaw = String(formData.get("startsAt") ?? "");
    const durationMinutesRaw = Number(formData.get("durationMinutes") ?? 0);

    if (!patientId || !professionalName || !startsAtRaw || durationMinutesRaw < 15) return;
    const startsAt = new Date(startsAtRaw);
    const endsAt = addMinutes(startsAt, durationMinutesRaw);
    const serviceCatalogId = serviceCatalogIdRaw || null;

    const overlap = await prisma.appointment.findFirst({
      where: {
        professionalName,
        status: { not: "CANCELLED" },
        startsAt: { lt: endsAt },
        endsAt: { gt: startsAt },
      },
    });

    if (overlap) {
      throw new Error("Horario no disponible para ese profesional.");
    }

    await prisma.appointment.create({
      data: {
        patientId,
        serviceCatalogId,
        professionalName,
        startsAt,
        endsAt,
        status: "SCHEDULED",
      },
    });
    revalidatePath("/dashboard/citas");
  }

  async function updateStatus(formData: FormData) {
    "use server";
    const id = String(formData.get("id") ?? "");
    const status = String(formData.get("status") ?? "") as
      | "SCHEDULED"
      | "CONFIRMED"
      | "CANCELLED"
      | "ATTENDED"
      | "NO_SHOW";
    if (!id) return;
    await prisma.appointment.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/dashboard/citas");
    revalidatePath("/dashboard");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Agenda y citas</h1>
        <p className="mt-1 text-sm text-slate-600">Control de disponibilidad, estado y operación diaria.</p>
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Programar cita</h2>
        <form action={createAppointment} className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <select name="patientId" required className="h-11 rounded-lg border border-slate-300 px-3 text-sm">
            <option value="">Paciente</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullName}
              </option>
            ))}
          </select>
          <select name="serviceCatalogId" className="h-11 rounded-lg border border-slate-300 px-3 text-sm">
            <option value="">Servicio (opcional)</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <input
            name="professionalName"
            required
            placeholder="Profesional"
            className="h-11 rounded-lg border border-slate-300 px-3 text-sm"
          />
          <input
            name="startsAt"
            required
            type="datetime-local"
            className="h-11 rounded-lg border border-slate-300 px-3 text-sm"
          />
          <input
            name="durationMinutes"
            type="number"
            min={15}
            defaultValue={45}
            className="h-11 rounded-lg border border-slate-300 px-3 text-sm"
          />
          <button type="submit" className="inline-flex h-11 items-center justify-center rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800">
            Guardar cita
          </button>
        </form>
      </section>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Próximas citas</h2>
        <div className="mt-4 space-y-3">
          {appointments.map((appointment) => (
            <article key={appointment.id} className="rounded-lg border border-slate-200 p-4">
              <p className="font-semibold text-slate-900">
                {appointment.patient.fullName} · {appointment.professionalName}
              </p>
              <p className="text-sm text-slate-600">
                {appointment.serviceCatalog?.name ?? "Servicio libre"} ·{" "}
                {appointment.startsAt.toLocaleString("es-EC")}
              </p>
              <form action={updateStatus} className="mt-2 flex items-center gap-2">
                <input type="hidden" name="id" value={appointment.id} />
                <select
                  name="status"
                  defaultValue={appointment.status}
                  className="h-9 rounded-lg border border-slate-300 px-2 text-xs"
                >
                  <option value="SCHEDULED">Programada</option>
                  <option value="CONFIRMED">Confirmada</option>
                  <option value="CANCELLED">Cancelada</option>
                  <option value="ATTENDED">Asistió</option>
                  <option value="NO_SHOW">No asistió</option>
                </select>
                <button type="submit" className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700">
                  Actualizar
                </button>
              </form>
            </article>
          ))}
          {appointments.length === 0 ? <p className="text-sm text-slate-500">No hay citas registradas.</p> : null}
        </div>
      </section>
    </div>
  );
}
