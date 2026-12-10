import type { EstadoProyecto, Funcion } from "@/data/content";

export function formatFecha(iso: string, opts?: Intl.DateTimeFormatOptions) {
  const d = new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));
  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    ...opts,
  }).format(d);
}

export function formatFechaCorta(iso: string) {
  const d = new Date(iso + "T00:00:00");
  const dia = new Intl.DateTimeFormat("es-ES", { day: "2-digit" }).format(d);
  const mes = new Intl.DateTimeFormat("es-ES", { month: "short" })
    .format(d)
    .replace(".", "")
    .toUpperCase();
  return { dia, mes, anio: d.getFullYear() };
}

export const estadoFuncion: Record<
  Funcion["estado"],
  { label: string; tone: "rojo" | "mostaza" | "neutro" }
> = {
  venta: { label: "A la venta", tone: "mostaza" },
  ultimas: { label: "Últimas entradas", tone: "rojo" },
  agotado: { label: "Agotado", tone: "neutro" },
};

export const estadoProyecto: Record<EstadoProyecto, string> = {
  "en-gira": "En gira",
  "en-cartel": "En cartel",
  proximamente: "Próximamente",
  finalizado: "Finalizado",
};

/** ¿la fecha es futura respecto a hoy? */
export function esFutura(iso: string) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  return new Date(iso + "T00:00:00") >= hoy;
}
