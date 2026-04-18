import type { Metadata } from "next";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Información básica sobre protección de datos en el sitio web de ${site.name} (borrador).`,
  robots: { index: false, follow: false },
  openGraph: {
    title: `Privacidad · ${site.name}`,
    description: "Texto legal provisional. Sustituir por política revisada por asesoría.",
  },
};

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Política de privacidad (borrador)
      </h1>
      <p className="mt-4 text-sm text-slate-600">
        Este texto es un <strong className="font-medium text-slate-800">placeholder</strong>. Debe ser
        sustituido por una política adaptada a vuestro tratamiento de datos y revisada por asesoría
        legal cuando proceda.
      </p>

      <div className="mt-10 max-w-none space-y-8 text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">Responsable</h2>
          <p className="mt-3 leading-relaxed">
            {site.name} — {site.address.line}.{" "}
            {site.email ? (
              <>
                Contacto:{" "}
                <a
                  className="font-medium text-teal-800 underline-offset-2 hover:underline"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
                .
              </>
            ) : (
              <>
                Teléfonos:{" "}
                {site.phones.map((p, i) => (
                  <span key={p.tel}>
                    {i > 0 ? ", " : null}
                    <a
                      className="font-medium text-teal-800 underline-offset-2 hover:underline"
                      href={`tel:${p.tel.replace(/\s/g, "")}`}
                    >
                      {p.display}
                    </a>
                  </span>
                ))}
                .
              </>
            )}
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Finalidad</h2>
          <p className="mt-3 leading-relaxed">
            Gestionar las consultas recibidas a través del formulario de contacto o por correo electrónico,
            así como facilitar la información solicitada sobre servicios del centro.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Base legal</h2>
          <p className="mt-3 leading-relaxed">
            Interés legítimo y/o consentimiento del interesado según el caso (art. 6 RGPD). Ajustar según
            vuestra práctica real.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Conservación</h2>
          <p className="mt-3 leading-relaxed">
            Los datos se conservarán el tiempo necesario para atender la solicitud y los plazos legales
            aplicables.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Derechos</h2>
          <p className="mt-3 leading-relaxed">
            Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y
            portabilidad escribiendo a la dirección de contacto indicada.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Reclamaciones</h2>
          <p className="mt-3 leading-relaxed">
            Tienes derecho a presentar una reclamación ante la autoridad de control competente (en España,
            la AEPD).
          </p>
        </section>
      </div>
    </div>
  );
}
