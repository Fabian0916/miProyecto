"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ProgressRingProps {
  porcentaje: number;
  tamano?: number;
  grosor?: number;
  className?: string;
  colorTrazo?: string;
  children?: React.ReactNode;
}

export function ProgressRing({
  porcentaje,
  tamano = 160,
  grosor = 12,
  className,
  colorTrazo = "#2E9683",
  children,
}: ProgressRingProps) {
  const [progresoAnimado, setProgresoAnimado] = useState(0);
  const radio = (tamano - grosor) / 2;
  const circunferencia = 2 * Math.PI * radio;
  const offset = circunferencia - (progresoAnimado / 100) * circunferencia;

  useEffect(() => {
    const id = requestAnimationFrame(() => setProgresoAnimado(porcentaje));
    return () => cancelAnimationFrame(id);
  }, [porcentaje]);

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)} style={{ width: tamano, height: tamano }}>
      <svg width={tamano} height={tamano} className="-rotate-90">
        <circle
          cx={tamano / 2}
          cy={tamano / 2}
          r={radio}
          fill="none"
          stroke="#EAEAEA"
          strokeWidth={grosor}
        />
        <circle
          cx={tamano / 2}
          cy={tamano / 2}
          r={radio}
          fill="none"
          stroke={colorTrazo}
          strokeWidth={grosor}
          strokeLinecap="round"
          strokeDasharray={circunferencia}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}
