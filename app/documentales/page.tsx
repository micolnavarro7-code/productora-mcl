import type { Metadata } from "next";
import { Button, Claqueta, Section, SectionTitle, Tag } from "@/components/ui";
import Reveal from "@/components/Reveal";
import Poster from "@/components/Poster";
import Gallery from "@/components/Gallery";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { documentales } from "@/data/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Documentales",
  description:
    "Documentales producidos por Mister Chaise Longue: no ficción con mirada propia. Tráilers, fichas técnicas, festivales y dónde verlos.",
  openGraph: {
    title: `Documentales · ${site.name}`,
    description:
      "Documentales producidos por Mister Chaise Longue: tráilers, fichas técnicas, festivales y dónde verlos.",
  },
};

export default function DocumentalesPage() {
  return (
    <>
      {/* ---------- CABECERA ---------- */}
      <Section>
        <Reveal>
          <SectionTitle as="h1" kicker="No ficción" highlight="documentales">
            Nuestros
          </SectionTitle>
          <p className="mt-6 max-w-2xl text-lg text-gris">
            Historias reales contadas con mirada propia. Tráilers, fichas
            técnicas, recorrido por festivales y dónde verlos.
          </p>
        </Reveal>
      </Section>

      {documentales.map((d, i) => {
        const invertido = i % 2 === 1;
        return (
          <div key={d.slug}>
            <Claqueta />
            <Section tone={i % 2 === 0 ? "dark" : "light"}>
              {d.estado === "publicado" ? (
                <>
                <div className="grid items-start gap-10 lg:grid-cols-2">
                  <Reveal className={invertido ? "lg:order-2" : ""}>
                    {d.trailerYoutubeId ? (
                      <YouTubeEmbed
                        id={d.trailerYoutubeId}
                        title={`Tráiler — ${d.titulo}`}
                      />
                    ) : (
                      <Poster
                        src={d.poster}
                        title={d.titulo}
                        ratio="2/3"
                        fit="contain"
                        className="mx-auto max-w-sm rounded-xl"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    )}
                  </Reveal>
                  <Reveal delay={120} className={invertido ? "lg:order-1" : ""}>
                    <Tag tone="mostaza" className="mb-4">
                      Documental {d.anio ? `· ${d.anio}` : ""}
                    </Tag>
                    <h2 className="font-display text-4xl leading-none text-blanco sm:text-5xl">
                      {d.titulo}
                    </h2>
                    <p className="mt-5 text-gris">{d.sinopsis}</p>

                    {/* Ficha técnica */}
                    <h3 className="mt-8 font-display text-xl text-mostaza">
                      Ficha técnica
                    </h3>
                    <dl className="mt-3 space-y-1.5 text-sm">
                      {d.fichaTecnica.map((f, idx) => (
                        <div key={idx} className="flex gap-3">
                          <dt className="w-40 shrink-0 text-gris">{f.rol}</dt>
                          <dd className="text-blanco">{f.nombre}</dd>
                        </div>
                      ))}
                    </dl>

                    {/* Dónde verlo */}
                    {d.dondeVer && d.dondeVer.length > 0 && (
                      <div className="mt-8">
                        <h3 className="mb-3 font-display text-xl text-mostaza">
                          Dónde verlo
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          {d.dondeVer.map((p) => (
                            <Button
                              key={p.plataforma}
                              href={p.url ?? "#"}
                              variant="ghost"
                            >
                              {p.plataforma}
                            </Button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Festivales */}
                    {d.festivales && d.festivales.length > 0 && (
                      <div className="mt-8">
                        <h3 className="mb-3 font-display text-xl text-mostaza">
                          Festivales
                        </h3>
                        <ul className="space-y-1.5 text-sm text-gris">
                          {d.festivales.map((f) => (
                            <li key={f} className="flex gap-2">
                              <span className="text-rojo">·</span>
                              {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Premios */}
                    {d.premios && d.premios.length > 0 && (
                      <div className="mt-8">
                        <h3 className="mb-3 font-display text-xl text-mostaza">
                          Premios
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {d.premios.map((p) => (
                            <Tag key={p} tone="mostaza">
                              {p}
                            </Tag>
                          ))}
                        </div>
                      </div>
                    )}
                  </Reveal>
                </div>

                {/* Galería del rodaje (se amplía al pulsar) */}
                {d.galeria && d.galeria.length > 0 && (
                  <div className="mt-12">
                    <Reveal>
                      <h3 className="mb-6 font-display text-2xl text-mostaza">
                        Fotos del rodaje
                      </h3>
                    </Reveal>
                    <Reveal delay={80}>
                      <Gallery fotos={d.galeria} titulo={d.titulo} />
                    </Reveal>
                  </div>
                )}
                </>
              ) : (
                /* ---------- PRÓXIMAMENTE ---------- */
                <div className="grid items-center gap-10 lg:grid-cols-2">
                  <Reveal className={invertido ? "lg:order-2" : ""}>
                    <Poster
                      src={d.poster}
                      title={d.titulo}
                      ratio="2/3"
                      fit="contain"
                      className="mx-auto max-w-sm rounded-xl"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </Reveal>
                  <Reveal delay={120} className={invertido ? "lg:order-1" : ""}>
                    <Tag tone="rojo" className="mb-4">
                      Próximamente
                    </Tag>
                    <h2 className="font-display text-4xl leading-none text-blanco sm:text-5xl">
                      {d.titulo}
                    </h2>
                    <p className="mt-5 text-gris">{d.sinopsis}</p>
                    {d.fichaTecnica.length > 0 && (
                      <dl className="mt-6 space-y-1.5 text-sm">
                        {d.fichaTecnica.map((f, idx) => (
                          <div key={idx} className="flex gap-3">
                            <dt className="w-40 shrink-0 text-gris">{f.rol}</dt>
                            <dd className="text-blanco">{f.nombre}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </Reveal>
                </div>
              )}
            </Section>
          </div>
        );
      })}
    </>
  );
}
