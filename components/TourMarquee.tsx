"use client";

import { Tag } from "@/components/ui";
import { formatFechaCorta, estadoFuncion } from "@/lib/format";
import { tituloProyecto, type Funcion } from "@/data/content";

/**
 * Carrusel animado de próximas fechas de gira (se desplaza solo).
 * - Se pausa al pasar el ratón; respeta "reduce motion".
 * - Reutiliza la animación .marquee / .marquee-track de globals.css.
 * La velocidad se adapta al nº de fechas (~6 s por tarjeta).
 */
export default function TourMarquee({ funciones }: { funciones: Funcion[] }) {
  if (funciones.length === 0) return null;

  // Duplicamos la lista para que el bucle sea continuo (sin saltos).
  const tira = [...funciones, ...funciones];
  const duracion = Math.max(30, funciones.length * 6); // segundos

  return (
    <div
      className="marquee group relative overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)",
      }}
    >
      <ul
        className="marquee-track flex w-max gap-4"
        style={{ animationDuration: `${duracion}s` }}
      >
        {tira.map((f, i) => {
          const fc = formatFechaCorta(f.fecha);
          const est = estadoFuncion[f.estado];
          return (
            <li key={i} className="w-72 shrink-0">
              <div className="flex h-full flex-col rounded-xl border border-borde bg-ceniza p-6 transition-colors hover:border-mostaza">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-5xl leading-none text-mostaza">
                    {fc.dia}
                  </span>
                  <span className="font-display text-2xl text-blanco">
                    {fc.mes}
                  </span>
                  <span className="ml-auto text-sm text-gris">{fc.anio}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-none text-blanco">
                  {tituloProyecto(f.proyectoSlug)}
                </h3>
                <p className="mt-1 text-sm text-gris">
                  {f.ciudad}
                  {f.sala ? ` · ${f.sala}` : ""}
                  {f.hora ? ` · ${f.hora}` : ""}
                </p>
                <div className="mt-6">
                  <Tag tone={est.tone}>{est.label}</Tag>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
