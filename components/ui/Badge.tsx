import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Tono = "secondary" | "primary" | "alert" | "neutral";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tono;
}

const TONOS: Record<Tono, string> = {
  secondary: "bg-secondary-light text-secondary",
  primary: "bg-primary-light text-primary-dark",
  alert: "bg-alert-light text-alert",
  neutral: "bg-neutral-light text-ink-muted",
};

export function Badge({ tone = "secondary", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-mono font-medium",
        TONOS[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
