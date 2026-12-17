import type { Metadata } from "next";
import Link from "next/link";
import { Claqueta, Section, SectionTitle, Tag } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Poster from "@/components/Poster";
import ProjectCard from "@/components/ProjectCard";
import { proyectos, documentales } from "@/data/content";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Espectáculos de teatro y proyectos audiovisuales de Mister Chaise Longue: Bestseller en gira, el próximo estreno Aurora y los documentales Héctor y Guerreros.",
  openGraph: {
    title: "Proyectos · Mister Chaise Longue",
    description:
      "Teatro y audiovisual de Mister Chaise Longue: Bestseller, Aurora y los documentales Héctor y Guerreros.",
  },
};

const teatro = proyectos.filter((p) => p.tipo === "teatro");

export default function ProyectosPage() {
  return (
    <>
      <Section className="pb-8">
        <Reveal>
          <SectionTitle as="h1" kicker="Teatro · Audiovisual" highlight="proyectos">
            Nuestros
          </SectionTitle>
          <p className="mt-5 max-w-2xl text-lg text-gris">
            Montajes teatrales que giran por toda España y proyectos
            audiovisuales con mirada propia. Explora cada ficha: cartel,
            sinopsis, equipo artístico y técnico, galería, tráiler y fechas.
          </p>
        </Reveal>
      </Section>

      <Claqueta />

      {/* ---------- TEATRO ---------- */}
      <Section tone="light" className="pt-10">
        <Reveal>
          <h2 className="mb-10 font-display text-3xl text-blanco sm:text-4xl">
            <span className="text-mostaza">Teatro</span>
          </h2>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {teatro.map((p, i) => (
            <Reveal key={p.slug} delay={i * 60}>
              <ProjectCard proyecto={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------- AUDIOVISUAL (DOCUMENTALES) ---------- */}
      {documentales.length > 0 && (
        <>
          <Claqueta />
          <Section>
            <Reveal>
              <h2 className="mb-3 font-display text-3xl text-blanco sm:text-4xl">
                <span className="text-mostaza">Audiovisual</span>
              </h2>
              <p className="mb-10 max-w-2xl text-gris">
                Nuestros documentales. Historias reales contadas con mirada
                propia.
              </p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {documentales.map((d, i) => (
                <Reveal key={d.slug} delay={i * 60}>
                  <Link
                    href="/documentales"
                    className="group block overflow-hidden rounded-xl border border-borde bg-ceniza transition-colors hover:border-mostaza focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza"
                  >
                    <div className="relative overflow-hidden">
                      <div className="absolute left-3 top-3 z-10 flex gap-2">
                        <Tag tone="neutro">Documental</Tag>
                        {d.estado === "proximamente" && (
                          <Tag tone="rojo">Próximamente</Tag>
                        )}
                      </div>
                      <div className="transition-transform duration-500 group-hover:scale-[1.04]">
                        <Poster src={d.poster} title={d.titulo} fit="contain" />
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-2xl leading-none text-blanco transition-colors group-hover:text-mostaza">
                        {d.titulo}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm text-gris">
                        {d.sinopsis}
                      </p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Section>
        </>
      )}
    </>
  );
}
