import type { Metadata } from "next";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos de uso",
  description: `Condiciones generales de uso del sitio web de ${site.name} (borrador).`,
  robots: { index: false, follow: false },
  openGraph: {
    title: `Términos · ${site.name}`,
    description: "Texto legal provisional. Sustituir por términos revisados por asesoría.",
  },
};

export default function TerminosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        Términos de uso (borrador)
      </h1>
      <p className="mt-4 text-sm text-slate-600">
        Este texto es un <strong className="font-medium text-slate-800">placeholder</strong>. Sustituir
        por condiciones definitivas acordes a vuestra actividad.
      </p>

      <div className="mt-10 max-w-none space-y-8 text-slate-700">
        <section>
          <h2 className="text-xl font-semibold text-slate-900">Objeto</h2>
          <p className="mt-3 leading-relaxed">
            El sitio web de {site.name} tiene carácter informativo sobre servicios, ubicación y medios de
            contacto. No sustituye la valoración médica o fisioterapéutica presencial.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Propiedad intelectual</h2>
          <p className="mt-3 leading-relaxed">
            Los contenidos (textos, imágenes, marca) están protegidos. Queda prohibida su reproducción sin
            autorización, salvo lo permitido por la ley.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Limitación de responsabilidad</h2>
          <p className="mt-3 leading-relaxed">
            La información se ofrece de buena fe; no se garantiza que esté libre de errores omisión. El
            uso del sitio es bajo responsabilidad del usuario.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Enlaces</h2>
          <p className="mt-3 leading-relaxed">
            Los enlaces a sitios externos se ofrecen como referencia. {site.name} no se hace responsable del
            contenido de terceros.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900">Legislación</h2>
          <p className="mt-3 leading-relaxed">
            Para conflictos, se aplicará la legislación española y los tribunales del domicilio social del
            titular del sitio, salvo normas imperativas en contrario.
          </p>
        </section>
      </div>
    </div>
  );
}
