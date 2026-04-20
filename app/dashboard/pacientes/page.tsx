import { revalidatePath } from "next/cache";

import { prisma } from "@/lib/prisma";

type SearchParams = Promise<{ q?: string }>;

export default async function PacientesPage({
  searchParams,
}: Readonly<{
  searchParams: SearchParams;
}>) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();

  const patients = await prisma.patient.findMany({
    where: q
      ? {
          OR: [
            { fullName: { contains: q } },
            { phone: { contains: q } },
            { email: { contains: q } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { appointments: true, invoices: true } },
    },
    take: 50,
  });

  async function createPatient(formData: FormData) {
    "use server";
    const fullName = String(formData.get("fullName") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    if (fullName.length < 4 || phone.length < 6) return;

    await prisma.patient.create({
      data: {
        fullName,
        phone,
        email: email || null,
        notes: notes || null,
      },
    });
    revalidatePath("/dashboard/pacientes");
  }

  async function updatePatient(formData: FormData) {
    "use server";
    const id = String(formData.get("id") ?? "");
    const phone = String(formData.get("phone") ?? "").trim();
    const notes = String(formData.get("notes") ?? "").trim();
    if (!id || phone.length < 6) return;

    await prisma.patient.update({
      where: { id },
      data: { phone, notes: notes || null },
    });
    revalidatePath("/dashboard/pacientes");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Pacientes</h1>
        <p className="mt-1 text-sm text-slate-600">Registro y búsqueda rápida para recepción.</p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Nuevo paciente</h2>
        <form action={createPatient} className="mt-4 grid gap-3 md:grid-cols-2">
          <input name="fullName" required placeholder="Nombre completo" className="h-11 rounded-lg border border-slate-300 px-3 text-sm" />
          <input name="phone" required placeholder="Teléfono" className="h-11 rounded-lg border border-slate-300 px-3 text-sm" />
          <input name="email" placeholder="Correo (opcional)" className="h-11 rounded-lg border border-slate-300 px-3 text-sm" />
          <input name="notes" placeholder="Observaciones" className="h-11 rounded-lg border border-slate-300 px-3 text-sm" />
          <button type="submit" className="inline-flex h-11 items-center justify-center rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800 md:col-span-2 md:w-fit">
            Guardar paciente
          </button>
        </form>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <form className="mb-4">
          <input
            type="search"
            name="q"
            defaultValue={q}
            placeholder="Buscar por nombre, teléfono o email"
            className="h-11 w-full rounded-lg border border-slate-300 px-3 text-sm"
          />
        </form>
        <div className="space-y-3">
          {patients.map((patient) => (
            <form key={patient.id} action={updatePatient} className="rounded-lg border border-slate-200 p-4">
              <input type="hidden" name="id" value={patient.id} />
              <p className="font-semibold text-slate-900">{patient.fullName}</p>
              <p className="text-xs text-slate-500">
                Citas: {patient._count.appointments} · Comprobantes: {patient._count.invoices}
              </p>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                <input
                  name="phone"
                  defaultValue={patient.phone}
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
                />
                <input
                  name="notes"
                  defaultValue={patient.notes ?? ""}
                  placeholder="Notas"
                  className="h-10 rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <button type="submit" className="mt-3 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                Actualizar
              </button>
            </form>
          ))}
          {patients.length === 0 ? <p className="text-sm text-slate-500">No hay pacientes para mostrar.</p> : null}
        </div>
      </section>
    </div>
  );
}
