import Link from "next/link";
import type { ComponentProps } from "react";

/* Separador de rayas diagonales rojo/mostaza (claqueta) */
export function Claqueta({ className = "" }: { className?: string }) {
  return <div className={`claqueta ${className}`} aria-hidden="true" />;
}

/* Título de sección con trazo de pincel mostaza bajo la palabra destacada */
export function SectionTitle({
  children,
  highlight,
  kicker,
  className = "",
  as: Heading = "h2",
}: {
  children?: React.ReactNode;
  /** palabra(s) a subrayar con el pincel mostaza */
  highlight?: string;
  kicker?: string;
  className?: string;
  /** usar "h1" en el título principal de cada página */
  as?: "h1" | "h2";
}) {
  return (
    <div className={className}>
      {kicker && (
        <p className="kicker-rojo mb-2 text-sm font-semibold uppercase tracking-[0.25em]">
          {kicker}
        </p>
      )}
      <Heading className="font-display text-4xl sm:text-5xl md:text-6xl text-blanco">
        {children}
        {highlight && (
          <>
            {" "}
            <span className="brush text-mostaza">{highlight}</span>
          </>
        )}
      </Heading>
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "mostaza" | "rojo" | "ghost";
  className?: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className">;

/* Botón / enlace con estilos de marca */
export function Button({
  href,
  children,
  variant = "mostaza",
  className = "",
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wide transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mostaza";
  const variants = {
    mostaza: "bg-mostaza text-negro hover:bg-mostaza-bright",
    // text-white literal: el botón rojo mantiene texto blanco también
    // dentro de bandas claras (no se reasigna como --color-blanco).
    rojo: "bg-rojo text-white hover:bg-rojo-bright",
    ghost:
      "border border-borde text-blanco hover:border-mostaza hover:text-mostaza",
  };
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  if (isExternal) {
    return (
      <a
        href={href}
        className={`${base} ${variants[variant]} ${className}`}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

/* Etiqueta de estado (A la venta / Agotado / Nuevo episodio...) */
export function Tag({
  children,
  tone = "rojo",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "rojo" | "mostaza" | "neutro";
  className?: string;
}) {
  const tones = {
    rojo: "bg-rojo text-white",
    mostaza: "bg-mostaza text-negro",
    neutro: "bg-ceniza text-gris border border-borde",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

/* Envoltorio de sección. `tone="light"` pinta una banda blanca a todo el
   ancho (las variables de color se adaptan vía .band-light). El fondo vive
   en la <section> exterior (full-bleed) y el contenido en .wrap (centrado).
   `className` se aplica al contenido interior (para ajustar el padding). */
export function Section({
  children,
  className = "",
  id,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  tone?: "dark" | "light";
}) {
  return (
    <section id={id} className={tone === "light" ? "band-light" : ""}>
      <div className={`wrap py-16 sm:py-24 ${className}`}>{children}</div>
    </section>
  );
}
