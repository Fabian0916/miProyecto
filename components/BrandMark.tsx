import { cn } from "@/lib/utils";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const TAMANOS: Record<NonNullable<BrandMarkProps["size"]>, string> = {
  sm: "text-base",
  md: "text-xl",
  lg: "text-3xl",
};

/**
 * Isotipo textual de Quality Health Group: "QHG" con cada letra en su
 * color de marca. Q = verde (primario), H = azul (secundario), G = gris (neutro).
 */
export function BrandMark({ size = "md", className }: BrandMarkProps) {
  return (
    <span
      className={cn("font-heading font-bold tracking-tight", TAMANOS[size], className)}
      aria-label="QHG"
    >
      <span className="text-primary">Q</span>
      <span className="text-secondary">H</span>
      <span className="text-neutral">G</span>
    </span>
  );
}
