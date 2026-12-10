import type { Metadata } from "next";
import { Section, SectionTitle } from "@/components/ui";
import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contacto y contratación",
  description:
    "Contacta con Mister Chaise Longue para contratación y distribución de espectáculos, prensa o cualquier consulta.",
  openGraph: {
    title: "Contacto y contratación — Mister Chaise Longue",
    description:
      "Contratación y distribución de espectáculos, prensa y consultas generales.",
  },
};

export default function ContactoPage() {
  return (
    <Section>
      <Reveal>
        <SectionTitle as="h1" kicker="Hablemos" highlight="contratación">
          Contacto y
        </SectionTitle>
        <p className="mt-6 max-w-prose text-lg text-gris">
          ¿Quieres programar uno de nuestros espectáculos, solicitar material de
          prensa o proponernos un proyecto? Escríbenos.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <Reveal>
          <ContactForm emailDestino={site.emailContratacion} />
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-8">
            <div>
              <h2 className="font-display text-xl tracking-wide text-mostaza">
                Contratación y distribución
              </h2>
              <a
                href={`mailto:${site.emailContratacion}`}
                className="mt-1 block text-lg text-blanco hover:underline"
              >
                {site.emailContratacion}
              </a>
            </div>
            <div>
              <h2 className="font-display text-xl tracking-wide text-mostaza">
                Prensa
              </h2>
              <a
                href={`mailto:${site.emailPrensa}`}
                className="mt-1 block text-lg text-blanco hover:underline"
              >
                {site.emailPrensa}
              </a>
            </div>
            <div>
              <h2 className="font-display text-xl tracking-wide text-mostaza">
                General
              </h2>
              <a
                href={`mailto:${site.email}`}
                className="mt-1 block text-lg text-blanco hover:underline"
              >
                {site.email}
              </a>
            </div>
            <div>
              <h2 className="font-display text-xl tracking-wide text-mostaza">
                Redes
              </h2>
              <ul className="mt-2 space-y-1 text-lg text-blanco">
                <li>
                  <a
                    href={site.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-mostaza"
                  >
                    Instagram {site.social.instagram.handle}
                  </a>
                </li>
                <li>
                  <a
                    href={site.social.youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-mostaza"
                  >
                    YouTube {site.social.youtube.handle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
