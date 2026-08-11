"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const ICONO_INICIO = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5 10v9a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1v-9" />
  </svg>
);

const ICONO_HISTORIAL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v5h5" />
    <path d="M12 7v5l4 2" />
  </svg>
);

const ICONO_CAMARA = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
    <path d="M4 8a2 2 0 0 1 2-2h1.5l1-1.5h7l1 1.5H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

export function BottomNav() {
  const pathname = usePathname();
  const enInicio = pathname === "/inicio";
  const enHistorial = pathname === "/historial";

  return (
    <nav
      className="sticky bottom-0 z-30 border-t border-neutral-light bg-app-surface/95 backdrop-blur"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Navegación principal"
    >
      <div className="relative mx-auto flex max-w-md items-center justify-between px-8 py-2">
        <Link
          href="/inicio"
          className={cn(
            "flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-xs font-medium transition-colors",
            enInicio ? "text-primary" : "text-neutral hover:text-ink"
          )}
          aria-current={enInicio ? "page" : undefined}
        >
          {ICONO_INICIO}
          Inicio
        </Link>

        <Link
          href="/auditar"
          className="absolute left-1/2 top-0 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-white shadow-floating transition-transform hover:scale-105 active:scale-95"
          aria-label="Auditar formato"
        >
          {ICONO_CAMARA}
        </Link>
        <span className="w-14" aria-hidden="true" />

        <Link
          href="/historial"
          className={cn(
            "flex flex-col items-center gap-1 rounded-lg px-4 py-2 text-xs font-medium transition-colors",
            enHistorial ? "text-primary" : "text-neutral hover:text-ink"
          )}
          aria-current={enHistorial ? "page" : undefined}
        >
          {ICONO_HISTORIAL}
          Historial
        </Link>
      </div>
    </nav>
  );
}
