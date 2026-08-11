"use client";

import { create } from "zustand";
import type { Campo, Plantilla, ResultadoAuditoria, EstadoCiclo } from "@/types";
import { ESTADO_CICLO_MOCK, HISTORIAL_MOCK, PLANTILLAS_MOCK } from "@/lib/mock-data";

interface BorradorPlantilla {
  nombre: string;
  imagenUrl: string;
  campos: Campo[];
}

interface QhgState {
  plantillas: Plantilla[];
  historial: ResultadoAuditoria[];
  estadoCiclo: EstadoCiclo;

  plantillaActivaId: string | null;
  setPlantillaActiva: (id: string) => void;

  borradorPlantilla: BorradorPlantilla | null;
  iniciarBorradorPlantilla: (nombre: string, imagenUrl: string) => void;
  setCamposBorrador: (campos: Campo[]) => void;
  confirmarPlantilla: (plantilla: Plantilla) => void;
  limpiarBorradorPlantilla: () => void;

  ultimoResultado: ResultadoAuditoria | null;
  setUltimoResultado: (resultado: ResultadoAuditoria) => void;
  registrarDecision: (resultadoId: string, decision: ResultadoAuditoria["decision"]) => void;
}

export const useQhgStore = create<QhgState>((set) => ({
  plantillas: PLANTILLAS_MOCK,
  historial: HISTORIAL_MOCK,
  estadoCiclo: ESTADO_CICLO_MOCK,

  plantillaActivaId: PLANTILLAS_MOCK[0]?.id ?? null,
  setPlantillaActiva: (id) => set({ plantillaActivaId: id }),

  borradorPlantilla: null,
  iniciarBorradorPlantilla: (nombre, imagenUrl) =>
    set({ borradorPlantilla: { nombre, imagenUrl, campos: [] } }),
  setCamposBorrador: (campos) =>
    set((state) =>
      state.borradorPlantilla
        ? { borradorPlantilla: { ...state.borradorPlantilla, campos } }
        : state
    ),
  confirmarPlantilla: (plantilla) =>
    set((state) => ({
      plantillas: [plantilla, ...state.plantillas],
      borradorPlantilla: null,
      plantillaActivaId: plantilla.id,
    })),
  limpiarBorradorPlantilla: () => set({ borradorPlantilla: null }),

  ultimoResultado: null,
  setUltimoResultado: (resultado) => set({ ultimoResultado: resultado }),
  registrarDecision: (resultadoId, decision) =>
    set((state) => {
      const historialActualizado = state.historial.map((r) =>
        r.id === resultadoId ? { ...r, decision } : r
      );
      const yaExiste = state.historial.some((r) => r.id === resultadoId);
      const nuevoHistorial =
        yaExiste || !state.ultimoResultado
          ? historialActualizado
          : [{ ...state.ultimoResultado, decision }, ...historialActualizado];
      return {
        historial: nuevoHistorial,
        estadoCiclo: {
          ...state.estadoCiclo,
          formatosAuditados: state.estadoCiclo.formatosAuditados + (yaExiste ? 0 : 1),
        },
      };
    }),
}));
