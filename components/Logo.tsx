import Image from "next/image";

/**
 * Logo de marca — imagen oficial del cliente.
 * Usa /public/logo.png (sello sobre fondo negro), ideal para cabecera y pie,
 * que van sobre fondo oscuro. Para fondos claros existe /public/logo-blanco.jpg.
 *
 * El tamaño se controla con `className` (p.ej. "h-12 w-12").
 */
export default function Logo({
  className = "",
  title = "Mister Chaise Longue",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <Image
      src="/logo.png"
      alt={title}
      width={180}
      height={180}
      priority
      className={`object-contain ${className}`}
    />
  );
}
