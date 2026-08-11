import { ReactNode } from "react";

/**
 * En mobile, ocupa todo el ancho. En pantallas >= sm, centra el contenido
 * en una columna tipo "phone frame" para que la app se vea intencional
 * en tablet/desktop en lugar de estirarse a lo ancho.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh bg-app-bg sm:flex sm:items-center sm:justify-center sm:py-8">
      <div className="scrollbar-none mx-auto flex min-h-dvh w-full max-w-md flex-col bg-app-bg sm:min-h-[calc(100dvh-4rem)] sm:max-h-[900px] sm:overflow-y-auto sm:overflow-x-hidden sm:rounded-[2.5rem] sm:border-8 sm:border-ink sm:shadow-2xl">
        {children}
      </div>
    </div>
  );
}
