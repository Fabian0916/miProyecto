"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";
import { useQhgStore } from "@/lib/store";
import { subirImagenAuditoria, analizarFormulario } from "@/lib/mock-services";
import type { ResultadoAuditoria } from "@/types";

let contadorResultado = 0;
function idResultado() {
  contadorResultado += 1;
  return `res-${Date.now()}-${contadorResultado}`;
}

export default function AuditarPage() {
  const router = useRouter();
  const plantillas = useQhgStore((s) => s.plantillas);
  const plantillaActivaId = useQhgStore((s) => s.plantillaActivaId);
  const setPlantillaActiva = useQhgStore((s) => s.setPlantillaActiva);
  const setUltimoResultado = useQhgStore((s) => s.setUltimoResultado);

  const [analizando, setAnalizando] = useState(false);
  const inputCapturaRef = useRef<HTMLInputElement>(null);

  const plantillaActiva =
    plantillas.find((p) => p.id === plantillaActivaId) ?? plantillas[0] ?? null;

  async function manejarCaptura(archivos: FileList | null) {
    const archivo = archivos?.[0] ?? null;
    if (!plantillaActiva) return;

    setAnalizando(true);
    try {
      const imagenUrl = await subirImagenAuditoria(archivo, plantillaActiva);
      const camposAuditados = await analizarFormulario(plantillaActiva);
      const camposCompletos = camposAuditados.filter((c) => c.estado === "diligenciado").length;

      const resultado: ResultadoAuditoria = {
        id: idResultado(),
        plantillaId: plantillaActiva.id,
        plantillaNombre: plantillaActiva.nombre,
        imagenUrl,
        fecha: new Date().toISOString(),
        campos: camposAuditados,
        totalCampos: camposAuditados.length,
        camposCompletos,
        porcentajeCompletitud: Math.round((camposCompletos / camposAuditados.length) * 100),
      };

      setUltimoResultado(resultado);
      router.push("/auditar/resultado");
    } finally {
      setAnalizando(false);
    }
  }

  return (
    <>
      <TopBar titulo="Auditar formato" mostrarVolver />

      <main className="flex flex-1 flex-col px-5 py-6">
        <p className="text-sm font-semibold text-ink">Plantilla activa</p>
        <div className="mt-2 flex gap-2 overflow-x-auto scrollbar-none pb-1">
          {plantillas.map((plantilla) => {
            const seleccionada = plantilla.id === plantillaActiva?.id;
            return (
              <button
                key={plantilla.id}
                type="button"
                onClick={() => setPlantillaActiva(plantilla.id)}
                disabled={analizando}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors",
                  seleccionada
                    ? "border-secondary bg-secondary-light text-secondary"
                    : "border-neutral-light bg-app-surface text-ink-muted hover:border-secondary/40"
                )}
                aria-pressed={seleccionada}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    seleccionada ? "bg-secondary" : "bg-neutral-light"
                  )}
                  aria-hidden="true"
                />
                {plantilla.nombre}
              </button>
            );
          })}
        </div>

        <div className="relative mt-6 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl bg-ink py-10">
          <div className="relative mx-auto aspect-[4/5] w-[78%] max-w-xs">
            <div className="absolute inset-0 rounded-xl border-2 border-dashed border-white/50" />
            <span className="absolute -top-1 -left-1 h-6 w-6 border-l-2 border-t-2 border-primary" />
            <span className="absolute -top-1 -right-1 h-6 w-6 border-r-2 border-t-2 border-primary" />
            <span className="absolute -bottom-1 -left-1 h-6 w-6 border-l-2 border-b-2 border-primary" />
            <span className="absolute -bottom-1 -right-1 h-6 w-6 border-r-2 border-b-2 border-primary" />
            <p className="absolute inset-x-0 bottom-4 px-4 text-center text-xs text-white/80">
              Encuadra el formato diligenciado dentro del marco
            </p>
          </div>

          {analizando && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/80 backdrop-blur-sm">
              <span className="h-10 w-10 animate-spin rounded-full border-4 border-white/30 border-t-primary" />
              <p className="font-sans text-sm font-semibold text-white">Analizando formato...</p>
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-center">
          <button
            type="button"
            onClick={() => inputCapturaRef.current?.click()}
            disabled={analizando || !plantillaActiva}
            className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-primary-light bg-primary text-white shadow-floating transition-transform hover:scale-105 active:scale-95 disabled:opacity-50"
            aria-label="Capturar formato diligenciado"
          >
            <span className="h-11 w-11 rounded-full border-2 border-white" />
          </button>
        </div>

        {!plantillaActiva && (
          <Card className="mt-4 border border-alert/20 bg-alert-light !p-3 text-center text-xs text-alert">
            Primero crea una plantilla para poder auditar un formato.
          </Card>
        )}

        <input
          ref={inputCapturaRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => manejarCaptura(e.target.files)}
        />
      </main>
    </>
  );
}
