"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Tira de fotos animada (carrusel infinito que se desplaza solo).
 * - Cada foto mantiene su formato real: todas a la misma ALTURA y el ancho se
 *   ajusta solo, así las verticales no se recortan.
 * - Se pausa al pasar el ratón; al pulsar una foto se abre a pantalla completa
 *   (lightbox con Esc y flechas ← →).
 * - Respeta "reduce motion": si el sistema lo pide, no se mueve.
 *
 * La velocidad se adapta al nº de fotos (~5 s por foto).
 */
export default function PhotoMarquee({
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

  // Duplicamos la lista para que el bucle sea continuo (sin saltos).
  const tira = [...fotos, ...fotos];
  const duracion = Math.max(24, fotos.length * 5); // segundos

  return (
    <>
      <div
        className="marquee group relative overflow-hidden"
        style={{
          // Desvanecido sutil en los bordes.
          maskImage:
            "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent)",
        }}
      >
        <ul
          className="marquee-track flex w-max gap-4"
          style={{ animationDuration: `${duracion}s` }}
        >
          {tira.map((src, i) => (
            <li key={i} className="shrink-0">
              <button
                type="button"
                onClick={() => setAbierta(i % fotos.length)}
                aria-label={`Ampliar foto ${(i % fotos.length) + 1} de ${fotos.length} — ${titulo}`}
                className="block h-56 overflow-hidden rounded-lg border border-borde bg-ceniza transition hover:border-mostaza focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza sm:h-72 md:h-80"
              >
                {/* <img> normal: ancho automático según el formato real de la foto */}
                <img
                  src={src}
                  alt={`${titulo} — foto ${(i % fotos.length) + 1}`}
                  className="h-full w-auto max-w-none object-cover"
                  loading="lazy"
                  draggable={false}
                />
              </button>
            </li>
          ))}
        </ul>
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

          {/* Foto a tamaño completo, en su formato real (sin recortar) */}
          <img
            src={fotos[abierta]}
            alt={`${titulo} — foto ${abierta + 1}`}
            className="max-h-[85vh] max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-neutral-300">
            {abierta + 1} / {fotos.length}
          </p>
        </div>
      )}
    </>
  );
}
