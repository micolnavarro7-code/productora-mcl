/* ============================================================
   CONTENIDO DEL SITIO — MISTER CHAISE LONGUE
   ------------------------------------------------------------
   ⚠️  TODO ES CONTENIDO DE EJEMPLO (PLACEHOLDER).
   Sustituir por el material real que enviará el cliente:
   carteles, fotos, vídeos, textos, fechas de gira, etc.

   👉 Para actualizar la web basta con editar ESTE archivo.
      - Añadir una función de gira: añade un objeto a `funciones`.
      - Añadir un proyecto: añade un objeto a `proyectos`.
      - Nuevo episodio de podcast: añade un objeto a `episodios`.
   Las imágenes se generan con marcadores de color de marca
   (componente <Poster>) hasta que se suban las reales a /public.
   ============================================================ */

export type TipoProyecto = "teatro" | "audiovisual";
export type EstadoProyecto =
  | "en-gira"
  | "en-cartel"
  | "proximamente"
  | "finalizado";

export interface Proyecto {
  slug: string;
  titulo: string;
  tipo: TipoProyecto;
  anio: number;
  estado: EstadoProyecto;
  destacado?: boolean;
  /** Si existe una imagen real, ruta en /public; si no, se usa el <Poster> */
  cartel?: string;
  sinopsisCorta: string;
  sinopsis: string;
  genero: string;
  fichaArtistica: { rol: string; nombre: string }[];
  fichaTecnica: { rol: string; nombre: string }[];
  galeria: string[]; // etiquetas de foto (placeholder) o rutas reales
  trailerYoutubeId?: string;
  prensa?: { medio: string; cita: string; url?: string }[];
  dossierUrl?: string; // PDF del dossier
}

export interface Funcion {
  id: string;
  proyectoSlug: string;
  fecha: string; // ISO: "2027-01-24"
  hora?: string;
  ciudad: string;
  sala: string;
  entradasUrl?: string;
  estado: "venta" | "ultimas" | "agotado";
}

export interface Episodio {
  id: string;
  numero: number;
  titulo: string;
  invitado: string;
  descripcion: string;
  youtubeId: string;
  fecha: string; // ISO
  duracion: string; // "1:12:40"
  temas: string[];
}

export interface Documental {
  slug: string;
  titulo: string;
  estado: "publicado" | "proximamente";
  anio?: number;
  sinopsis: string;
  trailerYoutubeId?: string;
  fichaTecnica: { rol: string; nombre: string }[];
  dondeVer?: { plataforma: string; url?: string }[];
  festivales?: string[];
  premios?: string[];
  foto?: string;
}

export interface MiembroEquipo {
  nombre: string;
  rol: string;
  bio: string;
  /** Ruta de la foto en /public (p.ej. "/equipo/ana.jpg").
   *  Si se deja un texto normal o vacío, se muestra un retrato-placeholder. */
  foto?: string;
}

export interface VideoDestacado {
  /** ID de YouTube (lo que va después de `v=` en la URL) */
  youtubeId: string;
  titulo: string;
}

/** Obra "bestseller" destacada en la portada: galería de fotos + vídeos. */
export interface Bestseller {
  /** Etiqueta superior, p.ej. "La obra del año" */
  kicker: string;
  titulo: string;
  /** Subtítulo de la obra, p.ej. "La obra que Lorca nunca escribió". */
  subtitulo?: string;
  /** Cartel vertical de la obra (ruta en /public). Si falta, marcador. */
  poster?: string;
  genero: string;
  /** Descripción (editable). Admite varios párrafos separándolos con "\n\n". */
  descripcion: string;
  /** Datos de apoyo opcionales, p.ej. "+200 funciones", "Premio Max". */
  logros?: string[];
  /** Ficha de reparto / autoría / producción (rol → nombres). */
  ficha?: { rol: string; nombre: string }[];
  /** Nota final opcional (fechas de gira, edición en libro, etc.). */
  nota?: string;
  /** Rutas reales de las fotos en /public (sube las fotos y pon la ruta). */
  galeria: string[];
  /** Vídeos de YouTube (tráiler, montaje, etc.). */
  videos: VideoDestacado[];
  /** Slug del proyecto relacionado para enlazar a su ficha (opcional). */
  proyectoSlug?: string;
}

