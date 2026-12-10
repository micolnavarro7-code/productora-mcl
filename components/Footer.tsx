import Link from "next/link";
import Logo from "./Logo";
import { Claqueta } from "./ui";
import { nav, site } from "@/lib/site";

const legal = [
  { label: "Aviso legal", href: "/aviso-legal" },
  { label: "Privacidad", href: "/privacidad" },
  { label: "Cookies", href: "/cookies" },
];

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.86s0 3.6-.07 4.86c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.86.07s-3.6 0-4.86-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.86c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.52.01-4.76.07-.9.04-1.39.19-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.32-.28.81-.32 1.71C3.4 8.49 3.4 8.86 3.4 12s0 3.51.06 4.76c.04.9.19 1.39.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.13.81.28 1.71.32 1.24.06 1.61.07 4.76.07s3.52-.01 4.76-.07c.9-.04 1.39-.19 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.32.28-.81.32-1.71.06-1.25.06-1.62.06-4.76s0-3.51-.06-4.76c-.04-.9-.19-1.39-.32-1.71a2.85 2.85 0 0 0-.69-1.06 2.85 2.85 0 0 0-1.06-.69c-.32-.13-.81-.28-1.71-.32C15.52 4.01 15.15 4 12 4Zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06Zm0 8.14A3.2 3.2 0 1 0 8.8 12 3.2 3.2 0 0 0 12 15.2Zm6.3-8.34a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15Z" />
    </svg>
  );
}
function YouTubeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6Z" />
    </svg>
  );
}

// Evaluado en build (fuera del render) para cumplir con cacheComponents.
const ANIO = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-borde bg-black">
      <Claqueta />
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label="Inicio">
            <Logo className="h-14 w-14" />
            <span className="font-display text-xl leading-none">
              Mister <span className="text-mostaza">Chaise</span> Longue
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-gris">
            Productora de teatro y audiovisual. Teatro en gira, documentales y
            un podcast semanal.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${site.social.instagram.handle}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-borde text-blanco transition hover:border-mostaza hover:text-mostaza"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.social.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`YouTube ${site.social.youtube.handle}`}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-borde text-blanco transition hover:border-rojo hover:text-rojo"
            >
              <YouTubeIcon />
            </a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg tracking-wide text-mostaza">
            Navegación
          </h3>
          <ul className="space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-gris transition hover:text-blanco"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 font-display text-lg tracking-wide text-mostaza">
            Contacto
          </h3>
          <ul className="space-y-2 text-sm text-gris">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition hover:text-blanco"
              >
                {site.email}
              </a>
            </li>
            <li>
              Contratación:{" "}
              <a
                href={`mailto:${site.emailContratacion}`}
                className="transition hover:text-blanco"
              >
                {site.emailContratacion}
              </a>
            </li>
            <li>{site.social.instagram.handle}</li>
            <li>{site.social.youtube.handle}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-borde">
        <div className="wrap flex flex-col items-center justify-between gap-4 py-6 text-xs text-gris sm:flex-row">
          <p>
            © {ANIO} {site.name}. Todos los derechos
            reservados.
          </p>
          <ul className="flex gap-5">
            {legal.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition hover:text-blanco"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
