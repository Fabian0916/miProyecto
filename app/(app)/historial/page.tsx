"use client";

import { TopBar } from "@/components/TopBar";
import { BottomNav } from "@/components/BottomNav";
import { Card } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { useQhgStore } from "@/lib/store";
import { cn, formatearFechaRelativa } from "@/lib/utils";
import type { DecisionAuditoria } from "@/types";

const ETIQUETAS_DECISION: Record<DecisionAuditoria, string> = {
  aprobado_observacion: "Aprobado con observación",
  devuelto_correccion: "Devuelto para corrección",
  revision_manual: "Revisión manual",
};

export default function HistorialPage() {
  const historial = useQhgStore((s) => s.historial);
  const estadoCiclo = useQhgStore((s) => s.estadoCiclo);

  const promedioCompletitud =
    historial.length > 0
      ? Math.round(
          historial.reduce((acc, r) => acc + r.porcentajeCompletitud, 0) / historial.length
        )
      : 0;

  const minutosAhorradosPorFormato = 6;
  const horasAhorradas =
    Math.round(((estadoCiclo.formatosAuditados * minutosAhorradosPorFormato) / 60) * 10) / 10;

  return (
    <>
      <TopBar titulo="Historial" mostrarVolver />

      <main className="flex-1 px-5 py-6">
        <Card className="!p-4">
          <p className="text-sm font-semibold text-ink">Completitud promedio del ciclo</p>
          <div className="mt-3 flex items-end justify-between">
            <span className="font-mono text-3xl font-bold text-primary">
              {promedioCompletitud}%
            </span>
            <span className="font-mono text-xs text-ink-muted">
              {estadoCiclo.formatosAuditados}/{estadoCiclo.formatosMeta} formatos
            </span>
          </div>
          <ProgressBar
            value={estadoCiclo.formatosAuditados}
            max={estadoCiclo.formatosMeta}
            className="mt-3"
            label="Progreso del ciclo"
          />
        </Card>

        <Card className="mt-4 flex items-center gap-4 !p-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary-light text-secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3.5 2" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Tiempo ahorrado en el ciclo</p>
            <p className="font-mono text-xl font-bold text-secondary">{horasAhorradas} h</p>
            <p className="text-xs text-ink-muted">
              Frente a la verificación manual campo por campo
            </p>
          </div>
        </Card>

        <section className="mt-8">
          <h2 className="mb-3 font-heading text-base font-bold text-ink">Últimos formatos auditados</h2>

          {historial.length === 0 ? (
            <p className="rounded-xl bg-neutral-light/50 px-4 py-6 text-center text-sm text-ink-muted">
              Aún no has auditado formatos en este ciclo.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {historial.map((resultado) => {
                const aprobado = resultado.porcentajeCompletitud >= 90;
                return (
                  <li key={resultado.id}>
                    <Card className="!p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-ink">
                            {resultado.plantillaNombre}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {formatearFechaRelativa(resultado.fecha)}
                            {resultado.decision && ` · ${ETIQUETAS_DECISION[resultado.decision]}`}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "shrink-0 font-mono text-sm font-bold",
                            aprobado ? "text-primary" : "text-alert"
                          )}
                        >
                          {resultado.porcentajeCompletitud}%
                        </span>
                      </div>
                      <ProgressBar
                        value={resultado.porcentajeCompletitud}
                        className="mt-3"
                        colorClassName={aprobado ? "bg-primary" : "bg-alert"}
                        label={`Completitud del formato ${resultado.plantillaNombre}`}
                      />
                    </Card>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>

      <BottomNav />
    </>
  );
}
