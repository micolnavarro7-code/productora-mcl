"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // cerrar menú al navegar
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-borde bg-black/90 backdrop-blur"
          : "border-transparent bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between md:h-20">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${site.name} — inicio`}
        >
          <Logo className="h-11 w-11 md:h-12 md:w-12" />
          <span className="hidden font-display text-lg leading-none sm:block">
            Mister <span className="text-mostaza">Chaise</span> Longue
          </span>
        </Link>

        {/* Nav escritorio */}
        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold uppercase tracking-wide transition-colors hover:text-mostaza ${
                  active ? "text-mostaza" : "text-blanco"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          <span
            className={`block h-0.5 w-6 bg-blanco transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-blanco transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-blanco transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Menú móvil */}
      <nav
        className={`overflow-hidden border-t border-borde bg-black md:hidden ${
          open ? "max-h-96" : "max-h-0 border-t-0"
        } transition-[max-height] duration-300 ease-in-out`}
      >
        <ul className="wrap flex flex-col gap-1 py-4">
          {nav.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`block py-3 font-display text-2xl tracking-wide ${
                    active ? "text-mostaza" : "text-blanco"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
