"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { TopBar } from "@/components/TopBar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProgressRing } from "@/components/ProgressRing";
import { StatusStamp } from "@/components/StatusStamp";
import { FieldOverlay } from "@/components/FieldOverlay";
import { useQhgStore } from "@/lib/store";
import type { DecisionAuditoria } from "@/types";

export default function ResultadoAuditoriaPage() {
  const router = useRouter();
  const resultado = useQhgStore((s) => s.ultimoResultado);
  const registrarDecision = useQhgStore((s) => s.registrarDecision);

  useEffect(() => {
    if (!resultado) router.replace("/inicio");
  }, [resultado, router]);

  if (!resultado) return null;

  const camposVacios = resultado.campos.filter((c) => c.estado === "vacio");
  const aprobado = resultado.porcentajeCompletitud === 100;

  function decidir(decision: DecisionAuditoria) {
    if (!resultado) return;
    registrarDecision(resultado.id, decision);
    router.push("/historial");
  }

  return (
    <>
      <TopBar titulo="Resultado" mostrarVolver />

      <main className="flex-1 px-5 py-6">
        <p className="text-center text-sm font-medium text-ink-muted">{resultado.plantillaNombre}</p>

        <div className="relative mx-auto mt-3 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl border border-neutral-light bg-app-surface">
          <Image
            src={resultado.imagenUrl}
            alt={`Formato diligenciado analizado, plantilla ${resultado.plantillaNombre}`}
            fill
            className="object-contain"
            unoptimized
          />
          {resultado.campos.map((campo) => (
            <FieldOverlay
              key={campo.campoId}
              variante="estado"
              diligenciado={campo.estado === "diligenciado"}
              posicion={campo.posicion}
            />
          ))}

          <div className="absolute right-3 top-3">
            <StatusStamp aprobado={aprobado} />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center">
          <ProgressRing
            porcentaje={resultado.porcentajeCompletitud}
            colorTrazo={aprobado ? "#2E9683" : "#C1442B"}
          >
            <div className="text-center">
              <p className="font-mono text-3xl font-bold text-ink">
                {resultado.porcentajeCompletitud}%
              </p>
            </div>
          </ProgressRing>
          <p className="mt-2 text-sm font-medium text-ink">
            {resultado.camposCompletos} de {resultado.totalCampos} campos completos
          </p>
        </div>

        <section className="mt-8">
          <h2 className="font-heading text-base font-bold text-ink">
            Campos pendientes {camposVacios.length > 0 && `(${camposVacios.length})`}
          </h2>

          {camposVacios.length === 0 ? (
            <Card className="mt-3 border border-primary/15 bg-primary-light !p-4 text-center text-sm font-medium text-primary-dark">
              Todos los campos están diligenciados.
            </Card>
          ) : (
            <ul className="mt-3 flex flex-col gap-2">
              {camposVacios.map((campo) => (
                <li key={campo.campoId}>
                  <Card className="flex items-center justify-between !p-3">
                    <span className="text-sm font-medium text-ink">{campo.nombre}</span>
                    <Badge tone="alert">Vacío</Badge>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-8 flex flex-col gap-3">
          <h2 className="font-heading text-base font-bold text-ink">Decisión del auditor</h2>
          <Button variant="primary" size="lg" onClick={() => decidir("aprobado_observacion")}>
            Aprobar con observación
          </Button>
          <Button variant="alert-soft" size="lg" onClick={() => decidir("devuelto_correccion")}>
            Devolver para corrección
          </Button>
          <Button variant="neutral" size="lg" onClick={() => decidir("revision_manual")}>
            Marcar para revisión manual
          </Button>
        </section>
      </main>
    </>
  );
}
