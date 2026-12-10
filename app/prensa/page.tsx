import type { Metadata } from "next";
import { Button, Section, SectionTitle } from "@/components/ui";
import Reveal from "@/components/Reveal";
import { prensa } from "@/data/content";
import { site } from "@/lib/site";
import { formatFecha } from "@/lib/format";

export const metadata: Metadata = {
  title: "Prensa",
  description:
    "Sala de prensa de Mister Chaise Longue: recortes, entrevistas y kit de prensa descargable.",
  openGraph: {
    title: "Prensa — Mister Chaise Longue",
    description:
      "Recortes, entrevistas y kit de prensa descargable de la productora.",
  },
};

export default function PrensaPage() {
  return (
    <Section>
      <Reveal>
        <SectionTitle as="h1" kicker="Sala de prensa" highlight="prensa">
          Mister Chaise Longue en
        </SectionTitle>
        <p className="mt-6 max-w-prose text-lg text-gris">
          Material para medios y profesionales. Descarga el kit de prensa o
          escríbenos para solicitar entrevistas, imágenes y dossiers.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Button href="/prensa/kit-de-prensa-mcl.pdf" variant="mostaza">
            Descargar kit de prensa (PDF)
          </Button>
          <a
            href={`mailto:${site.emailPrensa}`}
            className="text-sm font-semibold text-blanco underline-offset-4 hover:text-mostaza hover:underline"
          >
            Contacto de prensa: {site.emailPrensa}
          </a>
        </div>
      </Reveal>

      <div className="mt-14 space-y-4">
        {prensa.map((r, i) => (
          <Reveal key={r.titular + i} delay={i * 60}>
            <article className="flex flex-col gap-3 rounded-xl border border-borde bg-ceniza p-6 transition-colors hover:border-mostaza sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs uppercase tracking-wider">
                  <span className="font-semibold text-mostaza">{r.medio}</span>
                  <span className="text-gris">·</span>
                  <span className="text-gris">{formatFecha(r.fecha)}</span>
                </div>
                <h2 className="mt-2 font-display text-2xl leading-tight text-blanco">
                  {r.titular}
                </h2>
              </div>
              {r.url && (
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-semibold uppercase tracking-wide text-mostaza hover:underline"
                >
                  Leer →
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
