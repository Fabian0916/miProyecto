import type { Campo, CampoAuditado, Plantilla, TipoCampo } from "@/types";

/**
 * Capa de servicios simulados de QHG Check.
 *
 * Cada función de este archivo representa una operación que, en producción,
 * hablará con Firebase (Firestore, Storage) o con un servicio de análisis
 * de imágenes. Por ahora simulan latencia de red y devuelven datos mock,
 * pero la firma (parámetros y tipo de retorno) es la que debe conservarse
 * al hacer el reemplazo real:
 *
 * - subirImagenPlantilla  -> Firebase Storage (imagen de la plantilla en blanco)
 * - detectarCampos        -> servicio de visión / IA que ubica campos en la plantilla
 * - subirImagenAuditoria  -> Firebase Storage (foto del formato diligenciado)
 * - analizarFormulario    -> servicio de visión / IA que compara la foto contra la plantilla
 * - guardarPlantilla      -> Firestore (colección "plantillas")
 * - guardarResultado      -> Firestore (colección "auditorias")
 */

function esperar(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function delayAleatorio(minMs = 1000, maxMs = 2000) {
  return esperar(minMs + Math.random() * (maxMs - minMs));
}

let contadorId = 0;
function generarId(prefijo: string) {
  contadorId += 1;
  return `${prefijo}-${Date.now()}-${contadorId}`;
}

/** Simula subir el archivo del formato en blanco y devuelve una URL utilizable. */
export async function subirImagenPlantilla(archivo: File | null): Promise<string> {
  await delayAleatorio();
  if (archivo) {
    return URL.createObjectURL(archivo);
  }
  return "/mock/formato-generico.svg";
}

const BANCO_CAMPOS: { nombre: string; tipo: TipoCampo; posicion: Campo["posicion"] }[] = [
  { nombre: "Nombre del paciente", tipo: "texto", posicion: { x: 8, y: 10, width: 50, height: 6 } },
  { nombre: "Fecha del diligenciamiento", tipo: "fecha", posicion: { x: 62, y: 10, width: 30, height: 6 } },
  { nombre: "Observaciones", tipo: "texto", posicion: { x: 8, y: 22, width: 84, height: 10 } },
  { nombre: "Verificación", tipo: "casilla", posicion: { x: 8, y: 40, width: 20, height: 6 } },
  { nombre: "Firma responsable", tipo: "firma", posicion: { x: 8, y: 78, width: 36, height: 10 } },
  { nombre: "Firma auditor", tipo: "firma", posicion: { x: 52, y: 78, width: 36, height: 10 } },
];

/** Simula la detección automática de campos sobre la imagen de la plantilla. */
export async function detectarCampos(_imagenUrl: string): Promise<Campo[]> {
  await delayAleatorio(1200, 2200);
  return BANCO_CAMPOS.map((c) => ({
    id: generarId("campo"),
    nombre: c.nombre,
    tipo: c.tipo,
    obligatorio: c.tipo === "firma" || c.tipo === "texto",
    posicion: c.posicion,
  }));
}

/** Simula guardar la plantilla confirmada (Firestore: colección "plantillas"). */
export async function guardarPlantilla(
  datos: Omit<Plantilla, "id" | "creadaEn" | "actualizadaEn" | "totalCampos">
): Promise<Plantilla> {
  await delayAleatorio(400, 800);
  const ahora = new Date().toISOString();
  return {
    ...datos,
    id: generarId("plt"),
    totalCampos: datos.campos.length,
    creadaEn: ahora,
    actualizadaEn: ahora,
  };
}

/** Simula subir la foto del formato diligenciado. */
export async function subirImagenAuditoria(archivo: File | null, plantilla: Plantilla): Promise<string> {
  await delayAleatorio(600, 1200);
  if (archivo) {
    return URL.createObjectURL(archivo);
  }
  return plantilla.imagenUrl;
}

/**
 * Simula el análisis de la foto contra los campos de la plantilla.
 * Marca cada campo como "diligenciado" o "vacio" de forma pseudoaleatoria
 * pero sesgada a que la mayoría esté diligenciada, para que el flujo
 * se sienta realista.
 */
export async function analizarFormulario(plantilla: Plantilla): Promise<CampoAuditado[]> {
  await delayAleatorio(1400, 2200);
  return plantilla.campos.map((c) => {
    const probabilidadVacio = c.obligatorio ? 0.18 : 0.3;
    const estado = Math.random() < probabilidadVacio ? "vacio" : "diligenciado";
    return {
      campoId: c.id,
      nombre: c.nombre,
      tipo: c.tipo,
      estado,
      posicion: c.posicion,
    };
  });
}
