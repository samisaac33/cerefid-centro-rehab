import type { Metadata } from "next";
import Link from "next/link";

import { CtaButtons } from "@/components/cta-buttons";
import { Hero, SectionHeading } from "@/components/hero";
import { ServiceCard } from "@/components/service-card";
import { TrustSection } from "@/components/trust-section";
import { services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Inicio",
  description: `${site.description} Información de servicios, equipo y contacto.`,
  openGraph: {
    title: `${site.name} · Inicio`,
    description: site.description,
    images: [{ url: site.heroImageUrl, alt: site.heroImageAlt }],
  },
};

const featured = services.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <Hero />

      <section
        aria-labelledby="services-heading"
        className="mx-auto max-w-5xl px-4 py-16 sm:px-6"
      >
        <SectionHeading
          id="services-heading"
          eyebrow="Servicios"
          title="Especialidades que atendemos"
          description="Lesiones deportivas, traumatológicas y neurológicas. En Servicios tienes el detalle de cada área."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <p className="mt-10 text-center">
          <Link
            href="/servicios"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
          >
            Ver todos los servicios
          </Link>
        </p>
      </section>

      <TrustSection />

      <section
        aria-labelledby="cta-heading"
        className="border-t border-slate-200 bg-teal-900 text-teal-50"
      >
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-14">
          <div>
            <h2 id="cta-heading" className="text-xl font-semibold sm:text-2xl">
              ¿Quieres valoración o tienes dudas?
            </h2>
            <p className="mt-2 max-w-xl text-teal-100">
              Escríbenos o llámanos. Te orientamos sobre el siguiente paso sin compromiso.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:items-end">
            <CtaButtons variant="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
