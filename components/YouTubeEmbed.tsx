"use client";

import { useState } from "react";

/**
 * Embed de YouTube ligero (click-to-load): no carga el iframe hasta
 * que el usuario pulsa, mejorando el rendimiento. Muestra un
 * placeholder de marca si el ID aún no es real (empieza por PLACEHOLDER).
 *
 * Para usar un vídeo real: pon el ID de YouTube (lo que va después de
 * `v=` en la URL) en el campo correspondiente de data/content.ts.
 */
export default function YouTubeEmbed({
  id,
  title,
  className = "",
}: {
  id: string;
  title: string;
  className?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const isPlaceholder = !id || id.includes("PLACEHOLDER");

  if (isPlaceholder) {
    return (
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-xl border border-borde bg-ceniza ${className}`}
        role="img"
        aria-label={`Vídeo (placeholder): ${title}`}
      >
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg,#DF990F 0 12px,transparent 12px 24px,#C6271A 24px 36px,transparent 36px 48px)",
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <PlayIcon />
          <p className="font-display text-xl text-blanco">{title}</p>
          <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Vídeo de YouTube · placeholder
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden rounded-xl border border-borde bg-black ${className}`}
    >
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label={`Reproducir: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={title}
            className="h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
            loading="lazy"
          />
          <span className="absolute inset-0 flex items-center justify-center">
            <PlayIcon />
          </span>
        </button>
      )}
    </div>
  );
}

function PlayIcon() {
  return (
    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rojo text-white shadow-lg transition group-hover:scale-110">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}
