import type { Metadata } from "next";
import { Claqueta, Section, SectionTitle } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Poster from "@/components/Poster";
import PhotoMarquee from "@/components/PhotoMarquee";
import { equipo, equipoGaleria, textoProductora } from "@/data/content";

export const metadata: Metadata = {
  title: "Equipo · Quiénes somos",
  description:
    "Mister Chaise Longue es una productora española de teatro y audiovisual. Conoce al equipo que hay detrás de los espectáculos, los documentales y el podcast.",
  openGraph: {
    title: "Equipo · Quiénes somos — Mister Chaise Longue",
    description:
      "Conoce al equipo detrás de la productora: teatro, audiovisual, documentales y podcast.",
  },
};

export default function EquipoPage() {
  return (
    <>
      <Section>
        <Reveal>
          <SectionTitle as="h1" kicker="Quiénes somos" highlight="somos">
            Quiénes
          </SectionTitle>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-gris">
            {textoProductora.cuerpo}
          </p>
        </Reveal>
      </Section>

      <Claqueta />

      <Section tone="light">
        <Reveal>
          <h2 className="mb-10 font-display text-3xl text-blanco sm:text-4xl">
            El <span className="text-mostaza">equipo</span>
          </h2>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">
          {equipo.map((m, i) => (
            <Reveal key={m.nombre + i} delay={i * 70}>
              <article className="group h-full overflow-hidden rounded-xl border border-borde bg-ceniza transition-colors hover:border-mostaza">
                <Poster
                  title={m.nombre}
                  src={m.foto}
                  ratio="16/9"
                  fit="contain"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="p-5">
                  <h3 className="font-display text-2xl leading-none text-blanco">
                    {m.nombre}
                  </h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-mostaza">
                    {m.rol}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-gris">
                    {m.bio}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {equipoGaleria.length > 0 && (
        <>
          <Claqueta />
          <Section>
            <Reveal>
              <SectionTitle kicker="Entre bastidores" highlight="bastidores">
                Entre
              </SectionTitle>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-gris">
                Ensayos, rodajes, giras y vida de compañía. Pulsa una foto para
                ampliarla.
              </p>
            </Reveal>
            <div className="mt-10">
              <Reveal delay={80}>
                <PhotoMarquee
                  fotos={equipoGaleria}
                  titulo="Mister Chaise Longue"
                />
              </Reveal>
            </div>
          </Section>
        </>
      )}
    </>
  );
}
