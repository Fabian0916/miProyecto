import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("bg-app-surface rounded-2xl shadow-card border border-black/[0.03] p-4", className)}
      {...props}
    >
      {children}
    </div>
  );
}
