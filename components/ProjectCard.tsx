import Link from "next/link";
import Poster from "./Poster";
import { Tag } from "./ui";
import { estadoProyecto } from "@/lib/format";
import type { Proyecto } from "@/data/content";

export default function ProjectCard({ proyecto }: { proyecto: Proyecto }) {
  return (
    <Link
      href={`/proyectos/${proyecto.slug}`}
      className="group block overflow-hidden rounded-xl border border-borde bg-ceniza transition-colors hover:border-mostaza focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza"
    >
      <div className="relative overflow-hidden">
        <div className="absolute left-3 top-3 z-10 flex gap-2">
          <Tag tone="neutro">
            {proyecto.tipo === "teatro" ? "Teatro" : "Audiovisual"}
          </Tag>
          {proyecto.estado === "en-gira" && <Tag tone="mostaza">En gira</Tag>}
          {proyecto.estado === "proximamente" && (
            <Tag tone="rojo">Próximamente</Tag>
          )}
        </div>
        <div className="transition-transform duration-500 group-hover:scale-[1.04]">
          <Poster src={proyecto.cartel} title={proyecto.titulo} fit="contain" />
        </div>
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center gap-2 text-xs uppercase tracking-wider text-gris">
          <span>{proyecto.anio}</span>
          <span aria-hidden>·</span>
          <span>{estadoProyecto[proyecto.estado]}</span>
        </div>
        <h3 className="font-display text-2xl leading-none text-blanco transition-colors group-hover:text-mostaza">
          {proyecto.titulo}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-gris">
          {proyecto.sinopsisCorta}
        </p>
      </div>
    </Link>
  );
}
