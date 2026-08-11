"use client";

import { useRouter } from "next/navigation";
import { BrandMark } from "@/components/BrandMark";
import { cn } from "@/lib/utils";

interface TopBarProps {
  titulo?: string;
  mostrarVolver?: boolean;
  className?: string;
}

const ICONO_VOLVER = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="m15 18-6-6 6-6" />
  </svg>
);

export function TopBar({ titulo, mostrarVolver, className }: TopBarProps) {
  const router = useRouter();

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex items-center gap-3 border-b border-neutral-light bg-app-surface/95 px-4 py-3 backdrop-blur",
        className
      )}
      style={{ paddingTop: "env(safe-area-inset-top)" }}
    >
      {mostrarVolver && (
        <button
          onClick={() => router.back()}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink hover:bg-neutral-light"
          aria-label="Volver"
        >
          {ICONO_VOLVER}
        </button>
      )}
      <div className="flex items-baseline gap-2">
        <BrandMark size="sm" />
        <span className="font-heading text-sm font-semibold text-ink-muted">Check</span>
      </div>
      {titulo && (
        <>
          <span className="text-neutral-light" aria-hidden="true">
            /
          </span>
          <h1 className="truncate font-sans text-sm font-semibold text-ink">{titulo}</h1>
        </>
      )}
    </header>
  );
}
