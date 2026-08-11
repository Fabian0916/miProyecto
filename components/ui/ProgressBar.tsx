import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  colorClassName?: string;
  trackClassName?: string;
  label?: string;
}

export function ProgressBar({
  value,
  max = 100,
  className,
  colorClassName = "bg-primary",
  trackClassName = "bg-neutral-light",
  label,
}: ProgressBarProps) {
  const porcentaje = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div
      className={cn("h-2 w-full overflow-hidden rounded-full", trackClassName, className)}
      role="progressbar"
      aria-valuenow={Math.round(porcentaje)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-700 ease-out", colorClassName)}
        style={{ width: `${porcentaje}%` }}
      />
    </div>
  );
}
