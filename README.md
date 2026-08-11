# QHG Check

**QHG Check** es una herramienta para auditores de calidad de una IPS (institución
prestadora de servicios de salud) que automatiza la verificación del
diligenciamiento de formatos institucionales. Es un producto de
**Quality Health Group S.A.S. (QHG)**.

## El flujo

1. El auditor carga una plantilla en blanco (formato institucional) una sola vez.
2. La app identifica automáticamente los campos que deben diligenciarse (texto,
   fecha, firma, casilla/checkbox).
3. El auditor confirma esos campos.
4. En cada ciclo de auditoría, el auditor solo toma una foto del formato ya
   diligenciado.
5. La app compara la foto contra los campos de la plantilla y muestra cuántos
   campos están diligenciados y cuántos vacíos.
6. El auditor toma la decisión final: aprobar con observación, devolver para
   corrección, o marcar para revisión manual.

> **Estado actual:** esta versión usa datos y procesamiento simulados (mock).
> No hay backend real ni IA de detección de imágenes conectados todavía — ver
> [Conectar Firebase más adelante](#conectar-firebase-más-adelante).

## Stack

- [Next.js 14](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand) para el estado de sesión
  (plantillas, borrador de plantilla, historial)
- Fuentes de Google: `Space Grotesk` (branding/headings), `Inter` (texto/UI),
  `IBM Plex Mono` (datos, porcentajes, badges)

## Cómo correr el proyecto localmente

Requisitos: Node.js 18.18 o superior.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) — la app redirige
automáticamente a `/inicio`.

Otros comandos disponibles:

```bash
npm run build   # build de producción
npm run start   # sirve el build de producción
npm run lint    # ESLint
```

## Estructura de carpetas

```
app/
  (app)/                    # route group: pantallas envueltas en el "phone frame"
    layout.tsx
    inicio/page.tsx          # Home: ciclo activo, accesos rápidos, plantillas activas
    plantillas/
      nueva/page.tsx         # Paso 1: cargar formato en blanco
      campos/page.tsx        # Paso 2: revisar/editar campos detectados
    auditar/
      page.tsx                # Capturar formato diligenciado (cámara simulada)
      resultado/page.tsx      # Resultado de la validación + decisión del auditor
    historial/page.tsx        # Historial del ciclo de auditoría
  layout.tsx                 # layout raíz: fuentes, metadata
  globals.css
  icon.tsx                   # favicon dinámico (letra "Q" en verde QHG)
  favicon.ico                 # favicon estático (fallback)

components/
  ui/                        # Button, Card, Badge, ProgressBar
  BrandMark.tsx               # "QHG" con cada letra en su color de marca
  ProgressRing.tsx            # anillo de progreso SVG animado
  StatusStamp.tsx              # sello "Aprobado" / "Observado"
  FieldOverlay.tsx             # recuadro superpuesto sobre la imagen del formato
  BottomNav.tsx                # navegación inferior fija
  TopBar.tsx                   # barra superior con BrandMark + volver
  PhoneFrame.tsx                # centra el contenido tipo "phone frame" en desktop

lib/
  mock-data.ts                 # plantillas, ciclo e historial de ejemplo
  mock-services.ts             # funciones async simuladas (delay + loading real)
  store.ts                     # estado global (Zustand)
  utils.ts                     # helpers (cn, fechas relativas)

types/
  index.ts                     # Plantilla, Campo, ResultadoAuditoria, etc.

public/mock/                   # imágenes SVG de formatos usadas como datos mock
```

## Identidad de marca

El logo de QHG usa tres colores por letra: **Q** verde azulado (`#2E9683`),
**H** azul (`#0A4AA8`), **G** gris (`#6E6E6E`). Esta paleta está definida como
colores de Tailwind en `tailwind.config.ts` (`primary`, `secondary`,
`neutral`, `alert`, `app.bg`, `app.surface`, `ink`) y se usa de forma
consistente en toda la app. El componente `<BrandMark />`
(`components/BrandMark.tsx`) renderiza el isotipo de texto "QHG".

## Conectar Firebase más adelante

Toda la lógica que hoy es simulada vive en `lib/mock-services.ts` y
`lib/mock-data.ts`, con firmas de función pensadas para reemplazarse 1 a 1 por
llamadas reales sin tocar la UI:

| Función mock (`lib/mock-services.ts`) | Reemplazar por |
| --- | --- |
| `subirImagenPlantilla` / `subirImagenAuditoria` | Firebase Storage |
| `detectarCampos` | Servicio de visión / IA que ubica campos en la plantilla |
| `analizarFormulario` | Servicio de visión / IA que compara la foto contra la plantilla |
| `guardarPlantilla` | Firestore — colección `plantillas` |
| `guardarResultado` (vía `store.registrarDecision`) | Firestore — colección `auditorias` |

Las interfaces de `types/index.ts` (`Plantilla`, `Campo`, `ResultadoAuditoria`)
son el contrato de datos y no deberían cambiar al conectar Firebase.

## Deploy

El proyecto no requiere configuración adicional para desplegarse en
[Vercel](https://vercel.com/new): basta con importar el repositorio.
