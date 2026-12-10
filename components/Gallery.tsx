"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

/**
 * Galería de fotos con lightbox (ampliar al pulsar).
 * - Rejilla tipo mosaico; la primera foto ocupa más espacio.
 * - Al pulsar una foto se abre a pantalla completa; se cierra con la ✕,
 *   la tecla Esc o pulsando fuera. Flechas ← → para navegar.
 *
 * Uso: <Gallery fotos={["/bestseller/foto-01.jpg", ...]} titulo="…" />
 */
export default function Gallery({
  fotos,
  titulo,
}: {
  fotos: string[];
  titulo: string;
}) {
  const [abierta, setAbierta] = useState<number | null>(null);

  const cerrar = useCallback(() => setAbierta(null), []);
  const mover = useCallback(
    (dir: number) =>
      setAbierta((i) =>
        i === null ? i : (i + dir + fotos.length) % fotos.length
      ),
    [fotos.length]
  );

  useEffect(() => {
    if (abierta === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [abierta, cerrar, mover]);

  if (fotos.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {fotos.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setAbierta(i)}
            // La primera foto destaca ocupando 2x2 en pantallas medianas.
            className={`group relative overflow-hidden rounded-lg border border-borde bg-ceniza focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza ${
              i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
            }`}
            aria-label={`Ampliar foto ${i + 1} de ${fotos.length} — ${titulo}`}
          >
            <Image
              src={src}
              alt={`${titulo} — foto ${i + 1}`}
              fill
              sizes={
                i === 0
                  ? "(max-width: 640px) 100vw, 50vw"
                  : "(max-width: 640px) 50vw, 25vw"
              }
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {abierta !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${titulo} — foto ${abierta + 1} de ${fotos.length}`}
          onClick={cerrar}
        >
          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-mostaza hover:text-mostaza"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>

          {fotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  mover(-1);
                }}
                aria-label="Foto anterior"
                className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-mostaza hover:text-mostaza sm:left-6"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  mover(1);
                }}
                aria-label="Foto siguiente"
                className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 text-white transition hover:border-mostaza hover:text-mostaza sm:right-6"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          )}

          <div
            className="relative h-full max-h-[85vh] w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={fotos[abierta]}
              alt={`${titulo} — foto ${abierta + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-neutral-300">
            {abierta + 1} / {fotos.length}
          </p>
        </div>
      )}
    </>
  );
}
