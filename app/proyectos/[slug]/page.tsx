import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button, Claqueta, Section, Tag } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Poster from "@/components/Poster";
import Gallery from "@/components/Gallery";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import {
  proyectos,
  funciones,
  getProyecto,
  funcionesDeProyecto,
} from "@/data/content";
import { estadoProyecto, formatFecha, estadoFuncion, esFutura } from "@/lib/format";

// El cálculo de "fecha futura" usa new Date(): se hace una sola vez en build
// (fuera del render) para cumplir con Cache Components de Next.
const idsFuturas = new Set(
  funciones.filter((f) => esFutura(f.fecha)).map((f) => f.id)
);

export function generateStaticParams() {
  return proyectos.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProyecto(slug);
  if (!p) return { title: "Proyecto no encontrado" };
  return {
    title: p.titulo,
    description: p.sinopsisCorta,
    openGraph: {
      title: `${p.titulo} · Mister Chaise Longue`,
      description: p.sinopsisCorta,
    },
  };
}

export default async function ProyectoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProyecto(slug);
  if (!p) notFound();

  const fechas = funcionesDeProyecto(p.slug)
    .filter((f) => idsFuturas.has(f.id))
    .sort((a, b) => a.fecha.localeCompare(b.fecha));

  // ¿La galería tiene fotos reales (rutas) o etiquetas placeholder?
  const galeriaReal =
    p.galeria.length > 0 &&
    (p.galeria[0].startsWith("/") || p.galeria[0].startsWith("http"));

  return (
    <>
      {/* Hero de ficha */}
      <Section className="pb-10">
        <div className="grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <Reveal>
            <Poster
              src={p.cartel}
              title={p.titulo}
              ratio="2/3"
              fit="contain"
              className="rounded-xl"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </Reveal>
          <Reveal delay={120} className="flex flex-col justify-center">
            <div className="mb-4 flex flex-wrap gap-2">
              <Tag tone="neutro">
                {p.tipo === "teatro" ? "Teatro" : "Audiovisual"}
              </Tag>
              <Tag tone={p.estado === "proximamente" ? "rojo" : "mostaza"}>
                {estadoProyecto[p.estado]}
              </Tag>
              <Tag tone="neutro">{p.anio}</Tag>
            </div>
            <h1 className="font-display text-5xl leading-[0.9] text-blanco sm:text-6xl md:text-7xl">
              {p.titulo}
            </h1>
            <p className="mt-3 text-sm uppercase tracking-widest text-mostaza">
              {p.genero}
            </p>
            <p className="mt-6 max-w-xl text-lg text-gris">
              {p.sinopsisCorta}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              {p.dossierUrl && (
                <Button href={p.dossierUrl} variant="mostaza">
                  Descargar dossier (PDF)
                </Button>
              )}
              <Button href="/gira" variant="rojo">
                Ver fechas de gira
              </Button>
            </div>
          </Reveal>
        </div>
      </Section>

      <Claqueta />

      {/* Sinopsis completa */}
      <Section className="pb-10">
        <Reveal>
          <h2 className="mb-5 font-display text-3xl text-mostaza">Sinopsis</h2>
          <p className="max-w-prose text-lg leading-relaxed text-gris">
            {p.sinopsis}
          </p>
        </Reveal>
      </Section>

      {/* Fichas */}
      <Section tone="light">
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="mb-5 font-display text-3xl text-mostaza">
              Ficha artística
            </h2>
            <dl className="space-y-3">
              {p.fichaArtistica.map((f, i) => (
                <div
                  key={i}
                  className="flex flex-col border-b border-borde pb-3 sm:flex-row sm:gap-4"
                >
                  <dt className="w-44 shrink-0 text-sm uppercase tracking-wider text-gris">
                    {f.rol}
                  </dt>
                  <dd className="text-blanco">{f.nombre}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="mb-5 font-display text-3xl text-mostaza">
              Ficha técnica
            </h2>
            <dl className="space-y-3">
              {p.fichaTecnica.map((f, i) => (
                <div
                  key={i}
                  className="flex flex-col border-b border-borde pb-3 sm:flex-row sm:gap-4"
                >
                  <dt className="w-44 shrink-0 text-sm uppercase tracking-wider text-gris">
                    {f.rol}
                  </dt>
                  <dd className="text-blanco">{f.nombre}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>

      {/* Tráiler */}
      {p.trailerYoutubeId && (
        <Section>
          <Reveal>
            <h2 className="mb-6 font-display text-3xl text-mostaza">Tráiler</h2>
            <YouTubeEmbed
              id={p.trailerYoutubeId}
              title={`Tráiler — ${p.titulo}`}
            />
          </Reveal>
        </Section>
      )}

      {/* Galería */}
      {p.galeria.length > 0 && (
        <Section tone="light">
          <Reveal>
            <h2 className="mb-6 font-display text-3xl text-mostaza">Galería</h2>
          </Reveal>
          {galeriaReal ? (
            // Fotos reales: galería con lightbox (ampliar al pulsar).
            <Reveal>
              <Gallery fotos={p.galeria} titulo={p.titulo} />
            </Reveal>
          ) : (
            // Etiquetas placeholder (hasta que se suban las fotos reales).
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {p.galeria.map((g, i) => (
                <Reveal key={i} delay={i * 60}>
                  <Poster src={g} title={g} ratio="16/9" className="rounded-lg" />
                </Reveal>
              ))}
            </div>
          )}
        </Section>
      )}

      {/* Fechas de gira vinculadas */}
      {fechas.length > 0 && (
        <Section>
          <Reveal>
            <h2 className="mb-6 font-display text-3xl text-mostaza">
              Próximas fechas
            </h2>
          </Reveal>
          <ul className="divide-y divide-borde border-y border-borde">
            {fechas.map((f) => {
              const est = estadoFuncion[f.estado];
              return (
                <li
                  key={f.id}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-display text-xl text-blanco">
                      {formatFecha(f.fecha)}
                      {f.hora ? ` · ${f.hora}` : ""}
                    </p>
                    <p className="text-sm text-gris">
                      {f.ciudad}
                      {f.sala ? ` · ${f.sala}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <Tag tone={est.tone}>{est.label}</Tag>
                    {f.estado !== "agotado" && f.entradasUrl && (
                      <Link
                        href={f.entradasUrl}
                        className="text-sm font-semibold uppercase tracking-wide text-mostaza hover:underline"
                      >
                        Entradas →
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      {/* Prensa y críticas */}
      {p.prensa && p.prensa.length > 0 && (
        <Section tone="light">
          <Reveal>
            <h2 className="mb-6 font-display text-3xl text-mostaza">
              Prensa y críticas
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2">
            {p.prensa.map((c, i) => (
              <Reveal key={i} delay={i * 80}>
                <blockquote className="h-full rounded-xl border border-borde bg-black/40 p-6">
                  <p className="text-lg italic leading-relaxed text-blanco">
                    {c.cita}
                  </p>
                  <footer className="mt-4 text-sm font-semibold uppercase tracking-wider text-mostaza">
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline"
                      >
                        {c.medio}
                      </a>
                    ) : (
                      c.medio
                    )}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* CTA volver */}
      <Section className="pt-0">
        <Button href="/proyectos" variant="ghost">
          ← Volver a proyectos
        </Button>
      </Section>
    </>
  );
}
