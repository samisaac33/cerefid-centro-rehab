"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { getDashboardNavLinks, isDashboardLinkActive } from "@/lib/dashboard-nav";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { parseDashboardRole, type DashboardRole } from "@/lib/roles";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/centro", label: "El centro" },
  { href: "/contacto", label: "Contacto" },
] as const;

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-3.5 w-5" aria-hidden>
      <span
        className={`absolute left-0 top-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-200 ${
          open ? "translate-y-1.5 rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-1.5 block h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />
      <span
        className={`absolute left-0 top-3 block h-0.5 w-full rounded-full bg-current transition-transform duration-200 ${
          open ? "-translate-y-1.5 -rotate-45" : ""
        }`}
      />
    </span>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const isDashboard = pathname.startsWith("/dashboard");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [dashboardRole, setDashboardRole] = useState<DashboardRole | null>(null);
  const panelId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isDashboard) {
      setDashboardRole(null);
      return;
    }
    let cancelled = false;
    void createBrowserSupabaseClient()
      .auth.getUser()
      .then(({ data: { user } }) => {
        if (cancelled) return;
        setDashboardRole(parseDashboardRole(user?.app_metadata));
      })
      .catch(() => {
        if (cancelled) return;
        setDashboardRole(null);
      });
    return () => {
      cancelled = true;
    };
  }, [isDashboard, pathname]);

  const handleClose = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    drawerCloseRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, handleClose]);

  const dashboardLinks = getDashboardNavLinks(dashboardRole ?? "RECEPTION");

  return (
    <>
      <nav aria-label="Principal" className="hidden items-center gap-1 sm:flex sm:gap-2">
        {links.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                active
                  ? "bg-teal-50 text-teal-900"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              }`}
              aria-current={active ? "page" : undefined}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="flex sm:hidden">
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
          onClick={() => {
            if (open) handleClose();
            else setOpen(true);
          }}
        >
          <MenuIcon open={open} />
          <span aria-hidden className="max-[380px]:hidden">
            {open ? "Cerrar" : "Menú"}
          </span>
        </button>
      </div>

      {mounted && open
        ? createPortal(
            <div
              className="fixed inset-0 z-[100] flex flex-col sm:hidden"
              role="dialog"
              aria-modal="true"
              aria-label={isDashboard ? "Navegación del dashboard" : "Navegación"}
              id={panelId}
            >
              <button
                type="button"
                className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
                aria-label="Cerrar menú"
                onClick={handleClose}
              />
              <div className="relative z-[1] ml-auto flex h-full min-h-0 w-[min(100%,20rem)] flex-col border-l border-slate-200 bg-white shadow-xl">
                <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
                  <p className="text-sm font-semibold text-slate-900">
                    {isDashboard ? "Dashboard CEREFID" : "Menú"}
                  </p>
                  <button
                    ref={drawerCloseRef}
                    type="button"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
                    onClick={handleClose}
                    aria-label="Cerrar menú"
                  >
                    <span className="text-2xl leading-none" aria-hidden>
                      ×
                    </span>
                  </button>
                </div>
                {isDashboard ? (
                  <nav
                    aria-label="Dashboard móvil"
                    className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
                  >
                    {dashboardLinks.map((link) => {
                      const active = isDashboardLinkActive(pathname, link.href);
                      return (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={handleClose}
                          className={`touch-manipulation block rounded-lg px-3 py-2 text-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                            active
                              ? "bg-teal-100 font-medium text-teal-900"
                              : "text-slate-700 hover:bg-slate-100"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {link.label}
                        </Link>
                      );
                    })}
                  </nav>
                ) : (
                  <nav
                    aria-label="Principal móvil"
                    className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
                  >
                    {links.map(({ href, label }) => {
                      const active = pathname === href;
                      return (
                        <Link
                          key={href}
                          href={href}
                          onClick={handleClose}
                          className={`touch-manipulation rounded-xl px-4 py-3.5 text-base font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 ${
                            active
                              ? "bg-teal-50 text-teal-900"
                              : "text-slate-800 hover:bg-slate-50 active:bg-slate-100"
                          }`}
                          aria-current={active ? "page" : undefined}
                        >
                          {label}
                        </Link>
                      );
                    })}
                  </nav>
                )}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
