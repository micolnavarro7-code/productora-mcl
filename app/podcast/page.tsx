import type { Metadata } from "next";
import { Button, Claqueta, Section, SectionTitle, Tag } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Poster from "@/components/Poster";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { podcastInfo, episodios } from "@/data/content";
import { formatFecha } from "@/lib/format";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Podcast",
  description: podcastInfo.descripcion,
  openGraph: {
    title: `Podcast · ${site.name}`,
    description: podcastInfo.descripcion,
  },
};

const destacado = episodios[0];
const resto = episodios.slice(1);

export default function PodcastPage() {
  return (
    <>
      {/* ---------- CABECERA ---------- */}
      <Section>
        <Reveal>
          <SectionTitle as="h1" kicker="Podcast semanal" highlight="Chaise Longue">
            El podcast de Mister
          </SectionTitle>
          <p className="mt-6 max-w-2xl text-lg text-gris">
            {podcastInfo.descripcion}
          </p>
        </Reveal>
      </Section>

      {/* ---------- PRESENTADOR ---------- */}
      <Section tone="light">
        <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
          <Reveal>
            <Poster
              src={podcastInfo.fotoPortada}
              title={podcastInfo.presentador}
              ratio="1/1"
              fit="contain"
              className="w-full max-w-xs rounded-xl"
              sizes="(max-width: 768px) 80vw, 320px"
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="text-xs uppercase tracking-[0.3em] text-rojo">
              Presentador
            </p>
            <h2 className="mt-2 font-display text-4xl text-blanco sm:text-5xl">
              {podcastInfo.presentador}
            </h2>
            <p className="mt-4 max-w-xl text-gris">
              {podcastInfo.bioPresentador}
            </p>
          </Reveal>
        </div>
      </Section>

      <Claqueta />

      {/* ---------- EPISODIO DESTACADO ---------- */}
      <Section>
        <Reveal>
          <Tag tone="rojo" className="mb-4">
            Nuevo episodio
          </Tag>
        </Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <Reveal>
            <YouTubeEmbed
              id={destacado.youtubeId}
              title={`Episodio ${destacado.numero}: ${destacado.titulo}`}
            />
          </Reveal>
          <Reveal delay={120}>
            <p className="font-display text-2xl text-mostaza">
              Episodio {destacado.numero}
            </p>
            <h2 className="mt-1 font-display text-4xl leading-none text-blanco sm:text-5xl">
              {destacado.titulo}
            </h2>
            <p className="mt-3 text-sm text-gris">
              Con {destacado.invitado} · {destacado.duracion}
            </p>
            <p className="mt-4 text-gris">{destacado.descripcion}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {destacado.temas.map((t) => (
                <Tag key={t} tone="neutro">
                  {t}
                </Tag>
              ))}
            </div>

            {/* Plataformas */}
            <div className="mt-8">
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gris">
                Escúchalo en
              </p>
              <div className="flex flex-wrap gap-3">
                <Button href={site.social.youtube.url} variant="rojo">
                  Suscribirse al canal
                </Button>
                {podcastInfo.plataformas.map((p) => (
                  <Button key={p.nombre} href={p.url} variant="ghost">
                    {p.nombre}
                  </Button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Claqueta />

      {/* ---------- MÁS EPISODIOS ---------- */}
      <Section tone="light">
        <Reveal>
          <SectionTitle kicker="Archivo" highlight="episodios">
            Todos los
          </SectionTitle>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {resto.map((ep, i) => (
            <Reveal key={ep.id} delay={i * 70}>
              <article className="flex h-full flex-col rounded-xl border border-borde bg-ceniza p-4 transition-colors hover:border-mostaza">
                <YouTubeEmbed
                  id={ep.youtubeId}
                  title={`Episodio ${ep.numero}: ${ep.titulo}`}
                />
                <div className="mt-4 flex flex-1 flex-col">
                  <p className="font-display text-xl text-mostaza">
                    Episodio {ep.numero}
                  </p>
                  <h3 className="font-display text-2xl leading-none text-blanco">
                    {ep.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-gris">Con {ep.invitado}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">
                    {formatFecha(ep.fecha)} · {ep.duracion}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {ep.temas.map((t) => (
                      <Tag key={t} tone="neutro">
                        {t}
                      </Tag>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
