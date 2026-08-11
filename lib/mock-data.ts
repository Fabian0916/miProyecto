import type { Campo, Plantilla, ResultadoAuditoria, EstadoCiclo } from "@/types";

/**
 * Datos de ejemplo para desarrollo. Cuando se conecte Firestore,
 * estos arrays se reemplazan por lecturas reales pero la forma
 * de los datos (types/index.ts) no cambia.
 */

function campo(
  id: string,
  nombre: string,
  tipo: Campo["tipo"],
  obligatorio: boolean,
  posicion: Campo["posicion"]
): Campo {
  return { id, nombre, tipo, obligatorio, posicion };
}

export const PLANTILLA_HISTORIA_CLINICA: Plantilla = {
  id: "plt-historia-clinica",
  nombre: "Historia clínica - Ingreso",
  imagenUrl: "/mock/formato-historia-clinica.svg",
  creadaEn: "2026-06-02T10:00:00.000Z",
  actualizadaEn: "2026-07-28T14:30:00.000Z",
  totalCampos: 8,
  campos: [
    campo("hc-1", "Nombre del paciente", "texto", true, { x: 8, y: 10, width: 50, height: 6 }),
    campo("hc-2", "Número de documento", "texto", true, { x: 62, y: 10, width: 30, height: 6 }),
    campo("hc-3", "Fecha de ingreso", "fecha", true, { x: 8, y: 20, width: 28, height: 6 }),
    campo("hc-4", "Servicio de ingreso", "texto", true, { x: 40, y: 20, width: 30, height: 6 }),
    campo("hc-5", "Diagnóstico principal", "texto", true, { x: 8, y: 34, width: 84, height: 8 }),
    campo("hc-6", "Alergias reportadas", "casilla", false, { x: 8, y: 46, width: 20, height: 6 }),
    campo("hc-7", "Firma del médico", "firma", true, { x: 8, y: 78, width: 36, height: 10 }),
    campo("hc-8", "Firma del paciente / acudiente", "firma", true, { x: 52, y: 78, width: 40, height: 10 }),
  ],
};

export const PLANTILLA_LISTA_QUIRURGICA: Plantilla = {
  id: "plt-lista-quirurgica",
  nombre: "Lista de chequeo quirúrgico",
  imagenUrl: "/mock/formato-lista-quirurgica.svg",
  creadaEn: "2026-05-15T09:00:00.000Z",
  actualizadaEn: "2026-07-30T08:15:00.000Z",
  totalCampos: 9,
  campos: [
    campo("lq-1", "Nombre del paciente", "texto", true, { x: 8, y: 10, width: 50, height: 6 }),
    campo("lq-2", "Procedimiento programado", "texto", true, { x: 8, y: 20, width: 84, height: 6 }),
    campo("lq-3", "Sitio quirúrgico marcado", "casilla", true, { x: 8, y: 30, width: 20, height: 6 }),
    campo("lq-4", "Consentimiento verificado", "casilla", true, { x: 32, y: 30, width: 20, height: 6 }),
    campo("lq-5", "Alergias confirmadas", "casilla", true, { x: 56, y: 30, width: 20, height: 6 }),
    campo("lq-6", "Conteo de gasas e instrumental", "casilla", true, { x: 8, y: 42, width: 40, height: 6 }),
    campo("lq-7", "Hora de inicio", "fecha", true, { x: 8, y: 54, width: 26, height: 6 }),
    campo("lq-8", "Firma enfermera circulante", "firma", true, { x: 8, y: 78, width: 40, height: 10 }),
    campo("lq-9", "Firma cirujano responsable", "firma", true, { x: 52, y: 78, width: 40, height: 10 }),
  ],
};

export const PLANTILLA_CONSENTIMIENTO: Plantilla = {
  id: "plt-consentimiento",
  nombre: "Consentimiento informado",
  imagenUrl: "/mock/formato-consentimiento.svg",
  creadaEn: "2026-04-20T11:00:00.000Z",
  actualizadaEn: "2026-07-22T16:45:00.000Z",
  totalCampos: 6,
  campos: [
    campo("ci-1", "Nombre del paciente", "texto", true, { x: 8, y: 10, width: 50, height: 6 }),
    campo("ci-2", "Procedimiento a autorizar", "texto", true, { x: 8, y: 20, width: 84, height: 8 }),
    campo("ci-3", "Fecha de autorización", "fecha", true, { x: 8, y: 34, width: 28, height: 6 }),
    campo("ci-4", "Riesgos explicados", "casilla", true, { x: 40, y: 34, width: 26, height: 6 }),
    campo("ci-5", "Firma del paciente", "firma", true, { x: 8, y: 78, width: 40, height: 10 }),
    campo("ci-6", "Firma del testigo", "firma", false, { x: 52, y: 78, width: 40, height: 10 }),
  ],
};

export const PLANTILLAS_MOCK: Plantilla[] = [
  PLANTILLA_HISTORIA_CLINICA,
  PLANTILLA_LISTA_QUIRURGICA,
  PLANTILLA_CONSENTIMIENTO,
];

export const ESTADO_CICLO_MOCK: EstadoCiclo = {
  diaActual: 5,
  diasTotales: 8,
  formatosAuditados: 142,
  formatosMeta: 180,
};

function resultado(
  id: string,
  plantilla: Plantilla,
  fecha: string,
  camposVacios: string[],
  decision?: ResultadoAuditoria["decision"]
): ResultadoAuditoria {
  const campos = plantilla.campos.map((c) => ({
    campoId: c.id,
    nombre: c.nombre,
    tipo: c.tipo,
    estado: (camposVacios.includes(c.id) ? "vacio" : "diligenciado") as
      | "vacio"
      | "diligenciado",
    posicion: c.posicion,
  }));
  const camposCompletos = campos.filter((c) => c.estado === "diligenciado").length;
  return {
    id,
    plantillaId: plantilla.id,
    plantillaNombre: plantilla.nombre,
    imagenUrl: plantilla.imagenUrl,
    fecha,
    campos,
    totalCampos: campos.length,
    camposCompletos,
    porcentajeCompletitud: Math.round((camposCompletos / campos.length) * 100),
    decision,
  };
}

export const HISTORIAL_MOCK: ResultadoAuditoria[] = [
  resultado(
    "res-1",
    PLANTILLA_HISTORIA_CLINICA,
    "2026-08-11T08:20:00.000Z",
    [],
    "aprobado_observacion"
  ),
  resultado(
    "res-2",
    PLANTILLA_LISTA_QUIRURGICA,
    "2026-08-11T07:55:00.000Z",
    ["lq-6", "lq-9"],
    "devuelto_correccion"
  ),
  resultado(
    "res-3",
    PLANTILLA_CONSENTIMIENTO,
    "2026-08-10T16:10:00.000Z",
    ["ci-6"],
    "aprobado_observacion"
  ),
  resultado(
    "res-4",
    PLANTILLA_HISTORIA_CLINICA,
    "2026-08-10T15:40:00.000Z",
    ["hc-6", "hc-8"],
    "revision_manual"
  ),
  resultado(
    "res-5",
    PLANTILLA_LISTA_QUIRURGICA,
    "2026-08-10T11:05:00.000Z",
    [],
    "aprobado_observacion"
  ),
  resultado(
    "res-6",
    PLANTILLA_CONSENTIMIENTO,
    "2026-08-09T09:30:00.000Z",
    ["ci-3", "ci-4", "ci-6"],
    "devuelto_correccion"
  ),
];
