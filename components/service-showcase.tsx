import Image from "next/image";

import type { ServiceShowcaseItem } from "@/lib/site";

export function ServiceShowcase({ items }: { items: readonly ServiceShowcaseItem[] }) {
  return (
    <ul className="mt-10 grid list-none gap-8 p-0 sm:grid-cols-2 lg:gap-10">
      {items.map((item, index) => {
        const isLastOddCentered =
          items.length % 2 === 1 && index === items.length - 1;
        return (
          <li
            key={item.id}
            className={
              isLastOddCentered
                ? "sm:col-span-2 flex justify-center sm:pt-2"
                : undefined
            }
          >
            <article
              className={
                isLastOddCentered
                  ? "group flex w-full max-w-md flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-100 transition hover:shadow-md lg:max-w-xl"
                  : "group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-100 transition hover:shadow-md"
              }
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  className="object-cover object-center transition duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium leading-snug text-teal-800">
                  {item.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
