/**
 * Tipos de dominio de QHG Check.
 * Estas interfaces son el contrato entre la UI y la capa de datos (lib/).
 * Cuando se conecte Firebase, estas formas deben mantenerse iguales
 * para no tener que reescribir componentes.
 */

export type TipoCampo = "texto" | "fecha" | "firma" | "casilla";

export interface PosicionCampo {
  /** Posición y tamaño relativos a la imagen, en porcentaje (0-100). */
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Campo {
  id: string;
  nombre: string;
  tipo: TipoCampo;
  obligatorio: boolean;
  posicion: PosicionCampo;
}

export interface Plantilla {
  id: string;
  nombre: string;
  imagenUrl: string;
  campos: Campo[];
  totalCampos: number;
  creadaEn: string;
  actualizadaEn: string;
}

export type EstadoCampoAuditado = "diligenciado" | "vacio";

export interface CampoAuditado {
  campoId: string;
  nombre: string;
  tipo: TipoCampo;
  estado: EstadoCampoAuditado;
  posicion: PosicionCampo;
}

export type DecisionAuditoria =
  | "aprobado_observacion"
  | "devuelto_correccion"
  | "revision_manual";

export interface ResultadoAuditoria {
  id: string;
  plantillaId: string;
  plantillaNombre: string;
  imagenUrl: string;
  fecha: string;
  campos: CampoAuditado[];
  totalCampos: number;
  camposCompletos: number;
  porcentajeCompletitud: number;
  decision?: DecisionAuditoria;
}

export interface EstadoCiclo {
  diaActual: number;
  diasTotales: number;
  formatosAuditados: number;
  formatosMeta: number;
}
