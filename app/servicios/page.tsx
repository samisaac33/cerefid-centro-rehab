import type { Metadata } from "next";

import { ServiceCategories } from "@/components/service-categories";
import { SectionHeading } from "@/components/hero";
import { ServiceTreatments } from "@/components/service-treatments";
import { serviceTreatmentCategories, services, site } from "@/lib/site";

const ogTreatment = serviceTreatmentCategories[0]!.items[0]!;

export const metadata: Metadata = {
  title: "Servicios y tratamientos",
  description: `Servicios de fisioterapia y rehabilitación en ${site.name}. Valoración personalizada y planes adaptados.`,
  openGraph: {
    title: `Servicios · ${site.name}`,
    description: `Tratamientos y líneas de trabajo en ${site.name}.`,
    images: ogTreatment.imageUrl
      ? [{ url: ogTreatment.imageUrl, alt: ogTreatment.imageAlt ?? ogTreatment.title }]
      : undefined,
  },
};

export default function ServiciosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <section aria-labelledby="servicios-intro">
        <SectionHeading
          id="servicios-intro"
          eyebrow="Servicios"
          title="Tratamientos, técnicas y equipamiento"
          description="Terapias manuales, físicas y tecnología de apoyo. Información orientativa: la valoración individual define el plan más adecuado en cada caso."
        />

        <div className="mt-12 sm:mt-14">
          <ServiceTreatments categories={serviceTreatmentCategories} />
        </div>
      </section>

      <ServiceCategories items={services} />
    </div>
  );
}
