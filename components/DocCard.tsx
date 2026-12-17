import Link from "next/link";
import Poster from "./Poster";
import { Tag } from "./ui";
import type { Documental } from "@/data/content";

/** Tarjeta de documental (área audiovisual). Enlaza a /documentales. */
export default function DocCard({ documental }: { documental: Documental }) {
  const d = documental;
  return (
    <Link
      href="/documentales"
      className="group block overflow-hidden rounded-xl border border-borde bg-ceniza transition-colors hover:border-mostaza focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza"
    >
      <div className="relative overflow-hidden">
        <div className="absolute left-3 top-3 z-10 flex gap-2">
          <Tag tone="neutro">Documental</Tag>
          {d.estado === "proximamente" && <Tag tone="rojo">Próximamente</Tag>}
        </div>
        <div className="transition-transform duration-500 group-hover:scale-[1.04]">
          <Poster src={d.poster} title={d.titulo} fit="contain" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-2xl leading-none text-blanco transition-colors group-hover:text-mostaza">
          {d.titulo}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-gris">{d.sinopsis}</p>
      </div>
    </Link>
  );
}
