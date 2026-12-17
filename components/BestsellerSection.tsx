import { Claqueta, Section, Tag } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Poster from "@/components/Poster";
import PhotoMarquee from "@/components/PhotoMarquee";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { bestseller } from "@/data/content";

/**
 * Sección destacada "Bestseller":
 *  1) Banda BLANCA: cartel vertical a la izquierda + texto de la obra
 *     (título, subtítulo, descripción, logros y ficha) a la derecha.
 *  2) Banda NEGRA: galería de fotos animada (carrusel) + vídeos.
 * El contenido se edita en `bestseller` (data/content.ts).
 */
export default function BestsellerSection() {
  const b = bestseller;
  const parrafos = b.descripcion.split("\n\n");

  return (
    <>
      {/* ---------- BANDA BLANCA: cartel + descripción ---------- */}
      <Section tone="light">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
          {/* Cartel vertical */}
          <Reveal>
            <Poster
              src={b.poster}
              title={b.titulo}
              ratio="2/3"
              fit="contain"
              className="rounded-xl"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </Reveal>

          {/* Texto */}
          <Reveal delay={120} className="flex flex-col justify-center">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <Tag tone="mostaza">★ Obra destacada</Tag>
              <span className="kicker-rojo text-sm font-semibold uppercase tracking-[0.25em]">
                {b.kicker}
              </span>
            </div>

            <h2 className="font-display text-5xl leading-[0.9] text-blanco sm:text-6xl md:text-7xl">
              {b.titulo}
            </h2>
            {b.subtitulo && (
              <p className="mt-2 font-display text-2xl leading-tight text-mostaza sm:text-3xl">
                {b.subtitulo}
              </p>
            )}
            <p className="mt-3 text-sm uppercase tracking-widest text-gris">
              {b.genero}
            </p>

            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gris">
              {parrafos.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {b.logros && b.logros.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-3">
                {b.logros.map((l) => (
                  <li
                    key={l}
                    className="rounded-lg border border-borde bg-ceniza px-4 py-2 font-display text-xl leading-none text-mostaza"
                  >
                    {l}
                  </li>
                ))}
              </ul>
            )}

            {b.ficha && b.ficha.length > 0 && (
              <dl className="mt-8 space-y-3 border-t border-borde pt-6">
                {b.ficha.map((f, i) => (
                  <div
                    key={i}
                    className="flex flex-col border-b border-borde pb-3 sm:flex-row sm:gap-4"
                  >
                    <dt className="w-28 shrink-0 text-sm uppercase tracking-wider text-mostaza">
                      {f.rol}
                    </dt>
                    <dd className="text-blanco">{f.nombre}</dd>
                  </div>
                ))}
              </dl>
            )}

            {b.nota && (
              <p className="mt-6 text-sm leading-relaxed text-gris">{b.nota}</p>
            )}
          </Reveal>
        </div>
      </Section>

      {/* ---------- BANDA NEGRA: galería + vídeos ---------- */}
      <section className="relative overflow-hidden border-y border-mostaza/30 bg-humo">
        {/* Resplandor mostaza sutil de fondo */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[120%] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "radial-gradient(closest-side,#DF990F,transparent)" }}
        />
        <div className="wrap relative py-16 sm:py-24">
          {/* Galería de fotos (carrusel animado) */}
          {b.galeria.length > 0 && (
            <div>
              <Reveal>
                <div className="mb-6 flex items-center gap-3">
                  <Tag tone="mostaza">★ Bestseller</Tag>
                  <h3 className="font-display text-3xl text-blanco">Galería</h3>
                </div>
              </Reveal>
              <Reveal delay={80}>
                <PhotoMarquee fotos={b.galeria} titulo={b.titulo} />
              </Reveal>
            </div>
          )}

          {/* Vídeos */}
          {b.videos.length > 0 && (
            <div className="mt-14">
              <Reveal>
                <h3 className="mb-6 font-display text-3xl text-blanco">Vídeos</h3>
              </Reveal>
              <div className="grid gap-5 md:grid-cols-2">
                {b.videos.map((v, i) => (
                  <Reveal key={v.youtubeId + i} delay={i * 90}>
                    <YouTubeEmbed id={v.youtubeId} title={v.titulo} />
                    <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-gris">
                      {v.titulo}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
        <Claqueta />
      </section>
    </>
  );
}
