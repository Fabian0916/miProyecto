"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { TopBar } from "@/components/TopBar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FieldOverlay } from "@/components/FieldOverlay";
import { useQhgStore } from "@/lib/store";
import { detectarCampos, guardarPlantilla } from "@/lib/mock-services";
import type { Campo, PosicionCampo, TipoCampo } from "@/types";

const ETIQUETAS_TIPO: Record<TipoCampo, string> = {
  texto: "Texto",
  fecha: "Fecha",
  firma: "Firma",
  casilla: "Casilla / checkbox",
};

let contadorLocal = 0;
function idLocal() {
  contadorLocal += 1;
  return `campo-manual-${Date.now()}-${contadorLocal}`;
}

function posicionParaIndice(indice: number): PosicionCampo {
  const fila = indice % 8;
  return { x: 8, y: 8 + fila * 11, width: 42, height: 7 };
}

const ICONO_PAPELERA = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m2 0-1 13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1L6 7" />
  </svg>
);

export default function CamposDetectadosPage() {
  const router = useRouter();
  const borrador = useQhgStore((s) => s.borradorPlantilla);
  const setCamposBorrador = useQhgStore((s) => s.setCamposBorrador);
  const confirmarPlantilla = useQhgStore((s) => s.confirmarPlantilla);

  const [campos, setCampos] = useState<Campo[]>(borrador?.campos ?? []);
  const [detectando, setDetectando] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const yaDetectoRef = useRef(false);
  const confirmadoRef = useRef(false);

  useEffect(() => {
    if (!borrador) {
      if (!confirmadoRef.current) router.replace("/plantillas/nueva");
      return;
    }
    if (borrador.campos.length > 0 || yaDetectoRef.current) {
      setCampos(borrador.campos);
      return;
    }
    yaDetectoRef.current = true;
    setDetectando(true);
    detectarCampos(borrador.imagenUrl).then((detectados) => {
      setCampos(detectados);
      setCamposBorrador(detectados);
      setDetectando(false);
    });
  }, [borrador, router, setCamposBorrador]);

  if (!borrador) return null;

  function actualizarCampo(id: string, cambios: Partial<Campo>) {
    setCampos((prev) => prev.map((c) => (c.id === id ? { ...c, ...cambios } : c)));
  }

  function eliminarCampo(id: string) {
    setCampos((prev) => prev.filter((c) => c.id !== id));
  }

  function agregarCampo() {
    setCampos((prev) => [
      ...prev,
      {
        id: idLocal(),
        nombre: "",
        tipo: "texto",
        obligatorio: false,
        posicion: posicionParaIndice(prev.length),
      },
    ]);
  }

  const nombresValidos = campos.every((c) => c.nombre.trim().length > 0);
  const puedeConfirmar = campos.length > 0 && nombresValidos && !detectando && !guardando;

  async function confirmarYGuardar() {
    if (!borrador) return;
    setGuardando(true);
    try {
      const plantilla = await guardarPlantilla({
        nombre: borrador.nombre,
        imagenUrl: borrador.imagenUrl,
        campos,
      });
      confirmadoRef.current = true;
      confirmarPlantilla(plantilla);
      router.push("/inicio");
    } finally {
      setGuardando(false);
    }
  }

  return (
    <>
      <TopBar titulo="Campos detectados" mostrarVolver />

      <main className="flex-1 px-5 py-6">
        <p className="text-sm text-ink-muted">
          {detectando
            ? "Detectando los campos que deben diligenciarse en este formato..."
            : "Revisa los campos detectados. Puedes editar el nombre, ajustar el tipo, marcarlos como obligatorios o agregar campos manualmente."}
        </p>

        <div className="relative mx-auto mt-4 aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl border border-neutral-light bg-app-surface">
          <Image
            src={borrador.imagenUrl}
            alt="Formato en blanco cargado, con los campos detectados marcados"
            fill
            className="object-contain"
            unoptimized
          />

          {!detectando &&
            campos.map((campo, indice) => (
              <FieldOverlay key={campo.id} variante="numerado" numero={indice + 1} posicion={campo.posicion} />
            ))}

          {detectando && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute left-0 right-0 top-0 h-1 animate-scanline bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_14px_3px_rgba(46,150,131,0.75)]" />
            </div>
          )}
        </div>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-heading text-base font-bold text-ink">
              {detectando ? "Detectando campos..." : `Campos (${campos.length})`}
            </h2>
          </div>

          {detectando ? (
            <div className="flex flex-col gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="h-16 animate-pulse rounded-xl bg-neutral-light/60" />
              ))}
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {campos.map((campo, indice) => (
                <li key={campo.id}>
                  <Card className="!p-3">
                    <div className="flex items-start gap-2">
                      <span
                        className="mt-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-mono font-bold text-white"
                        aria-hidden="true"
                      >
                        {indice + 1}
                      </span>
                      <div className="flex-1 space-y-2">
                        <label className="sr-only" htmlFor={`nombre-${campo.id}`}>
                          Nombre del campo {indice + 1}
                        </label>
                        <input
                          id={`nombre-${campo.id}`}
                          type="text"
                          value={campo.nombre}
                          onChange={(e) => actualizarCampo(campo.id, { nombre: e.target.value })}
                          placeholder="Nombre del campo"
                          className="w-full rounded-lg border border-neutral-light bg-app-surface px-3 py-2 text-sm text-ink placeholder:text-neutral focus-visible:border-secondary"
                        />
                        <div className="flex flex-wrap items-center gap-3">
                          <label className="sr-only" htmlFor={`tipo-${campo.id}`}>
                            Tipo de campo {indice + 1}
                          </label>
                          <select
                            id={`tipo-${campo.id}`}
                            value={campo.tipo}
                            onChange={(e) =>
                              actualizarCampo(campo.id, { tipo: e.target.value as TipoCampo })
                            }
                            className="rounded-lg border border-neutral-light bg-app-surface px-2 py-1.5 text-xs font-medium text-ink focus-visible:border-secondary"
                          >
                            {(Object.keys(ETIQUETAS_TIPO) as TipoCampo[]).map((tipo) => (
                              <option key={tipo} value={tipo}>
                                {ETIQUETAS_TIPO[tipo]}
                              </option>
                            ))}
                          </select>

                          <label className="flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                            <input
                              type="checkbox"
                              checked={campo.obligatorio}
                              onChange={(e) =>
                                actualizarCampo(campo.id, { obligatorio: e.target.checked })
                              }
                              className="h-4 w-4 rounded border-neutral-light text-primary focus-visible:outline-secondary"
                            />
                            Obligatorio
                          </label>

                          <button
                            type="button"
                            onClick={() => eliminarCampo(campo.id)}
                            className="ml-auto flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-medium text-alert hover:bg-alert-light"
                            aria-label={`Eliminar campo ${campo.nombre || indice + 1}`}
                          >
                            {ICONO_PAPELERA}
                            Eliminar
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </li>
              ))}

              {campos.length === 0 && (
                <p className="rounded-xl bg-neutral-light/50 px-4 py-6 text-center text-sm text-ink-muted">
                  No hay campos. Agrega al menos uno manualmente.
                </p>
              )}
            </ul>
          )}

          {!detectando && (
            <Button variant="ghost" size="sm" className="mt-3 gap-1.5" onClick={agregarCampo}>
              + Agregar campo manualmente
            </Button>
          )}
        </section>

        <Button
          size="lg"
          fullWidth
          className="mt-8"
          disabled={!puedeConfirmar}
          onClick={confirmarYGuardar}
        >
          {guardando ? "Guardando plantilla..." : `Confirmar plantilla (${campos.length} campos)`}
        </Button>
      </main>
    </>
  );
}
