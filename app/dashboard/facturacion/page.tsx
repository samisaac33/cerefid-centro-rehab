import { revalidatePath } from "next/cache";

import { centsToUsd } from "@/lib/currency";
import { requireAdminUser } from "@/lib/dashboard-auth";
import { prisma } from "@/lib/prisma";

export default async function FacturacionPage() {
  await requireAdminUser();

  const [patients, services, invoices] = await Promise.all([
    prisma.patient.findMany({ orderBy: { fullName: "asc" }, take: 200 }),
    prisma.serviceCatalog.findMany({ where: { isActive: true }, orderBy: { name: "asc" } }),
    prisma.invoice.findMany({
      orderBy: { issuedAt: "desc" },
      include: { patient: true, payments: true, items: true },
      take: 100,
    }),
  ]);

  async function createInvoice(formData: FormData) {
    "use server";
    await requireAdminUser();
    const patientId = String(formData.get("patientId") ?? "");
    const serviceId = String(formData.get("serviceId") ?? "");
    const quantity = Number(formData.get("quantity") ?? 1);
    const notes = String(formData.get("notes") ?? "").trim();
    if (!patientId || !serviceId || quantity < 1) return;

    const service = await prisma.serviceCatalog.findUnique({ where: { id: serviceId } });
    if (!service) return;
    const maxSequence = await prisma.invoice.aggregate({ _max: { sequence: true } });
    const sequence = (maxSequence._max.sequence ?? 0) + 1;

    const lineTotal = service.basePriceCents * quantity;
    await prisma.invoice.create({
      data: {
        sequence,
        patientId,
        subtotalCents: lineTotal,
        totalCents: lineTotal,
        notes: notes || null,
        items: {
          create: {
            serviceCatalogId: service.id,
            description: service.name,
            quantity,
            unitPriceCents: service.basePriceCents,
            lineTotalCents: lineTotal,
          },
        },
      },
    });
    revalidatePath("/dashboard/facturacion");
    revalidatePath("/dashboard");
  }

  async function addPayment(formData: FormData) {
    "use server";
    await requireAdminUser();
    const invoiceId = String(formData.get("invoiceId") ?? "");
    const amount = Number(formData.get("amount") ?? 0);
    const method = String(formData.get("method") ?? "") as "CASH" | "TRANSFER" | "CARD";
    if (!invoiceId || amount <= 0) return;

    const amountCents = Math.round(amount * 100);
    const invoice = await prisma.invoice.findUnique({
      where: { id: invoiceId },
      include: { payments: true },
    });
    if (!invoice) return;

    const paid = invoice.payments.reduce((sum, payment) => sum + payment.amountCents, 0) + amountCents;
    await prisma.payment.create({
      data: {
        invoiceId,
        amountCents,
        method,
      },
    });
    await prisma.invoice.update({
      where: { id: invoiceId },
      data: {
        status: paid >= invoice.totalCents ? "PAID" : "PARTIAL",
      },
    });

    revalidatePath("/dashboard/facturacion");
    revalidatePath("/dashboard");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Facturación interna</h1>
        <p className="mt-1 text-sm text-slate-600">Comprobantes, pagos y estado de cuenta.</p>
      </div>
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Emitir comprobante</h2>
        <form action={createInvoice} className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <select name="patientId" required className="h-11 rounded-lg border border-slate-300 px-3 text-sm">
            <option value="">Paciente</option>
            {patients.map((patient) => (
              <option key={patient.id} value={patient.id}>
                {patient.fullName}
              </option>
            ))}
          </select>
          <select name="serviceId" required className="h-11 rounded-lg border border-slate-300 px-3 text-sm">
            <option value="">Servicio</option>
            {services.map((service) => (
              <option key={service.id} value={service.id}>
                {service.name} - {centsToUsd(service.basePriceCents)}
              </option>
            ))}
          </select>
          <input name="quantity" type="number" min={1} defaultValue={1} className="h-11 rounded-lg border border-slate-300 px-3 text-sm" />
          <input name="notes" placeholder="Notas" className="h-11 rounded-lg border border-slate-300 px-3 text-sm" />
          <button type="submit" className="inline-flex h-11 items-center justify-center rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white hover:bg-teal-800 md:col-span-2 xl:col-span-4 xl:w-fit">
            Generar comprobante
          </button>
        </form>
      </section>
      <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        {invoices.map((invoice) => {
          const paid = invoice.payments.reduce((sum, payment) => sum + payment.amountCents, 0);
          const pending = Math.max(invoice.totalCents - paid, 0);
          return (
            <article key={invoice.id} className="rounded-lg border border-slate-200 p-4">
              <p className="font-semibold text-slate-900">
                #{invoice.sequence} · {invoice.patient.fullName}
              </p>
              <p className="text-sm text-slate-600">
                Total {centsToUsd(invoice.totalCents)} · Pendiente {centsToUsd(pending)}
              </p>
              <form action={addPayment} className="mt-3 flex flex-wrap items-center gap-2">
                <input type="hidden" name="invoiceId" value={invoice.id} />
                <input
                  name="amount"
                  type="number"
                  min={0.01}
                  step={0.01}
                  placeholder="Monto"
                  className="h-9 rounded-lg border border-slate-300 px-2 text-xs"
                />
                <select name="method" defaultValue="CASH" className="h-9 rounded-lg border border-slate-300 px-2 text-xs">
                  <option value="CASH">Efectivo</option>
                  <option value="TRANSFER">Transferencia</option>
                  <option value="CARD">Tarjeta</option>
                </select>
                <button type="submit" className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700">
                  Registrar pago
                </button>
              </form>
            </article>
          );
        })}
        {invoices.length === 0 ? <p className="text-sm text-slate-500">No hay comprobantes registrados.</p> : null}
      </section>
    </div>
  );
}
