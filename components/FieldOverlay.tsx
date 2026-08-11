import { cn } from "@/lib/utils";
import type { PosicionCampo } from "@/types";

interface FieldOverlayBaseProps {
  posicion: PosicionCampo;
  className?: string;
}

interface FieldOverlayNumeradoProps extends FieldOverlayBaseProps {
  variante: "numerado";
  numero: number;
}

interface FieldOverlayEstadoProps extends FieldOverlayBaseProps {
  variante: "estado";
  diligenciado: boolean;
}

type FieldOverlayProps = FieldOverlayNumeradoProps | FieldOverlayEstadoProps;

/**
 * Recuadro superpuesto sobre la imagen de un formato, posicionado en
 * porcentaje. Dos variantes: "numerado" (detección de campos) y
 * "estado" (resultado de auditoría, verde/rojo).
 */
export function FieldOverlay(props: FieldOverlayProps) {
  const { posicion, className } = props;
  const esNumerado = props.variante === "numerado";
  const diligenciado = props.variante === "estado" ? props.diligenciado : undefined;

  return (
    <div
      className={cn(
        "absolute rounded-md border-2 transition-colors",
        esNumerado && "border-primary bg-primary/10",
        !esNumerado && diligenciado && "border-primary bg-primary/15",
        !esNumerado && !diligenciado && "border-alert bg-alert/15 animate-fade-in",
        className
      )}
      style={{
        left: `${posicion.x}%`,
        top: `${posicion.y}%`,
        width: `${posicion.width}%`,
        height: `${posicion.height}%`,
      }}
    >
      <span
        className={cn(
          "absolute -top-2.5 -left-2.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-mono font-bold text-white shadow-sm",
          esNumerado && "bg-primary",
          !esNumerado && diligenciado && "bg-primary",
          !esNumerado && !diligenciado && "bg-alert"
        )}
        aria-hidden="true"
      >
        {esNumerado ? props.numero : diligenciado ? "✓" : "!"}
      </span>
    </div>
  );
}
