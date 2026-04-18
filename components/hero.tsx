import Image from "next/image";

import { site } from "@/lib/site";

import { CtaButtons } from "./cta-buttons";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200"
    >
      <div className="absolute inset-0">
        <Image
          src={site.heroImageUrl}
          alt={site.heroImageAlt}
          fill
          priority
          className="object-cover object-[center_35%] sm:object-left"
          sizes="100vw"
        />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[min(70vh,32rem)] w-full max-w-6xl items-center justify-start px-4 py-10 sm:min-h-0 sm:items-stretch sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="w-full max-w-md rounded-2xl bg-white/92 p-5 shadow-sm ring-1 ring-slate-200/75 backdrop-blur-sm sm:max-w-lg sm:bg-white/90 sm:p-7 lg:p-8">
          <h1
            id="hero-heading"
            className="text-[clamp(1.625rem,4.8vw,2.25rem)] font-semibold leading-snug tracking-tight text-slate-900 sm:text-4xl"
          >
            Un plan de recuperación hecho para ti
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {site.description}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <CtaButtons />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow ? (
        <p className="text-sm font-medium uppercase tracking-wide text-teal-800">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-slate-600">{description}</p>
      ) : null}
    </div>
  );
}
