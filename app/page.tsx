import Link from "next/link";
import Image from "next/image";
import { Button, Claqueta, Section, SectionTitle, Tag } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Poster from "@/components/Poster";
import ProjectCard from "@/components/ProjectCard";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import BestsellerSection from "@/components/BestsellerSection";
import {
  proyectos,
  funciones,
  episodios,
  documentales,
  colaboradores,
  textoProductora,
  tituloProyecto,
} from "@/data/content";
import { formatFechaCorta, estadoFuncion, esFutura } from "@/lib/format";

// próximas 3 funciones futuras ordenadas por fecha
const proximas = [...funciones]
  .filter((f) => esFutura(f.fecha))
  .sort((a, b) => a.fecha.localeCompare(b.fecha))
  .slice(0, 3);

const ultimoEpisodio = episodios[0];
const destacados = proyectos.filter((p) => p.destacado).slice(0, 4);
const docDestacado =
  documentales.find((d) => d.estado === "publicado") ?? documentales[0];
const produccionHero = proyectos.find((p) => p.estado === "en-gira") ?? proyectos[0];

export default function Home() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="border-b border-borde bg-black">
        <div className="wrap flex flex-col items-center py-12 md:py-16">
          {/* Imagen de cabecera COMPLETA, sin recortar */}
          <Reveal className="w-full">
            <Image
              src="/cabecera.jpg"
              alt="Mister Chaise Longue"
              width={900}
              height={1600}
              priority
              sizes="(max-width: 768px) 90vw, 480px"
              className="mx-auto h-auto max-h-[80vh] w-auto max-w-full rounded-xl"
            />
          </Reveal>

          {/* Texto */}
          <Reveal delay={120} className="mt-10 flex flex-col items-center text-center">
            <Tag tone="rojo" className="mb-5">
              Ahora en gira · {produccionHero.titulo}
            </Tag>
            <h1 className="max-w-4xl font-display text-6xl leading-[0.9] text-blanco sm:text-7xl md:text-8xl">
              Teatro, cine y una{" "}
              <span className="brush text-mostaza">tumbona</span> para contarlo
            </h1>
            <p className="mt-6 max-w-xl text-lg text-gris">
              Productora española de teatro y audiovisual. Espectáculos en gira,
              documentales y un podcast semanal presentado por Nacho Guerreros.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/gira" variant="mostaza">
                Ver fechas
              </Button>
              <Button href="/podcast" variant="rojo">
                Escuchar el podcast
              </Button>
            </div>
          </Reveal>
        </div>
        <Claqueta />
      </section>

      {/* ---------- BESTSELLER — OBRA DESTACADA ---------- */}
      <BestsellerSection />

      {/* ---------- AHORA EN GIRA ---------- */}
      <Section tone="light">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionTitle kicker="Agenda" highlight="gira">
              Ahora en
            </SectionTitle>
          </Reveal>
          <Reveal delay={100}>
            <Button href="/gira" variant="ghost">
              Todas las fechas
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {proximas.map((f, i) => {
            const fc = formatFechaCorta(f.fecha);
            const est = estadoFuncion[f.estado];
            return (
              <Reveal key={f.id} delay={i * 90}>
                <div className="flex h-full flex-col rounded-xl border border-borde bg-ceniza p-6 transition-colors hover:border-mostaza">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-5xl text-mostaza">
                      {fc.dia}
                    </span>
                    <span className="font-display text-2xl text-blanco">
                      {fc.mes}
                    </span>
                    <span className="ml-auto text-sm text-gris">
                      {fc.anio}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl leading-none">
                    {tituloProyecto(f.proyectoSlug)}
                  </h3>
                  <p className="mt-1 text-sm text-gris">
                    {f.ciudad} · {f.sala}
                    {f.hora ? ` · ${f.hora}` : ""}
                  </p>
                  <div className="mt-6 flex items-center justify-between">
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
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Claqueta />

      {/* ---------- ÚLTIMO EPISODIO DEL PODCAST ---------- */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <Tag tone="rojo" className="mb-4">
              Nuevo episodio
            </Tag>
            <SectionTitle highlight="podcast">El</SectionTitle>
            <p className="mt-5 text-gris">
              Cada semana, una conversación larga y sin prisas sobre cine,
              teatro, deporte, filosofía y actualidad. Presentado por{" "}
              <span className="text-blanco">Nacho Guerreros</span>.
            </p>
            <div className="mt-6 rounded-lg border border-borde bg-black/40 p-5">
              <p className="text-xs uppercase tracking-widest text-mostaza">
                Episodio {ultimoEpisodio.numero}
              </p>
              <p className="mt-1 font-display text-2xl leading-none">
                {ultimoEpisodio.titulo}
              </p>
              <p className="mt-1 text-sm text-gris">
                Con {ultimoEpisodio.invitado}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button href="/podcast" variant="mostaza">
                Todos los episodios
              </Button>
              <Button href="/podcast" variant="ghost">
                Suscribirse
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <Poster
              src="/podcast/portada.png"
              title="MCL Podcast"
              ratio="16/9"
              fit="contain"
              className="rounded-xl"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </Reveal>
        </div>
      </Section>

      {/* ---------- PROYECTOS DESTACADOS ---------- */}
      <Section tone="light">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <SectionTitle kicker="En escena y en pantalla" highlight="destacados">
              Proyectos
            </SectionTitle>
          </Reveal>
          <Reveal delay={100}>
            <Button href="/proyectos" variant="ghost">
              Ver todos
            </Button>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <ProjectCard proyecto={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Claqueta />

      {/* ---------- DOCUMENTAL DESTACADO ---------- */}
      {docDestacado && (
        <Section>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <YouTubeEmbed
                id={docDestacado.trailerYoutubeId ?? ""}
                title={`Tráiler — ${docDestacado.titulo}`}
              />
            </Reveal>
            <Reveal delay={120}>
              <Tag tone="mostaza" className="mb-4">
                Documental
              </Tag>
              <SectionTitle highlight={docDestacado.titulo}></SectionTitle>
              <p className="mt-5 line-clamp-5 text-gris">
                {docDestacado.sinopsis}
              </p>
              <div className="mt-6">
                <Button href="/documentales" variant="rojo">
                  Ver documentales
                </Button>
              </div>
            </Reveal>
          </div>
        </Section>
      )}

      {/* ---------- SOBRE LA PRODUCTORA ---------- */}
      <Section tone="light">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-display text-3xl leading-tight text-blanco sm:text-4xl md:text-5xl">
              {textoProductora.titular}
            </p>
            <div className="mt-8">
              <Button href="/equipo" variant="mostaza">
                Quiénes somos
              </Button>
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ---------- COLABORADORES ---------- */}
      <section className="border-t border-borde bg-black">
        <div className="wrap py-12">
          <p className="mb-8 text-center text-xs uppercase tracking-[0.3em] text-gris">
            Teatros y colaboradores
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {colaboradores.map((c) => (
              <span
                key={c}
                className="font-display text-xl text-neutral-500 transition-colors hover:text-blanco"
                title="Logo placeholder"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
