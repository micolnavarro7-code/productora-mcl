import type { Metadata } from "next";
import { Claqueta, Section, SectionTitle } from "@/components/ui";
import Reveal from "@/components/Reveal";
import TourTable, { type FuncionConEstado } from "@/components/TourTable";
import { funciones } from "@/data/content";
import { esFutura } from "@/lib/format";

// El split futuras/pasadas se calcula en build (servidor), no en el cliente.
const funcionesConEstado: FuncionConEstado[] = funciones.map((f) => ({
  ...f,
  pasada: !esFutura(f.fecha),
}));

export const metadata: Metadata = {
  title: "Gira",
  description:
    "Próximas fechas de los espectáculos de Mister Chaise Longue: ciudad, teatro, estado de entradas y enlace de compra. Consulta también el histórico de funciones.",
  openGraph: {
    title: "Gira · Mister Chaise Longue",
    description:
      "Próximas fechas de nuestros espectáculos: ciudad, teatro y entradas.",
  },
};

export default function GiraPage() {
  return (
    <>
      <Section className="pb-8">
        <Reveal>
          <SectionTitle as="h1" kicker="Agenda" highlight="gira">
            Próximas fechas de
          </SectionTitle>
          <p className="mt-5 max-w-2xl text-gris">
            Estas son las próximas funciones de nuestros espectáculos. Filtra
            por título, consulta el estado de las entradas y compra tu localidad.
            Al final encontrarás el histórico de fechas pasadas.
          </p>
        </Reveal>
      </Section>

      <Claqueta />

      <Section className="pt-12">
        <Reveal>
          <TourTable funciones={funcionesConEstado} />
        </Reveal>
      </Section>
    </>
  );
}
