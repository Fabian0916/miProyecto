"use client";

import { BrandMark } from "@/components/BrandMark";
import { BottomNav } from "@/components/BottomNav";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useQhgStore } from "@/lib/store";
import { formatearFechaRelativa } from "@/lib/utils";

const NOMBRE_AUDITOR = "Camila Restrepo";

const ICONO_PLANTILLA = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0 text-secondary">
    <path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
    <path d="M14 3v5h5" />
    <path d="M8 13h8M8 17h5" />
  </svg>
);

const ICONO_NUEVA = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const ICONO_AUDITAR = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M4 8a2 2 0 0 1 2-2h1.5l1-1.5h7l1 1.5H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

export default function InicioPage() {
  const plantillas = useQhgStore((s) => s.plantillas);
  const estadoCiclo = useQhgStore((s) => s.estadoCiclo);

  const porcentajeCiclo = Math.round(
    (estadoCiclo.formatosAuditados / estadoCiclo.formatosMeta) * 100
  );

  return (
    <>
      <header
        className="bg-app-surface px-5 pb-6 pt-5"
        style={{ paddingTop: "calc(env(safe-area-inset-top) + 1.25rem)" }}
      >
        <div className="flex items-baseline gap-2">
          <BrandMark size="md" />
          <span className="font-heading text-lg font-semibold text-ink-muted">Check</span>
        </div>

        <p className="mt-4 font-sans text-sm text-ink-muted">Hola, {NOMBRE_AUDITOR}</p>
        <h1 className="font-heading text-2xl font-bold text-ink">Ciclo de auditoría activo</h1>

        <Card className="mt-4 !p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-ink">
              Día {estadoCiclo.diaActual} de {estadoCiclo.diasTotales}
            </span>
            <span className="font-mono text-sm font-semibold text-primary">
              {estadoCiclo.formatosAuditados}/{estadoCiclo.formatosMeta} formatos
            </span>
          </div>
          <ProgressBar
            value={estadoCiclo.formatosAuditados}
            max={estadoCiclo.formatosMeta}
            className="mt-3"
            label="Progreso del ciclo de auditoría"
          />
          <p className="mt-2 font-mono text-xs text-ink-muted">
            {porcentajeCiclo}% del ciclo completado
          </p>
        </Card>
      </header>

      <main className="flex-1 px-5 py-6">
        <div className="grid grid-cols-2 gap-3">
          <Button href="/auditar" size="lg" fullWidth className="col-span-2 gap-2">
            {ICONO_AUDITAR}
            Auditar formato
          </Button>
          <Button href="/plantillas/nueva" variant="outline" size="md" fullWidth className="col-span-2 gap-2">
            {ICONO_NUEVA}
            Nueva plantilla
          </Button>
        </div>

        <section className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-ink">Plantillas activas</h2>
            <span className="font-mono text-xs text-ink-muted">{plantillas.length} en uso</span>
          </div>

          <ul className="flex flex-col gap-3">
            {plantillas.map((plantilla) => (
              <li key={plantilla.id}>
                <Card className="flex items-center gap-3">
                  {ICONO_PLANTILLA}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-sans text-sm font-semibold text-ink">
                      {plantilla.nombre}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Actualizada {formatearFechaRelativa(plantilla.actualizadaEn)}
                    </p>
                  </div>
                  <Badge tone="secondary">{plantilla.totalCampos} campos</Badge>
                </Card>
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-10 flex flex-col items-center gap-1 pb-4 text-center">
          <BrandMark size="sm" />
          <p className="text-xs text-ink-muted">Un producto de Quality Health Group S.A.S.</p>
        </footer>
      </main>

      <BottomNav />
    </>
  );
}
