"use client";

import { formatFechaCorta } from "@/lib/format";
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
          const detalle = [f.sala, f.hora].filter(Boolean).join(" · ");
          return (
            <li key={i} className="w-72 shrink-0">
              <div className="flex h-full flex-col rounded-xl border border-borde bg-black p-6 text-blanco shadow-lg transition-colors duration-200 hover:border-mostaza">
                {/* Fecha grande */}
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-6xl leading-none text-mostaza">
                    {fc.dia}
                  </span>
                  <div className="flex flex-col leading-none">
                    <span className="font-display text-2xl">{fc.mes}</span>
                    <span className="text-xs text-gris">{fc.anio}</span>
                  </div>
                </div>

                {/* Lugar grande */}
                <p className="mt-5 font-display text-3xl leading-none">
                  {f.ciudad}
                </p>
                {detalle && (
                  <p className="mt-1 text-sm text-gris">{detalle}</p>
                )}

                {/* Obra pequeña abajo */}
                <p className="mt-auto pt-6 text-xs font-semibold uppercase tracking-[0.25em] text-gris">
                  {tituloProyecto(f.proyectoSlug)}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
