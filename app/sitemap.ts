import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { proyectos } from "@/data/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const rutas = [
    "",
    "/proyectos",
    "/gira",
    "/podcast",
    "/documentales",
    "/equipo",
    "/prensa",
    "/contacto",
  ];

  const estaticas: MetadataRoute.Sitemap = rutas.map((r) => ({
    url: `${base}${r}`,
    changeFrequency: r === "/gira" ? "weekly" : "monthly",
    priority: r === "" ? 1 : 0.7,
  }));

  const fichas: MetadataRoute.Sitemap = proyectos.map((p) => ({
    url: `${base}/proyectos/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...estaticas, ...fichas];
}
