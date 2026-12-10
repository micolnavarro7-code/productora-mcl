import type { Metadata } from "next";
import { Claqueta, Section, SectionTitle } from "@/components/ui";
import Reveal from "@/components/Reveal";
import ProjectFilter from "@/components/ProjectFilter";
import { proyectos } from "@/data/content";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Espectáculos de teatro y proyectos audiovisuales de Mister Chaise Longue. Filtra por teatro o audiovisual y descubre carteles, sinopsis y fichas.",
  openGraph: {
    title: "Proyectos · Mister Chaise Longue",
    description:
      "Espectáculos de teatro y proyectos audiovisuales de Mister Chaise Longue.",
  },
};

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

      <Section tone="light" className="pt-10">
        <ProjectFilter proyectos={proyectos} />
      </Section>
    </>
  );
}
