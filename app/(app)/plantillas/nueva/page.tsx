"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { TopBar } from "@/components/TopBar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useQhgStore } from "@/lib/store";
import { subirImagenPlantilla } from "@/lib/mock-services";

const ICONO_SUBIR = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-neutral">
    <path d="M12 16V4M12 4 7 9M12 4l5 5" />
    <path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  </svg>
);

const ICONO_ARCHIVO = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
    <path d="M14 3v5h5" />
  </svg>
);

const ICONO_CAMARA = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
    <path d="M4 8a2 2 0 0 1 2-2h1.5l1-1.5h7l1 1.5H18a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

export default function NuevaPlantillaPage() {
  const router = useRouter();
  const iniciarBorradorPlantilla = useQhgStore((s) => s.iniciarBorradorPlantilla);

  const [nombre, setNombre] = useState("");
  const [archivo, setArchivo] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [subiendo, setSubiendo] = useState(false);

  const inputArchivoRef = useRef<HTMLInputElement>(null);
  const inputCamaraRef = useRef<HTMLInputElement>(null);

  function manejarSeleccionArchivo(archivos: FileList | null) {
    const nuevoArchivo = archivos?.[0];
    if (!nuevoArchivo) return;
    setArchivo(nuevoArchivo);
    setPreviewUrl((urlAnterior) => {
      if (urlAnterior) URL.revokeObjectURL(urlAnterior);
      return URL.createObjectURL(nuevoArchivo);
    });
  }

  async function confirmarYContinuar() {
    setSubiendo(true);
    try {
      const imagenUrl = await subirImagenPlantilla(archivo);
      iniciarBorradorPlantilla(nombre.trim() || "Plantilla sin nombre", imagenUrl);
      router.push("/plantillas/campos");
    } finally {
      setSubiendo(false);
    }
  }

  const puedeContinuar = nombre.trim().length > 0 && archivo !== null && !subiendo;

  return (
    <>
      <TopBar titulo="Nueva plantilla" mostrarVolver />

      <main className="flex-1 px-5 py-6">
        <p className="text-sm text-ink-muted">
          Carga una sola vez el formato institucional en blanco. QHG Check identificará
          automáticamente los campos que deben diligenciarse en cada auditoría.
        </p>

        <label htmlFor="nombre-plantilla" className="mt-6 block text-sm font-semibold text-ink">
          Nombre de la plantilla
        </label>
        <input
          id="nombre-plantilla"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej. Historia clínica - Ingreso"
          className="mt-2 w-full rounded-xl border border-neutral-light bg-app-surface px-4 py-3 text-sm text-ink placeholder:text-neutral focus-visible:border-secondary"
        />

        <p className="mb-2 mt-6 text-sm font-semibold text-ink">Formato en blanco</p>

        {previewUrl ? (
          <Card className="flex flex-col items-center gap-3 !p-4">
            <div className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden rounded-lg border border-neutral-light bg-app-bg">
              <Image
                src={previewUrl}
                alt={`Vista previa del formato adjuntado: ${archivo?.name ?? "formato en blanco"}`}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <p className="truncate text-xs text-ink-muted">{archivo?.name}</p>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => inputArchivoRef.current?.click()}
            >
              Cambiar archivo
            </Button>
          </Card>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border-2 border-dashed border-neutral-light bg-app-surface px-6 py-10 text-center">
            {ICONO_SUBIR}
            <p className="font-sans text-sm font-semibold text-ink">
              Adjunta el formato en blanco
            </p>
            <p className="text-xs text-ink-muted">Imagen nítida, formato JPG o PNG</p>

            <div className="mt-2 flex w-full flex-col gap-2 sm:flex-row">
              <Button
                variant="outline"
                size="sm"
                fullWidth
                className="gap-2"
                onClick={() => inputArchivoRef.current?.click()}
              >
                {ICONO_ARCHIVO}
                Adjuntar archivo
              </Button>
              <Button
                variant="outline"
                size="sm"
                fullWidth
                className="gap-2"
                onClick={() => inputCamaraRef.current?.click()}
              >
                {ICONO_CAMARA}
                Usar cámara
              </Button>
            </div>
          </div>
        )}

        <input
          ref={inputArchivoRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => manejarSeleccionArchivo(e.target.files)}
        />
        <input
          ref={inputCamaraRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => manejarSeleccionArchivo(e.target.files)}
        />

        <Button
          size="lg"
          fullWidth
          className="mt-8"
          disabled={!puedeContinuar}
          onClick={confirmarYContinuar}
        >
          {subiendo ? "Subiendo formato..." : "Analizar y detectar campos"}
        </Button>
      </main>
    </>
  );
}
