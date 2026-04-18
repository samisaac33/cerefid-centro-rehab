import type { Service } from "@/lib/site";

export function ServiceCategories({ items }: { items: readonly Service[] }) {
  return (
    <section className="mt-20 border-t border-slate-200 pt-16" aria-labelledby="especialidades-lesion-heading">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-teal-800">Por tipo de lesión</p>
        <h2
          id="especialidades-lesion-heading"
          className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
        >
          Especialidades por tipo de lesión
        </h2>
        <p className="mt-3 text-slate-600">
          Clasificación orientativa de las áreas que atendemos. La valoración define el plan y las técnicas
          concretas.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
        {items.map((service) => (
          <article
            key={service.slug}
            id={service.slug}
            aria-labelledby={`${service.slug}-title`}
            className="scroll-mt-24 flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:scroll-mt-28 lg:p-7"
          >
            <h3
              id={`${service.slug}-title`}
              className="text-lg font-semibold tracking-tight text-slate-900 lg:text-xl"
            >
              {service.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{service.summary}</p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-500">
              Condiciones frecuentes
            </p>
            <ul className="mt-2 flex flex-wrap gap-2" role="list">
              {service.details.map((line) => (
                <li key={line}>
                  <span className="inline-flex rounded-full border border-teal-100 bg-teal-50/90 px-3 py-1 text-xs font-medium text-teal-900">
                    {line}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
