/**
 * Configuración global del sitio.
 * ⚠️ PLACEHOLDER — sustituir por los datos reales del cliente.
 */
export const site = {
  name: "Mister Chaise Longue",
  shortName: "MCL",
  // Cambiar por el dominio definitivo cuando se publique:
  url: "https://www.misterchaiselongue.com",
  description:
    "Productora española de teatro y audiovisual. Espectáculos en gira, documentales y un podcast semanal presentado por Nacho Guerreros.",
  // Correo de contacto / contratación y distribución
  email: "misterchaiselongue@gmail.com",
  emailContratacion: "misterchaiselongue@gmail.com",
  emailPrensa: "misterchaiselongue@gmail.com",
  social: {
    instagram: {
      handle: "@mister_chaise_longue",
      url: "https://instagram.com/mister_chaise_longue",
    },
    youtube: {
      handle: "@MisterChaiseLongue",
      url: "https://youtube.com/@MisterChaiseLongue",
    },
  },
} as const;

export const nav = [
  { label: "Proyectos", href: "/proyectos" },
  { label: "Gira", href: "/gira" },
  { label: "Podcast", href: "/podcast" },
  { label: "Documentales", href: "/documentales" },
  { label: "Equipo", href: "/equipo" },
  { label: "Contacto", href: "/contacto" },
] as const;
