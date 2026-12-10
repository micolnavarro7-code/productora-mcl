import { Button, Claqueta, Tag } from "@/components/ui";
import Reveal from "@/components/Reveal";
import PhotoMarquee from "@/components/PhotoMarquee";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { bestseller } from "@/data/content";

/**
 * Sección destacada "bestseller": la obra estrella de la compañía.
 * Título + descripción + datos de apoyo, galería de fotos (con lightbox)
 * y vídeos. El contenido se edita en `bestseller` (data/content.ts).
 */
export default function BestsellerSection() {
  const b = bestseller;
  const parrafos = b.descripcion.split("\n\n");

  return (
    <section className="relative overflow-hidden border-y border-mostaza/30 bg-humo">
      {/* Resplandor mostaza sutil de fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[120%] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(closest-side,#DF990F,transparent)" }}
      />
      <div className="wrap relative py-16 sm:py-24">
        {/* Cabecera */}
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <Reveal>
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
          </Reveal>

          {b.proyectoSlug && (
            <Reveal delay={100}>
              <Button href={`/proyectos/${b.proyectoSlug}`} variant="mostaza">
                Ver la obra
              </Button>
            </Reveal>
          )}
        </div>

        {/* Descripción + logros */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr] lg:gap-12">
          <Reveal>
            <div className="space-y-4 text-lg leading-relaxed text-gris">
              {parrafos.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          {b.logros && b.logros.length > 0 && (
            <Reveal delay={120}>
              <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {b.logros.map((l) => (
                  <li
                    key={l}
                    className="rounded-xl border border-borde bg-ceniza px-5 py-4 font-display text-2xl leading-none text-mostaza"
                  >
                    {l}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>

        {/* Ficha de reparto / equipo */}
        {b.ficha && b.ficha.length > 0 && (
          <Reveal>
            <dl className="mt-10 grid gap-x-10 gap-y-3 border-t border-borde pt-8 sm:grid-cols-2">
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
          </Reveal>
        )}

        {/* Nota (fechas / libro) */}
        {b.nota && (
          <Reveal>
            <p className="mt-8 rounded-xl border border-borde bg-ceniza p-5 text-sm leading-relaxed text-gris">
              {b.nota}
            </p>
          </Reveal>
        )}

        {/* Galería de fotos */}
        {b.galeria.length > 0 && (
          <div className="mt-12">
            <Reveal>
              <h3 className="mb-6 font-display text-3xl text-blanco">
                Galería
              </h3>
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
  );
}
