import { Claqueta, Section } from "./ui";

/**
 * Maquetación común para páginas legales (texto largo, legible).
 * El contenido es PLACEHOLDER: debe revisarlo un asesor legal antes
 * de publicar y completarse con los datos reales del titular.
 */
export default function LegalLayout({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Section className="pb-6">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-rojo">
          Información legal
        </p>
        <h1 className="font-display text-5xl text-blanco sm:text-6xl">
          {title}
        </h1>
        {updated && (
          <p className="mt-3 text-sm text-gris">
            Última actualización: {updated}
          </p>
        )}
      </Section>
      <Claqueta />
      <Section className="pt-10">
        <div className="legal-prose max-w-3xl space-y-5 text-gris">
          <p className="rounded-lg border border-rojo/40 bg-rojo/10 p-4 text-sm text-blanco">
            ⚠️ <strong>Texto de ejemplo (placeholder).</strong> Debe revisarse
            por un profesional y completarse con los datos reales del titular
            antes de publicar.
          </p>
          {children}
        </div>
      </Section>
    </>
  );
}
