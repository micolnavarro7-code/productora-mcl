import Image from "next/image";

/**
 * Cartel de proyecto.
 * - Si `src` apunta a una imagen real en /public, la muestra.
 * - Si no, genera un cartel-placeholder con estética de marca
 *   (cartelería teatral, mucho contraste) a partir del título.
 *
 * Para usar el cartel real: sube la imagen a /public/carteles/... y
 * pon esa ruta en el campo `cartel` del proyecto en data/content.ts.
 */
function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export default function Poster({
  src,
  title,
  kicker,
  ratio = "2/3",
  className = "",
  sizes = "(max-width: 768px) 100vw, 33vw",
  fit = "cover",
}: {
  src?: string;
  title: string;
  kicker?: string;
  ratio?: "2/3" | "16/9" | "1/1";
  className?: string;
  sizes?: string;
  /** "cover" rellena el marco (puede recortar); "contain" muestra la imagen
   *  entera sin recortar (añade margen con el fondo). Usar "contain" en
   *  carteles/pósters: nunca deben recortarse. */
  fit?: "cover" | "contain";
}) {
  const ratioClass =
    ratio === "16/9"
      ? "aspect-video"
      : ratio === "1/1"
        ? "aspect-square"
        : "aspect-[2/3]";

  // Solo se trata como imagen real si `src` es una ruta (empieza por "/" o
  // "http"). Así las etiquetas de texto (p.ej. "Retrato 1", "Escena playa")
  // se muestran como cartel-placeholder y basta con poner una ruta real
  // ("/equipo/ana.jpg", "/bestseller/foto-01.jpg") para mostrar la foto.
  const esRuta = !!src && (src.startsWith("/") || src.startsWith("http"));
  if (esRuta) {
    return (
      <div
        className={`relative overflow-hidden ${ratioClass} ${className} ${
          fit === "contain" ? "bg-ceniza" : ""
        }`}
      >
        <Image
          src={src}
          alt={title}
          fill
          sizes={sizes}
          className={fit === "contain" ? "object-contain" : "object-cover"}
        />
      </div>
    );
  }

  // Placeholder determinista
  const h = hash(title);
  const tilt = (h % 2 === 0 ? -1 : 1) * (2 + (h % 3));
  const accent = h % 2 === 0 ? "text-mostaza" : "text-rojo";

  return (
    <div
      className={`relative overflow-hidden ${ratioClass} ${className} bg-ceniza`}
      role="img"
      aria-label={`Cartel (placeholder) — ${title}`}
    >
      {/* rayas de claqueta en diagonal de fondo */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg,#DF990F 0 10px,transparent 10px 20px,#C6271A 20px 30px,transparent 30px 40px)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        {kicker && (
          <span className="mb-3 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-gris">
            {kicker}
          </span>
        )}
        <span
          className={`font-display text-3xl sm:text-4xl leading-none ${accent}`}
          style={{ transform: `rotate(${tilt}deg)` }}
        >
          {title}
        </span>
        <span className="mt-6 text-[0.6rem] uppercase tracking-[0.3em] text-neutral-600">
          Cartel · placeholder
        </span>
      </div>
      {/* borde tipo cartel */}
      <div className="pointer-events-none absolute inset-2 border border-white/10" />
    </div>
  );
}
