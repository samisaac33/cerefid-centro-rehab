import Image from "next/image";
import Link from "next/link";
import { Montserrat } from "next/font/google";

import { site } from "@/lib/site";

import { SiteNav } from "./site-nav";

/** Tipografía cercana al wordmark impreso (sans geométrica en bloque). */
const brandWordmark = Montserrat({
  subsets: ["latin"],
  weight: ["600", "900"],
});

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label={`${site.name}, ${site.tagline}`}
          className={`group flex min-w-0 shrink items-center gap-2 sm:gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${brandWordmark.className}`}
        >
          <Image
            src="/logo-cerefid.png"
            alt=""
            width={2067}
            height={2564}
            className="h-10 w-auto shrink-0 object-contain object-left transition-opacity group-hover:opacity-90 sm:h-12"
            priority
            aria-hidden
          />
          <div className="flex min-w-0 flex-col gap-0.5">
            <p className="font-black leading-none tracking-tight text-[clamp(1.125rem,3.2vw,1.75rem)]">
              <span className="text-[#99c221]">CER</span>
              <span className="text-[#00a3b1]">EFID</span>
            </p>
            <div className="w-fit max-w-full bg-black px-1.5 py-0.5 sm:px-2 sm:py-1">
              <p className="text-[0.5rem] font-semibold uppercase leading-tight tracking-wide text-white sm:text-[0.5625rem] md:text-[0.625rem]">
                {site.tagline}
              </p>
            </div>
          </div>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
