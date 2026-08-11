import { cn } from "@/lib/utils";

interface StatusStampProps {
  aprobado: boolean;
  className?: string;
}

/** Sello visual tipo "sello de goma", rotado, para el resultado de la auditoría. */
export function StatusStamp({ aprobado, className }: StatusStampProps) {
  return (
    <div
      className={cn(
        "inline-flex h-28 w-28 -rotate-[10deg] animate-pop-in select-none items-center justify-center rounded-full border-4 text-center font-heading font-bold uppercase leading-tight",
        aprobado ? "border-primary text-primary" : "border-alert text-alert",
        className
      )}
      role="img"
      aria-label={aprobado ? "Sello: Aprobado" : "Sello: Observado"}
    >
      <span className="text-sm tracking-wider">{aprobado ? "Aprobado" : "Observado"}</span>
    </div>
  );
}
