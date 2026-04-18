import type { Metadata } from "next";

import { ServiceCategories } from "@/components/service-categories";
import { SectionHeading } from "@/components/hero";
import { ServiceShowcase } from "@/components/service-showcase";
import { serviceShowcase, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Servicios y tratamientos",
  description: `Servicios de fisioterapia y rehabilitación en ${site.name}. Valoración personalizada y planes adaptados.`,
  openGraph: {
    title: `Servicios · ${site.name}`,
    description: `Tratamientos y líneas de trabajo en ${site.name}.`,
    images: [{ url: serviceShowcase[0]!.imageUrl, alt: serviceShowcase[0]!.imageAlt }],
  },
};

export default function ServiciosPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Servicios"
        title="Tratamientos y especialidades"
        description="Información orientativa. La valoración individual determina el plan más adecuado."
      />

      <section className="mt-14" aria-labelledby="servicios-imagenes-heading">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-wide text-teal-800">En el centro</p>
          <h2
            id="servicios-imagenes-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
          >
            Técnicas, equipamiento y espacios
          </h2>
          <p className="mt-3 text-slate-600">
            Un vistazo a cómo trabajamos la rehabilitación física con enfoque profesional y seguimiento
            personalizado.
          </p>
        </div>
        <ServiceShowcase items={serviceShowcase} />
      </section>

      <ServiceCategories items={services} />
    </div>
  );
}
