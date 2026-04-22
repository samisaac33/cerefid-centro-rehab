import Image from "next/image";

import type { ServiceTreatmentCategory } from "@/lib/site";

/** Quita el prefijo "1. " del copy para combinarlo con el badge numérico. */
function categoryLabel(raw: string): string {
  return raw.replace(/^\d+\.\s*/, "").trim();
}

export function ServiceTreatments({
  categories,
}: {
  categories: readonly ServiceTreatmentCategory[];
}) {
  return (
    <div className="mt-12 space-y-12 sm:mt-14 sm:space-y-14">
      {categories.map((category, categoryIndex) => {
        const items = category.items;
        const gridCols =
          items.length >= 6
            ? "grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-7"
            : "grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7";

        return (
          <section
            key={category.id}
            className="scroll-mt-24 rounded-3xl border border-slate-200/70 bg-gradient-to-b from-white via-slate-50/40 to-slate-50/20 p-6 shadow-[0_1px_0_0_rgb(148_163_184/0.08)] sm:scroll-mt-28 sm:p-8"
            aria-labelledby={`${category.id}-heading`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-600 text-sm font-bold tabular-nums text-white shadow-md shadow-teal-600/20"
                aria-hidden
              >
                {categoryIndex + 1}
              </span>
              <h2
                id={`${category.id}-heading`}
                className="min-w-0 flex-1 text-[0.95rem] font-bold leading-snug tracking-[0.06em] text-teal-900 sm:text-base"
              >
                {categoryLabel(category.title)}
              </h2>
            </div>

            <ul className={`mt-8 grid list-none p-0 ${gridCols}`}>
              {items.map((item) => {
                const hasImage = Boolean(item.imageUrl);

                return (
                  <li key={item.id} className="flex min-h-0">
                    <article
                      className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border bg-white transition duration-300 ease-out ${
                        hasImage
                          ? "border-slate-200/80 shadow-sm ring-1 ring-slate-100/80 hover:border-teal-200/90 hover:shadow-lg hover:shadow-teal-900/[0.06]"
                          : "border-slate-200/70 shadow-sm ring-1 ring-slate-50 hover:border-teal-200/80 hover:shadow-md hover:shadow-slate-200/50"
                      } `}
                    >
                      {hasImage && item.imageUrl ? (
                        <div className="relative aspect-[5/4] w-full overflow-hidden bg-slate-100 sm:aspect-[4/3]">
                          <Image
                            src={item.imageUrl}
                            alt={item.imageAlt ?? ""}
                            fill
                            className="object-cover object-center transition duration-500 ease-out group-hover:scale-[1.03]"
                            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 380px"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent opacity-60"
                            aria-hidden
                          />
                        </div>
                      ) : (
                        <div
                          className="relative flex h-16 items-center overflow-hidden bg-gradient-to-br from-teal-50 via-white to-slate-50 px-5"
                          aria-hidden
                        >
                          <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-teal-100/50" />
                          <div className="absolute -bottom-4 left-8 h-16 w-16 rounded-full bg-teal-200/25" />
                          <div className="relative h-1 w-12 rounded-full bg-teal-500" />
                        </div>
                      )}

                      <div
                        className={`flex flex-1 flex-col px-5 py-5 sm:px-6 sm:py-6 ${
                          !hasImage ? "border-l-[3px] border-l-teal-500/90 pl-[1.15rem]" : ""
                        }`}
                      >
                        <h3 className="text-base font-semibold leading-snug tracking-tight text-slate-900 sm:text-[1.05rem]">
                          {item.title}
                        </h3>
                        {item.subtitle ? (
                          <p className="mt-1.5 text-sm font-medium leading-snug text-teal-800">
                            {item.subtitle}
                          </p>
                        ) : null}
                        <p className="mt-3 text-[0.9375rem] leading-relaxed text-slate-600">
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
