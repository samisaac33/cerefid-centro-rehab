import Image from "next/image";

import { site } from "@/lib/site";

import { CtaButtons } from "./cta-buttons";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200"
    >
      {/* Móvil: imagen 4:5 completa (sin recorte con cover) */}
      <div className="relative aspect-[4/5] w-full bg-slate-100 sm:hidden">
        <Image
          src={site.heroImageUrlMobile}
          alt={site.heroImageAlt}
          fill
          priority
          className="object-contain object-center"
          sizes="100vw"
        />
      </div>
      {/* Desktop: fondo cover como antes */}
      <div className="pointer-events-none absolute inset-0 hidden sm:block">
        <Image
          src={site.heroImageUrl}
          alt={site.heroImageAlt}
          fill
          priority
          className="object-cover object-[center_35%] sm:object-left"
          sizes="100vw"
        />
      </div>
      <div className="absolute inset-0 z-10 mx-auto flex w-full max-w-6xl max-sm:items-end max-sm:pb-5 max-sm:pt-5 justify-start px-4 py-8 sm:relative sm:inset-auto sm:min-h-0 sm:items-stretch sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="w-full max-w-md rounded-2xl bg-white/58 p-4 shadow-none ring-1 ring-white/50 backdrop-blur-none sm:max-w-lg sm:bg-white/90 sm:p-7 sm:shadow-sm sm:ring-slate-200/75 sm:backdrop-blur-sm lg:p-8">
          <h1
            id="hero-heading"
            className="max-sm:[text-shadow:0_1px_0_rgb(255_255_255/0.9)] text-[clamp(1.625rem,4.8vw,2.25rem)] font-semibold leading-snug tracking-tight text-slate-900 sm:text-4xl"
          >
            Un plan de recuperación hecho para ti
          </h1>
          <p className="mt-4 hidden text-base leading-relaxed text-slate-600 sm:block sm:text-lg">
            {site.description}
          </p>
          <div className="mt-5 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <CtaButtons
              phoneLinkVisibility="smAndUp"
              primaryCtaLabelMobile="Ubicación"
            />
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
