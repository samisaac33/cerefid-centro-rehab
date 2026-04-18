import Link from "next/link";

import { site } from "@/lib/site";

const legal = [
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-slate-900">{site.name}</p>
            <p className="mt-2 text-sm text-slate-600">{site.address.line}</p>
            <p className="mt-1">
              <a
                href={site.address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-teal-800 underline-offset-2 hover:underline"
              >
                Abrir en Google Maps
              </a>
            </p>
            <p className="mt-2 break-words text-sm text-slate-600">
              {site.phones.map((p, i) => (
                <span key={p.tel}>
                  {i > 0 ? " · " : null}
                  <a
                    href={`tel:${p.tel.replace(/\s/g, "")}`}
                    className="font-medium text-teal-800 underline-offset-2 hover:underline"
                  >
                    {p.display}
                  </a>
                </span>
              ))}
              {site.email ? (
                <>
                  {" · "}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-medium text-teal-800 underline-offset-2 hover:underline"
                  >
                    {site.email}
                  </a>
                </>
              ) : null}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:items-end">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Información legal
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {legal.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-teal-800 underline-offset-2 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-xs text-slate-500">
          © {new Date().getFullYear()} {site.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
