import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/hero";
import { site, team } from "@/lib/site";

export const metadata: Metadata = {
  title: "El centro y el equipo",
  description: `Conoce al equipo de ${site.name} y nuestro enfoque de rehabilitación basado en evidencia.`,
  openGraph: {
    title: `El centro · ${site.name}`,
    description: `Equipo y valores de ${site.name}.`,
    images: [{ url: site.centroFacadeImageUrl, alt: site.centroFacadeImageAlt }],
  },
};

export default function CentroPage() {
  return (
    <>
      <section
        aria-label="Instalaciones del centro CEREFID"
        className="relative w-full overflow-hidden border-b border-slate-200"
      >
        <div className="relative aspect-[4/3] w-full bg-slate-100 sm:aspect-[21/9]">
          <Image
            src={site.centroFacadeImageUrl}
            alt={site.centroFacadeImageAlt}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="El centro"
          title="Personal profesional, tecnología y un plan para ti"
          description={`${site.tagline}, en ${site.address.locality} (${site.address.region}, Ecuador). Llevamos ${site.yearsExperience} años de experiencia. Valoración individual y seguimiento cercano en cada fase de tu recuperación.`}
        />

        <div className="mt-12 mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-slate-600">
            Nos encontramos en {site.address.streetAddress}, en el corazón de {site.address.locality}. En{" "}
            {site.name} unimos criterio clínico, equipamiento moderno y un trato directo —forjado en más de tres décadas
            de práctica— para que avances con claridad: objetivos concretos, explicación del tratamiento y ajustes según
            tu evolución.
          </p>
        </div>

        <div className="mt-14">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:hidden">
            <Image
              src={site.centroOfficeImageUrlMobile}
              alt={site.centroOfficeImageAlt}
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
          </div>
          <div className="relative hidden aspect-[21/9] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:block">
            <Image
              src={site.centroOfficeImageUrl}
              alt={site.centroOfficeImageAlt}
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </div>

        <section className="mt-16" aria-labelledby="equipo-heading">
          <h2
            id="equipo-heading"
            className="text-center text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Equipo
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
            Fisioterapeutas colegiados, valoración personalizada y seguimiento en cada etapa.
          </p>
          <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            {team.map((member) => (
              <li
                key={member.name}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm"
              >
                <p className="font-semibold text-slate-900">{member.name}</p>
                <p className="mt-1 text-sm font-medium text-teal-800">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.bio}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className="mt-12 text-center">
          <Link
            href="/contacto"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          >
            Contactar
          </Link>
        </p>
      </div>
    </>
  );
}
