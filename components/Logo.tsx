/**
 * Logo de marca — sello circular (placeholder vectorial).
 * ⚠️ Reconstrucción estilizada del sello. Sustituir por el logo oficial
 *    (SVG/PNG) del cliente cuando lo envíe: basta reemplazar este componente
 *    o renderizar <img src="/logo.svg" />.
 *
 * Reproduce: claqueta arriba · MISTER / CHAISE (mostaza) / LONGUE ·
 * tumbona roja con gafas de sol abajo, dentro de un sello circular.
 */
export default function Logo({
  className = "",
  title = "Mister Chaise Longue",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label={title}
      className={className}
    >
      <title>{title}</title>
      {/* Sello circular */}
      <circle cx="100" cy="100" r="97" fill="#0a0a0a" />
      <circle
        cx="100"
        cy="100"
        r="95"
        fill="none"
        stroke="#DF990F"
        strokeWidth="4"
      />
      <circle
        cx="100"
        cy="100"
        r="88"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.5"
      />

      {/* Claqueta (arriba) */}
      <g transform="translate(70 30)">
        <rect x="0" y="10" width="60" height="26" rx="2" fill="#fff" />
        <g>
          {/* barra superior con dientes diagonales */}
          <polygon points="0,0 60,6 60,14 0,8" fill="#111" />
          <polygon points="6,0.5 14,8.5 22,1.5 30,9.5" fill="#DF990F" />
          <polygon points="30,2 38,10 46,3 54,11" fill="#C6271A" />
        </g>
      </g>

      {/* Texto del sello */}
      <g
        fill="#fff"
        textAnchor="middle"
        fontFamily="var(--font-bebas), Oswald, Impact, sans-serif"
      >
        <text x="100" y="94" fontSize="22" letterSpacing="1">
          MISTER
        </text>
        <text x="100" y="118" fontSize="26" fill="#DF990F" letterSpacing="1">
          CHAISE
        </text>
        <text x="100" y="140" fontSize="22" letterSpacing="1">
          LONGUE
        </text>
      </g>

      {/* Tumbona roja con gafas (abajo) */}
      <g transform="translate(66 150)" stroke="#C6271A" strokeWidth="4" fill="none" strokeLinecap="round">
        {/* respaldo inclinado */}
        <line x1="4" y1="20" x2="28" y2="2" />
        {/* asiento */}
        <line x1="4" y1="20" x2="46" y2="20" />
        {/* patas */}
        <line x1="12" y1="20" x2="8" y2="30" />
        <line x1="40" y1="20" x2="44" y2="30" />
        {/* gafas de sol sobre el respaldo */}
        <circle cx="16" cy="9" r="3.4" fill="#C6271A" stroke="none" />
        <circle cx="24" cy="6" r="3.4" fill="#C6271A" stroke="none" />
      </g>
    </svg>
  );
}
