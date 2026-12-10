"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import type { Proyecto, TipoProyecto } from "@/data/content";

type Filtro = "todos" | TipoProyecto;

const filtros: { id: Filtro; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "teatro", label: "Teatro" },
  { id: "audiovisual", label: "Audiovisual" },
];

export default function ProjectFilter({
  proyectos,
}: {
  proyectos: Proyecto[];
}) {
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const visibles =
    filtro === "todos"
      ? proyectos
      : proyectos.filter((p) => p.tipo === filtro);

  return (
    <div>
      <div
        className="flex flex-wrap gap-3"
        role="tablist"
        aria-label="Filtrar proyectos"
      >
        {filtros.map((f) => {
          const activo = filtro === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={activo}
              onClick={() => setFiltro(f.id)}
              className={`rounded-full px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza ${
                activo
                  ? "bg-mostaza text-negro"
                  : "border border-borde text-gris hover:border-mostaza hover:text-blanco"
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((p, i) => (
          <Reveal key={p.slug} delay={i * 60}>
            <ProjectCard proyecto={p} />
          </Reveal>
        ))}
      </div>

      {visibles.length === 0 && (
        <p className="mt-10 text-center text-gris">
          No hay proyectos en esta categoría todavía.
        </p>
      )}
    </div>
  );
}
