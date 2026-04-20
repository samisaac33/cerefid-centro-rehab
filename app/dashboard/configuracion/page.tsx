import { revalidatePath } from "next/cache";

import { requireAdminUser } from "@/lib/dashboard-auth";
import { centsToUsd } from "@/lib/currency";
import { prisma } from "@/lib/prisma";

export default async function ConfiguracionPage() {
  await requireAdminUser();

  const services = await prisma.serviceCatalog.findMany({
    orderBy: { name: "asc" },
  });

  async function createService(formData: FormData) {
    "use server";
    await requireAdminUser();
    const name = String(formData.get("name") ?? "").trim();
    const durationMinutes = Number(formData.get("durationMinutes") ?? 0);
    const basePrice = Number(formData.get("basePrice") ?? 0);
    if (!name || durationMinutes < 15 || basePrice <= 0) return;

    await prisma.serviceCatalog.create({
      data: {
        name,
        durationMinutes,
        basePriceCents: Math.round(basePrice * 100),
      },
    });
    revalidatePath("/dashboard/configuracion");
    revalidatePath("/dashboard/facturacion");
    revalidatePath("/dashboard/citas");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Configuración</h1>
        <p className="mt-1 text-sm text-slate-600">Parámetros operativos del dashboard (solo administrador).</p>
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Catálogo de servicios</h2>
        <form action={createService} className="mt-4 grid gap-3 md:grid-cols-3">
          <input name="name" placeholder="Nombre del servicio" required className="h-11 rounded-lg border border-slate-300 px-3 text-sm" />
          <input
            name="durationMinutes"
            type="number"
            min={15}
            defaultValue={45}
            className="h-11 rounded-lg border border-slate-300 px-3 text-sm"
          />
          <input
            name="basePrice"
            type="number"
            min={1}
            step={0.01}
            placeholder="Tarifa USD"
            className="h-11 rounded-lg border border-slate-300 px-3 text-sm"
          />
          <button type="submit" className="inline-flex h-11 items-center justify-center rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800 md:col-span-3 md:w-fit">
            Agregar servicio
          </button>
        </form>
        <div className="mt-5 space-y-2">
          {services.map((service) => (
            <p key={service.id} className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700">
              {service.name} · {service.durationMinutes} min · {centsToUsd(service.basePriceCents)}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
