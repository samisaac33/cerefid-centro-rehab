import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Teléfonos, dirección, horarios y formulario de contacto de ${site.name}.`,
  openGraph: {
    title: `Contacto · ${site.name}`,
    description: `Cómo llegar y cómo contactar con ${site.name}.`,
    url: `${site.url}/contacto`,
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phones.map((p) => p.tel).join(", "),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.streetAddress,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: "EC",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: site.address.geo.lat,
    longitude: site.address.geo.lng,
  },
  hasMap: site.address.googleMapsUrl,
};

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <SectionHeading
        eyebrow="Contacto"
        title="Estamos para ayudarte"
        description="Dirección, teléfonos y WhatsApp. También puedes escribirnos desde el formulario."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-12">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Datos de contacto</h2>
          <dl className="mt-4 space-y-4 text-sm text-slate-700">
            <div>
              <dt className="font-medium text-slate-900">Dirección</dt>
              <dd>{site.address.line}</dd>
            </div>
            <div>
              <dt className="font-medium text-slate-900">Teléfonos</dt>
              <dd className="space-y-1">
                {site.phones.map((p) => (
                  <div key={p.tel}>
                    <a
                      href={`tel:${p.tel.replace(/\s/g, "")}`}
                      className="text-teal-800 underline-offset-2 hover:underline"
                    >
                      {p.display}
                    </a>
                  </div>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-medium text-slate-900">WhatsApp</dt>
              <dd>
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  className="text-teal-800 underline-offset-2 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir chat
                </a>
              </dd>
            </div>
            {site.email ? (
              <div>
                <dt className="font-medium text-slate-900">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-teal-800 underline-offset-2 hover:underline"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            ) : null}
          </dl>

          <h2 className="mt-10 text-lg font-semibold text-slate-900">Ubicación</h2>
          <p className="mt-2 text-sm text-slate-600">
            Ubicación en Google Maps. Abre la app o el navegador para rutas y vista a pantalla completa.
          </p>
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm">
            <iframe
              title="Ubicación de CEREFID en Google Maps"
              src={site.address.mapsEmbedUrl}
              className="h-64 w-full sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={site.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-teal-700 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
            >
              Abrir en Google Maps
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
