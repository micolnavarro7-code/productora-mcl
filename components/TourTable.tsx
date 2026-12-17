"use client";

import { useMemo, useState } from "react";
import { Tag } from "@/components/ui";
import { formatFechaCorta, estadoFuncion } from "@/lib/format";
import { tituloProyecto, type Funcion } from "@/data/content";

const TODOS = "__todos__";

/** Función con el flag `pasada` ya calculado en el servidor (build). */
export type FuncionConEstado = Funcion & { pasada: boolean };

function Fila({ f }: { f: Funcion }) {
  const fc = formatFechaCorta(f.fecha);
  const est = estadoFuncion[f.estado];
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-borde bg-ceniza p-5 transition-colors hover:border-mostaza md:flex-row md:items-center md:gap-6 md:rounded-none md:border-x-0 md:border-t-0 md:bg-transparent md:px-2 md:py-5">
      {/* Fecha */}
      <div className="flex items-baseline gap-2 md:w-32 md:shrink-0">
        <span className="font-display text-4xl leading-none text-mostaza">
          {fc.dia}
        </span>
        <div className="flex flex-col leading-none">
          <span className="font-display text-xl text-blanco">{fc.mes}</span>
          <span className="text-xs text-gris">{fc.anio}</span>
        </div>
      </div>

      {/* Espectáculo + ciudad (en móvil) */}
      <div className="md:flex-1">
        <p className="font-display text-lg leading-none text-blanco">
          {tituloProyecto(f.proyectoSlug)}
        </p>
        <p className="mt-1 text-sm text-gris md:hidden">
          {f.ciudad}
          {f.sala ? ` · ${f.sala}` : ""}
          {f.hora ? ` · ${f.hora}` : ""}
        </p>
      </div>

      {/* Ciudad (desktop) */}
      <div className="hidden md:block md:w-32 md:shrink-0">
        <p className="font-semibold text-blanco">{f.ciudad}</p>
        {f.hora && <p className="text-xs text-gris">{f.hora}</p>}
      </div>

      {/* Sala (desktop) */}
      <div className="hidden text-sm text-gris md:block md:w-44 md:shrink-0">
        {f.sala}
      </div>

      {/* Estado */}
      <div className="md:w-40 md:shrink-0">
        <Tag tone={est.tone}>{est.label}</Tag>
      </div>

      {/* Entradas */}
      <div className="md:w-32 md:shrink-0 md:text-right">
        {f.estado === "agotado" ? (
          <span className="text-sm font-semibold uppercase tracking-wide text-gris">
            Agotado
          </span>
        ) : f.entradasUrl ? (
          <a
            href={f.entradasUrl}
            target={f.entradasUrl.startsWith("http") ? "_blank" : undefined}
            rel={
              f.entradasUrl.startsWith("http")
                ? "noopener noreferrer"
                : undefined
            }
            className="inline-flex items-center justify-center rounded-full bg-mostaza px-5 py-2 text-sm font-semibold uppercase tracking-wide text-negro transition-transform duration-200 hover:-translate-y-0.5 hover:bg-mostaza-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza"
          >
            Comprar
          </a>
        ) : (
          <span className="text-sm font-semibold uppercase tracking-wide text-gris">
            Próximamente
          </span>
        )}
      </div>
    </div>
  );
}

function FilaPasada({ f }: { f: Funcion }) {
  const est = estadoFuncion[f.estado];
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-borde py-3 text-sm last:border-b-0">
      <span className="w-28 shrink-0 text-gris">{formatFechaCorta(f.fecha).dia + " " + formatFechaCorta(f.fecha).mes + " " + formatFechaCorta(f.fecha).anio}</span>
      <span className="font-semibold text-blanco">
        {tituloProyecto(f.proyectoSlug)}
      </span>
      <span className="text-gris">
        · {f.ciudad}
        {f.sala ? ` · ${f.sala}` : ""}
      </span>
      <span className="ml-auto">
        <Tag tone={est.tone}>{est.label}</Tag>
      </span>
    </div>
  );
}

export default function TourTable({
  funciones,
}: {
  funciones: FuncionConEstado[];
}) {
  const [filtro, setFiltro] = useState<string>(TODOS);

  // espectáculos presentes (únicos)
  const espectaculos = useMemo(() => {
    const slugs = Array.from(new Set(funciones.map((f) => f.proyectoSlug)));
    return slugs.map((slug) => ({ slug, titulo: tituloProyecto(slug) }));
  }, [funciones]);

  const { futuras, pasadas } = useMemo(() => {
    const base =
      filtro === TODOS
        ? funciones
        : funciones.filter((f) => f.proyectoSlug === filtro);
    const futuras = base
      .filter((f) => !f.pasada)
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
    const pasadas = base
      .filter((f) => f.pasada)
      .sort((a, b) => b.fecha.localeCompare(a.fecha));
    return { futuras, pasadas };
  }, [funciones, filtro]);

  return (
    <div>
      {/* Filtro por espectáculo */}
      <div className="mb-8 flex flex-wrap gap-2">
        <FiltroBtn
          activo={filtro === TODOS}
          onClick={() => setFiltro(TODOS)}
        >
          Todos los espectáculos
        </FiltroBtn>
        {espectaculos.map((e) => (
          <FiltroBtn
            key={e.slug}
            activo={filtro === e.slug}
            onClick={() => setFiltro(e.slug)}
          >
            {e.titulo}
          </FiltroBtn>
        ))}
      </div>

      {/* Cabecera de columnas (solo desktop) */}
      {futuras.length > 0 && (
        <div className="hidden border-b border-borde px-2 pb-3 text-xs uppercase tracking-wider text-gris md:flex md:gap-6">
          <span className="w-32 shrink-0">Fecha</span>
          <span className="flex-1">Espectáculo</span>
          <span className="w-32 shrink-0">Ciudad</span>
          <span className="w-44 shrink-0">Teatro / Sala</span>
          <span className="w-40 shrink-0">Estado</span>
          <span className="w-32 shrink-0 text-right">Entradas</span>
        </div>
      )}

      {/* Próximas fechas */}
      {futuras.length > 0 ? (
        <div className="flex flex-col gap-4 md:gap-0 md:divide-y md:divide-borde">
          {futuras.map((f) => (
            <Fila key={f.id} f={f} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-borde bg-ceniza p-8 text-center text-gris">
          No hay funciones programadas para este espectáculo. Vuelve pronto.
        </p>
      )}

      {/* Histórico plegado */}
      {pasadas.length > 0 && (
        <details className="group mt-12 rounded-xl border border-borde bg-humo">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-xl tracking-wide text-blanco transition-colors hover:text-mostaza">
            <span>Fechas pasadas ({pasadas.length})</span>
            <span className="text-mostaza transition-transform group-open:rotate-180">
              ▾
            </span>
          </summary>
          <div className="px-5 pb-5">
            {pasadas.map((f) => (
              <FilaPasada key={f.id} f={f} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

function FiltroBtn({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
        activo
          ? "border-mostaza bg-mostaza text-negro"
          : "border-borde text-blanco hover:border-mostaza hover:text-mostaza"
      }`}
    >
      {children}
    </button>
  );
}
