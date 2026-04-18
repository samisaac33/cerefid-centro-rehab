import { site } from "@/lib/site";

function IconClock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M12 7v6l3 2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconEquipment({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8 10.5h8M8 14h5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCheck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20 6 9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-t border-slate-200 bg-gradient-to-b from-slate-50/90 via-white to-white"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-teal-800">
            Planifica tu visita
          </p>
          <h2
            id="trust-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Horarios y equipamiento
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
            Conoce nuestro horario y las tecnologías con las que complementamos tu rehabilitación.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-10">
          <div className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                <IconClock className="h-6 w-6" />
              </span>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Horario de atención
                </h3>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  Ajustamos la cita según disponibilidad y valoración.
                </p>
              </div>
            </div>
            <ul className="mt-6 space-y-2.5" role="list">
              {site.hours.map((row) => (
                <li
                  key={`${row.days}-${row.time}`}
                  className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="font-medium text-slate-900">{row.days}</span>
                  <span className="shrink-0 tabular-nums text-slate-700">{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm ring-1 ring-slate-100 sm:p-8">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-800">
                  <IconEquipment className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Servicios y equipamiento
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Tecnología y espacios para tu plan de recuperación.
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm font-medium text-slate-700">Contamos con:</p>
              <ul className="mt-3 flex flex-wrap gap-2" role="list">
                {site.trust.equipment.map((name) => (
                  <li key={name}>
                    <span className="inline-flex rounded-full border border-teal-100 bg-teal-50/90 px-3 py-1.5 text-xs font-medium text-teal-900 sm:text-sm">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-gradient-to-br from-white to-teal-50/30 p-6 shadow-sm ring-1 ring-teal-100/50 sm:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Compromiso
              </h3>
              <ul className="mt-4 space-y-3" role="list">
                {site.trust.commitments.map((line) => (
                  <li key={line} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
                      <IconCheck className="h-3.5 w-3.5" />
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