/* ------------------------------------------------------------------ */
/*  PROYECTOS                                                          */
/* ------------------------------------------------------------------ */
export const proyectos: Proyecto[] = [
  {
    slug: "la-funcion-que-sale-mal",
    titulo: "El Diván de los Lunes",
    tipo: "teatro",
    anio: 2026,
    estado: "en-gira",
    destacado: true,
    genero: "Comedia · 90 min",
    sinopsisCorta:
      "Una comedia afilada sobre terapia, familia y los secretos que guardamos en el sofá de casa.",
    sinopsis:
      "PLACEHOLDER. Marcos lleva diez años yendo al mismo psicólogo los lunes. Lo que empezó como una terapia de pareja se ha convertido en el único lugar donde dice la verdad. Cuando su terapeuta anuncia que se jubila, Marcos tendrá que decidir si por fin se levanta del diván o se queda para siempre tumbado. Una comedia tierna y gamberra sobre el miedo a cambiar, con el sello de humor de Mister Chaise Longue.",
    fichaArtistica: [
      { rol: "Autoría", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Dirección", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Reparto", nombre: "Nacho Guerreros" },
      { rol: "Reparto", nombre: "Actriz Placeholder" },
      { rol: "Reparto", nombre: "Actor Placeholder" },
    ],
    fichaTecnica: [
      { rol: "Producción", nombre: "Mister Chaise Longue" },
      { rol: "Escenografía", nombre: "Estudio Placeholder" },
      { rol: "Iluminación", nombre: "Nombre Placeholder" },
      { rol: "Vestuario", nombre: "Nombre Placeholder" },
      { rol: "Música", nombre: "Nombre Placeholder" },
    ],
    galeria: [
      "Escena 1 — ensayo",
      "Escena 2 — el diván",
      "Saludo final",
      "Detalle escenografía",
    ],
    trailerYoutubeId: "PLACEHOLDER_TRAILER",
    prensa: [
      {
        medio: "Diario Placeholder",
        cita: "«Un texto que hace reír y duele a partes iguales.»",
      },
      {
        medio: "Revista Escena (placeholder)",
        cita: "«Guerreros está sencillamente inmenso.»",
      },
    ],
    dossierUrl: "/dossiers/el-divan-de-los-lunes.pdf",
  },
  {
    slug: "tumbados-al-sol",
    titulo: "Tumbados al Sol",
    tipo: "teatro",
    anio: 2025,
    estado: "en-cartel",
    destacado: true,
    genero: "Comedia costumbrista · 100 min",
    sinopsisCorta:
      "Tres amigos, una tumbona y un verano que lo cambia todo. Comedia veraniega con fondo agridulce.",
    sinopsis:
      "PLACEHOLDER. En un chiringuito a punto de cerrar, tres amigos de toda la vida se reúnen un último agosto. Entre risas, cervezas y confesiones, descubrirán que crecer no es dejar de jugar, sino aprender a despedirse. Una comedia luminosa sobre la amistad y el paso del tiempo.",
    fichaArtistica: [
      { rol: "Autoría", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Dirección", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Reparto", nombre: "Reparto Placeholder (3 intérpretes)" },
    ],
    fichaTecnica: [
      { rol: "Producción", nombre: "Mister Chaise Longue" },
      { rol: "Escenografía", nombre: "Estudio Placeholder" },
      { rol: "Iluminación", nombre: "Nombre Placeholder" },
    ],
    galeria: ["Cartel", "Escena playa", "Foto de familia"],
    trailerYoutubeId: "PLACEHOLDER_TRAILER",
    prensa: [
      {
        medio: "Suplemento Cultural (placeholder)",
        cita: "«Una comedia que sabe a verano y a nostalgia.»",
      },
    ],
    dossierUrl: "/dossiers/tumbados-al-sol.pdf",
  },
  {
    slug: "claqueta-y-telon",
    titulo: "Claqueta y Telón",
    tipo: "audiovisual",
    anio: 2026,
    estado: "proximamente",
    destacado: true,
    genero: "Serie documental · 6 episodios",
    sinopsisCorta:
      "Serie que retrata el día a día de una compañía de teatro de gira por la España vaciada.",
    sinopsis:
      "PLACEHOLDER. Seis episodios que siguen a una compañía mientras recorre pueblos y teatros de aforo pequeño. Una mirada honesta y divertida al oficio de hacer teatro lejos de los grandes circuitos, grabada durante una temporada completa de gira.",
    fichaArtistica: [
      { rol: "Dirección", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Guion", nombre: "Nombre Apellido (placeholder)" },
    ],
    fichaTecnica: [
      { rol: "Producción", nombre: "Mister Chaise Longue" },
      { rol: "Dirección de fotografía", nombre: "Nombre Placeholder" },
      { rol: "Montaje", nombre: "Nombre Placeholder" },
    ],
    galeria: ["Rodaje furgoneta", "Backstage", "Entrevista"],
    trailerYoutubeId: "PLACEHOLDER_TRAILER",
  },
  {
    slug: "cortometraje-sofa",
    titulo: "Sofá",
    tipo: "audiovisual",
    anio: 2024,
    estado: "finalizado",
    genero: "Cortometraje · 14 min",
    sinopsisCorta:
      "Un hombre decide no levantarse nunca más de su sofá. El mundo tendrá que adaptarse.",
    sinopsis:
      "PLACEHOLDER. Fábula absurda y tierna sobre la comodidad como forma de resistencia. Premiado en varios festivales nacionales.",
    fichaArtistica: [
      { rol: "Dirección", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Reparto", nombre: "Reparto Placeholder" },
    ],
    fichaTecnica: [
      { rol: "Producción", nombre: "Mister Chaise Longue" },
      { rol: "Fotografía", nombre: "Nombre Placeholder" },
    ],
    galeria: ["Fotograma 1", "Fotograma 2"],
    trailerYoutubeId: "PLACEHOLDER_TRAILER",
    prensa: [
      {
        medio: "Festival Placeholder",
        cita: "«Mejor cortometraje de comedia.»",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  BESTSELLER — OBRA DESTACADA EN PORTADA                             */
/*  Galería de fotos reales + vídeos. Para cambiar la obra destacada,  */
/*  edita este objeto: título, descripción, fotos (ya subidas a        */
/*  /public/bestseller) y los IDs de YouTube de los vídeos.            */
/* ------------------------------------------------------------------ */
export const bestseller: Bestseller = {
  kicker: "La obra del año",
  titulo: "Bestseller",
  subtitulo: "La obra que Lorca nunca escribió",
  // Sube el cartel vertical a /public/bestseller/ y pon la ruta aquí:
  // poster: "/bestseller/poster.jpg",
  genero: "Comedia teatral · con Nacho Guerreros",
  descripcion:
    "Una comedia teatral protagonizada por Nacho Guerreros, escrita por Ozkar Galán y dirigida por Gabriel Olivares.\n\nLa historia sigue a Paco (Nacho Guerreros), un escritor poco visible en redes cuya última novela pasa sin pena ni gloria. Su mujer, Begoña, contrata a María, una community manager sin escrúpulos que intenta viralizarlo a toda costa, convirtiendo su libro en un fenómeno sobre Federico García Lorca que él jamás escribió.",
  logros: [
    "Nacho Guerreros",
    "Texto · Ozkar Galán",
    "Dir. · Gabriel Olivares",
  ],
  ficha: [
    {
      rol: "Reparto",
      nombre:
        "Nacho Guerreros (Paco), Ana Arias (María), Rebeca Sala (Begoña) y Andrea Alvarado (Kiara)",
    },
    { rol: "Autoría", nombre: "Ozkar Galán" },
    { rol: "Dirección", nombre: "Gabriel Olivares" },
    {
      rol: "Producción",
      nombre: "Horma Creativa · Mister Chaise Longue · Vania Produccions",
    },
  ],
  nota:
    "En gira por escenarios españoles, con funciones en diciembre de 2026 (Teatro Molina, 11 de diciembre; Huércal-Overa). El texto está publicado en libro por Lastura Ediciones.",
  // Fotos reales en /public/bestseller (sustituye o añade las que quieras).
  galeria: [
    "/bestseller/foto-01.jpg",
    "/bestseller/foto-02.jpg",
    "/bestseller/foto-03.jpg",
    "/bestseller/foto-04.jpg",
    "/bestseller/foto-05.jpg",
    "/bestseller/foto-06.jpg",
    "/bestseller/foto-07.jpg",
    "/bestseller/foto-08.jpg",
    "/bestseller/foto-09.jpg",
    "/bestseller/foto-10.jpg",
    "/bestseller/foto-11.jpg",
    "/bestseller/foto-12.jpg",
    "/bestseller/foto-13.jpg",
  ],
  // Pon los IDs reales de YouTube cuando los tengáis (hasta entonces,
  // se muestran marcadores de vídeo con la estética de marca).
  videos: [
    { youtubeId: "PLACEHOLDER_BS_TRAILER", titulo: "Tráiler oficial" },
    { youtubeId: "PLACEHOLDER_BS_MONTAJE", titulo: "Making of · montaje" },
  ],
  // Cuando "La Obra" tenga su propia ficha en `proyectos`, pon aquí su slug
  // para que aparezca el botón "Ver la obra".
  // proyectoSlug: "la-obra",
};

/* ------------------------------------------------------------------ */
/*  GIRA — FUNCIONES                                                   */
/*  (fechas futuras respecto a dic. 2026; ordénalas por fecha)         */
/* ------------------------------------------------------------------ */
export const funciones: Funcion[] = [
  {
    id: "f1",
    proyectoSlug: "la-funcion-que-sale-mal",
    fecha: "2027-01-16",
    hora: "20:00",
    ciudad: "Madrid",
    sala: "Teatro Placeholder",
    entradasUrl: "#",
    estado: "venta",
  },
  {
    id: "f2",
    proyectoSlug: "la-funcion-que-sale-mal",
    fecha: "2027-01-24",
    hora: "19:00",
    ciudad: "Valencia",
    sala: "Sala Placeholder",
    entradasUrl: "#",
    estado: "ultimas",
  },
  {
    id: "f3",
    proyectoSlug: "tumbados-al-sol",
    fecha: "2027-02-07",
    hora: "20:30",
    ciudad: "Sevilla",
    sala: "Teatro Placeholder",
    entradasUrl: "#",
    estado: "venta",
  },
  {
    id: "f4",
    proyectoSlug: "la-funcion-que-sale-mal",
    fecha: "2027-02-14",
    hora: "19:00",
    ciudad: "Bilbao",
    sala: "Teatro Placeholder",
    entradasUrl: "#",
    estado: "agotado",
  },
  {
    id: "f5",
    proyectoSlug: "tumbados-al-sol",
    fecha: "2027-03-01",
    hora: "20:00",
    ciudad: "Zaragoza",
    sala: "Sala Placeholder",
    entradasUrl: "#",
    estado: "venta",
  },
  {
    id: "f6",
    proyectoSlug: "la-funcion-que-sale-mal",
    fecha: "2027-03-15",
    hora: "19:30",
    ciudad: "Málaga",
    sala: "Teatro Placeholder",
    entradasUrl: "#",
    estado: "venta",
  },
  // Histórico (fechas pasadas) — se pliegan al final de /gira
  {
    id: "h1",
    proyectoSlug: "tumbados-al-sol",
    fecha: "2026-11-21",
    ciudad: "Granada",
    sala: "Teatro Placeholder",
    estado: "agotado",
  },
  {
    id: "h2",
    proyectoSlug: "la-funcion-que-sale-mal",
    fecha: "2026-10-18",
    ciudad: "Murcia",
    sala: "Sala Placeholder",
    estado: "agotado",
  },
];

/* ------------------------------------------------------------------ */
/*  PODCAST                                                            */
/* ------------------------------------------------------------------ */
export const podcastInfo = {
  titulo: "El Podcast de Mister Chaise Longue",
  presentador: "Nacho Guerreros",
  bioPresentador:
    "PLACEHOLDER. Actor conocido por el gran público, Nacho Guerreros conduce cada semana una conversación larga y sin prisas con invitados del cine, el teatro, el deporte, la filosofía y la actualidad. Entrevistas de las que no quieres que terminen.",
  descripcion:
    "Cada semana, una charla honesta sobre cine, teatro, deporte, filosofía y actualidad. Nuevos episodios todos los jueves en YouTube.",
  youtubeCanal: "https://youtube.com/@MisterChaiseLongue",
  plataformas: [
    { nombre: "YouTube", url: "https://youtube.com/@MisterChaiseLongue" },
    { nombre: "Spotify", url: "#" },
    { nombre: "Apple Podcasts", url: "#" },
    { nombre: "iVoox", url: "#" },
  ],
};

export const episodios: Episodio[] = [
  {
    id: "ep12",
    numero: 12,
    titulo: "El deporte como teatro de masas",
    invitado: "Invitado/a Placeholder — periodista deportivo",
    descripcion:
      "PLACEHOLDER. Hablamos de épica, de vestuarios y de por qué un estadio se parece tanto a un patio de butacas.",
    youtubeId: "PLACEHOLDER_EP12",
    fecha: "2026-12-04",
    duracion: "1:18:22",
    temas: ["Deporte", "Actualidad"],
  },
  {
    id: "ep11",
    numero: 11,
    titulo: "Hacer reír es un asunto muy serio",
    invitado: "Invitado/a Placeholder — dramaturgo/a",
    descripcion:
      "PLACEHOLDER. Una conversación sobre comedia, tiempos y el valor político de la risa.",
    youtubeId: "PLACEHOLDER_EP11",
    fecha: "2026-11-27",
    duracion: "1:05:10",
    temas: ["Teatro", "Filosofía"],
  },
  {
    id: "ep10",
    numero: 10,
    titulo: "El cine que nos hizo como somos",
    invitado: "Invitado/a Placeholder — cineasta",
    descripcion:
      "PLACEHOLDER. Memoria, cinefilia y las películas que nos cambiaron sin avisar.",
    youtubeId: "PLACEHOLDER_EP10",
    fecha: "2026-11-20",
    duracion: "1:24:48",
    temas: ["Cine"],
  },
  {
    id: "ep09",
    numero: 9,
    titulo: "Filosofía para sobrevivir al lunes",
    invitado: "Invitado/a Placeholder — filósofo/a",
    descripcion:
      "PLACEHOLDER. Estoicismo, rutina y pequeñas verdades para empezar la semana.",
    youtubeId: "PLACEHOLDER_EP09",
    fecha: "2026-11-13",
    duracion: "0:58:33",
    temas: ["Filosofía", "Actualidad"],
  },
];

/* ------------------------------------------------------------------ */
/*  DOCUMENTALES                                                       */
/* ------------------------------------------------------------------ */
export const documentales: Documental[] = [
  {
    slug: "voces-de-camerino",
    titulo: "Voces de Camerino",
    estado: "publicado",
    anio: 2025,
    sinopsis:
      "PLACEHOLDER. Un retrato íntimo de lo que ocurre en los minutos previos a salir a escena. Actores y actrices de distintas generaciones comparten sus rituales, sus miedos y la soledad del camerino antes de que se levante el telón.",
    trailerYoutubeId: "PLACEHOLDER_DOC1",
    fichaTecnica: [
      { rol: "Dirección", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Producción", nombre: "Mister Chaise Longue" },
      { rol: "Fotografía", nombre: "Nombre Placeholder" },
      { rol: "Montaje", nombre: "Nombre Placeholder" },
      { rol: "Duración", nombre: "72 min" },
    ],
    dondeVer: [
      { plataforma: "FlixOlé (placeholder)", url: "#" },
      { plataforma: "Filmin (placeholder)", url: "#" },
    ],
    festivales: [
      "Festival de Cine Placeholder 2025 — Sección oficial",
      "Documenta Placeholder 2025",
    ],
    premios: ["Premio del Público — Festival Placeholder 2025"],
    foto: "Rodaje en camerino",
  },
  {
    slug: "la-ultima-gira",
    titulo: "La Última Gira",
    estado: "proximamente",
    sinopsis:
      "PLACEHOLDER. Seguimos a una compañía histórica en su gira de despedida tras cuarenta años en los escenarios. Estreno previsto en 2027.",
    fichaTecnica: [
      { rol: "Dirección", nombre: "Nombre Apellido (placeholder)" },
      { rol: "Producción", nombre: "Mister Chaise Longue" },
    ],
    foto: "Foto de rodaje — furgoneta de gira",
  },
];

/* ------------------------------------------------------------------ */
/*  EQUIPO                                                             */
/* ------------------------------------------------------------------ */
export const textoProductora = {
  titular: "Hacemos cultura sin tomárnosla demasiado en serio",
  cuerpo:
    "PLACEHOLDER. Mister Chaise Longue es una productora española de teatro y audiovisual nacida de la convicción de que la cultura puede ser rigurosa y divertida a la vez. Producimos espectáculos de teatro que giran por toda España, documentales con mirada propia y un podcast semanal que ya es una cita fija. Nos gusta el humor, el oficio bien hecho y la tumbona: trabajar mucho para que luego parezca que no cuesta nada.",
};

/* Galería "Entre bastidores" de la página de Equipo (fotos reales).
   Añade o quita rutas de /public/equipo según quieras. */
export const equipoGaleria: string[] = [
  "/equipo/equipo-01.jpg",
  "/equipo/equipo-02.jpg",
  "/equipo/equipo-03.jpg",
  "/equipo/equipo-04.jpg",
  "/equipo/equipo-05.jpg",
  "/equipo/equipo-06.jpg",
  "/equipo/equipo-07.jpg",
  "/equipo/equipo-08.jpg",
  "/equipo/equipo-09.jpg",
  "/equipo/equipo-10.jpg",
  "/equipo/equipo-11.jpg",
  "/equipo/equipo-12.jpg",
  "/equipo/equipo-13.jpg",
  "/equipo/equipo-14.jpg",
  "/equipo/equipo-15.jpg",
  "/equipo/equipo-16.jpg",
  "/equipo/equipo-17.jpg",
  "/equipo/equipo-18.jpg",
  "/equipo/equipo-19.jpg",
  "/equipo/equipo-20.jpg",
  "/equipo/equipo-21.jpg",
];

export const equipo: MiembroEquipo[] = [
  {
    nombre: "Nombre Apellido",
    rol: "Dirección / Productor ejecutivo",
    bio: "PLACEHOLDER. Breve biografía del fundador: trayectoria, proyectos destacados y visión de la productora.",
    foto: "Retrato 1",
  },
  {
    nombre: "Nacho Guerreros",
    rol: "Presentador del podcast",
    bio: "PLACEHOLDER. Actor y presentador del podcast de la casa. Breve bio con su trayectoria en teatro y televisión.",
    foto: "Retrato 2",
  },
  {
    nombre: "Nombre Apellido",
    rol: "Producción y distribución",
    bio: "PLACEHOLDER. Responsable de la gira, la contratación y las relaciones con teatros y salas.",
    foto: "Retrato 3",
  },
  {
    nombre: "Nombre Apellido",
    rol: "Dirección de comunicación",
    bio: "PLACEHOLDER. Prensa, redes y relación con medios.",
    foto: "Retrato 4",
  },
];

/* ------------------------------------------------------------------ */
/*  COLABORADORES / TEATROS                                            */
/* ------------------------------------------------------------------ */
export const colaboradores: string[] = [
  "Teatro Placeholder",
  "Sala Placeholder",
  "Festival Placeholder",
  "Ayto. Placeholder",
  "Fundación Placeholder",
  "Distribuidora Placeholder",
];

/* ------------------------------------------------------------------ */
/*  PRENSA                                                             */
/* ------------------------------------------------------------------ */
export interface RecortePrensa {
  medio: string;
  titular: string;
  fecha: string;
  url?: string;
}
export const prensa: RecortePrensa[] = [
  {
    medio: "Diario Placeholder",
    titular: "«Mister Chaise Longue, la productora que mezcla humor y oficio»",
    fecha: "2026-10-02",
    url: "#",
  },
  {
    medio: "Revista Escena (placeholder)",
    titular: "Entrevista: «El teatro de pueblo también es vanguardia»",
    fecha: "2026-09-15",
    url: "#",
  },
  {
    medio: "Radio Placeholder",
    titular: "Nacho Guerreros presenta la nueva temporada del podcast",
    fecha: "2026-09-01",
    url: "#",
  },
];

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */
export function getProyecto(slug: string) {
  return proyectos.find((p) => p.slug === slug);
}
export function getDocumental(slug: string) {
  return documentales.find((d) => d.slug === slug);
}
export function funcionesDeProyecto(slug: string) {
  return funciones.filter((f) => f.proyectoSlug === slug);
}
export function tituloProyecto(slug: string) {
  return proyectos.find((p) => p.slug === slug)?.titulo ?? slug;
}
