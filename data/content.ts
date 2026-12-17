/* ============================================================
   CONTENIDO DEL SITIO — MISTER CHAISE LONGUE
   ------------------------------------------------------------
   👉 Para actualizar la web basta con editar ESTE archivo.
      - Añadir una fecha de gira: añade un objeto a `funciones`.
      - Añadir un proyecto: añade un objeto a `proyectos`.
      - Nuevo documental: añade un objeto a `documentales`.
      - Nuevo episodio de podcast: añade un objeto a `episodios`.

   Las imágenes se generan con marcadores de color de marca
   (componente <Poster>) hasta que se suban las reales a /public.
   Para usar una foto real: súbela a /public/... y pon su ruta
   (p.ej. "/bestseller/foto-01.jpg") en el campo correspondiente.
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
  /** Cartel / foto principal: ruta en /public o etiqueta (placeholder). */
  poster?: string;
  foto?: string;
  /** Galería de fotos del rodaje (rutas reales en /public). Se abre al pulsar. */
  galeria?: string[];
}

export interface MiembroEquipo {
  nombre: string;
  rol: string;
  bio: string;
  /** Ruta de la foto en /public (p.ej. "/equipo/pedro.jpg").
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
/*  BESTSELLER — OBRA DESTACADA EN PORTADA                             */
/*  Galería de fotos reales + vídeos. Para cambiar la obra destacada,  */
/*  edita este objeto: título, descripción, fotos (ya subidas a        */
/*  /public/bestseller) y los IDs de YouTube de los vídeos.            */
/* ------------------------------------------------------------------ */
export const bestseller: Bestseller = {
  kicker: "La obra del año",
  titulo: "Bestseller",
  subtitulo: "La obra que Lorca nunca escribió",
  poster: "/bestseller/poster.jpg",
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
    "En gira por toda España. Consulta las próximas fechas en la sección de Gira. El texto está publicado en libro por Lastura Ediciones.",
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
  proyectoSlug: "bestseller",
};

/* ------------------------------------------------------------------ */
/*  PROYECTOS                                                          */
/*  Teatro: Bestseller (en gira) y Aurora (próximo estreno).           */
/*  Audiovisual: ver `documentales` más abajo (Héctor, Guerreros).     */
/* ------------------------------------------------------------------ */
export const proyectos: Proyecto[] = [
  {
    slug: "bestseller",
    titulo: "Bestseller",
    tipo: "teatro",
    anio: 2025,
    estado: "en-gira",
    destacado: true,
    cartel: "/bestseller/poster.jpg",
    genero: "Comedia teatral · con Nacho Guerreros",
    sinopsisCorta:
      "La obra que Lorca nunca escribió. Comedia con Nacho Guerreros sobre un escritor, su mujer y una community manager sin escrúpulos.",
    sinopsis:
      "Una comedia teatral protagonizada por Nacho Guerreros, escrita por Ozkar Galán y dirigida por Gabriel Olivares.\n\nLa historia sigue a Paco (Nacho Guerreros), un escritor poco visible en redes cuya última novela pasa sin pena ni gloria. Su mujer, Begoña, contrata a María, una community manager sin escrúpulos que intenta viralizarlo a toda costa, convirtiendo su libro en un fenómeno sobre Federico García Lorca que él jamás escribió.",
    fichaArtistica: [
      {
        rol: "Reparto",
        nombre:
          "Nacho Guerreros (Paco), Ana Arias (María), Rebeca Sala (Begoña) y Andrea Alvarado (Kiara)",
      },
      { rol: "Autoría", nombre: "Ozkar Galán" },
      { rol: "Dirección", nombre: "Gabriel Olivares" },
    ],
    fichaTecnica: [
      {
        rol: "Producción",
        nombre: "Horma Creativa · Mister Chaise Longue · Vania Produccions",
      },
    ],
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
    // Pon el ID de YouTube del tráiler cuando lo tengáis.
    trailerYoutubeId: "PLACEHOLDER_BS_TRAILER",
  },
  {
    slug: "aurora",
    titulo: "Aurora",
    tipo: "teatro",
    anio: 2027,
    estado: "proximamente",
    destacado: true,
    genero: "Próximo estreno · octubre de 2027",
    sinopsisCorta:
      "El nuevo montaje de Mister Chaise Longue. Estreno previsto para octubre de 2027.",
    sinopsis:
      "Aurora es el próximo proyecto teatral de Mister Chaise Longue, con estreno previsto para octubre de 2027. Pronto desvelaremos más detalles: reparto, equipo y primeras fechas.",
    fichaArtistica: [{ rol: "Producción", nombre: "Mister Chaise Longue" }],
    fichaTecnica: [{ rol: "Producción", nombre: "Mister Chaise Longue" }],
    galeria: [],
  },
];

/* ------------------------------------------------------------------ */
/*  GIRA — FUNCIONES DE «BESTSELLER»                                   */
/*  Hoy = diciembre de 2026. Las fechas pasadas se pliegan al final    */
/*  de /gira automáticamente. Para añadir una función: copia un objeto */
/*  y cambia fecha, ciudad, sala (teatro) y el enlace de entradas.     */
/* ------------------------------------------------------------------ */
export const funciones: Funcion[] = [
  /* ---- PRÓXIMAS FECHAS (2027) ---- */
  {
    id: "f-malaga",
    proyectoSlug: "bestseller",
    fecha: "2027-01-10",
    ciudad: "Málaga",
    sala: "",
    estado: "venta",
  },
  {
    id: "f-tomares",
    proyectoSlug: "bestseller",
    fecha: "2027-01-21",
    ciudad: "Tomares",
    sala: "Sevilla",
    estado: "venta",
  },
  {
    id: "f-villamuriel",
    proyectoSlug: "bestseller",
    fecha: "2027-01-24",
    ciudad: "Villamuriel de Cerrato",
    sala: "Palencia",
    estado: "venta",
  },
  {
    id: "f-granada-12",
    proyectoSlug: "bestseller",
    fecha: "2027-02-12",
    ciudad: "Granada",
    sala: "",
    estado: "venta",
  },
  {
    id: "f-granada-13",
    proyectoSlug: "bestseller",
    fecha: "2027-02-13",
    ciudad: "Granada",
    sala: "",
    estado: "venta",
  },
  {
    id: "f-pulpi",
    proyectoSlug: "bestseller",
    fecha: "2027-03-06",
    ciudad: "Pulpí",
    sala: "Almería",
    estado: "venta",
  },
  {
    id: "f-cordoba",
    proyectoSlug: "bestseller",
    fecha: "2027-04-07",
    hora: "Matinal y tarde",
    ciudad: "Córdoba",
    sala: "Doble función",
    estado: "venta",
  },
  {
    id: "f-aspe",
    proyectoSlug: "bestseller",
    fecha: "2027-04-17",
    ciudad: "Aspe",
    sala: "Alicante",
    estado: "venta",
  },
  {
    id: "f-roquetas",
    proyectoSlug: "bestseller",
    fecha: "2027-05-01",
    ciudad: "Roquetas de Mar",
    sala: "Almería",
    estado: "venta",
  },
  {
    id: "f-peal",
    proyectoSlug: "bestseller",
    fecha: "2027-05-14",
    ciudad: "Peal de Becerro",
    sala: "Jaén",
    estado: "venta",
  },
  {
    id: "f-alicante",
    proyectoSlug: "bestseller",
    fecha: "2027-06-04",
    ciudad: "Alicante",
    sala: "",
    estado: "venta",
  },

  /* ---- HISTÓRICO (2026) — se pliega al final de /gira ---- */
  {
    id: "h-mostoles",
    proyectoSlug: "bestseller",
    fecha: "2026-02-07",
    ciudad: "Móstoles",
    sala: "Madrid",
    estado: "agotado",
  },
  {
    id: "h-donosti",
    proyectoSlug: "bestseller",
    fecha: "2026-02-13",
    ciudad: "Donostia / San Sebastián",
    sala: "Gipuzkoa",
    estado: "agotado",
  },
  {
    id: "h-ciempozuelos",
    proyectoSlug: "bestseller",
    fecha: "2026-05-30",
    ciudad: "Ciempozuelos",
    sala: "Madrid",
    estado: "agotado",
  },
  {
    id: "h-logrono",
    proyectoSlug: "bestseller",
    fecha: "2026-06-07",
    ciudad: "Logroño",
    sala: "La Rioja",
    estado: "agotado",
  },
  {
    id: "h-chiclana",
    proyectoSlug: "bestseller",
    fecha: "2026-08-19",
    ciudad: "Chiclana",
    sala: "Cádiz",
    estado: "agotado",
  },
  {
    id: "h-calahorra",
    proyectoSlug: "bestseller",
    fecha: "2026-08-29",
    ciudad: "Calahorra",
    sala: "La Rioja",
    estado: "agotado",
  },
  {
    // OJO: el mes del Teatro Pavón está por confirmar (temporada del 9 al 27).
    id: "h-pavon",
    proyectoSlug: "bestseller",
    fecha: "2026-09-09",
    ciudad: "Madrid",
    sala: "Teatro Pavón · temporada 9–27",
    estado: "agotado",
  },
  {
    id: "h-pinto",
    proyectoSlug: "bestseller",
    fecha: "2026-10-03",
    ciudad: "Pinto",
    sala: "Madrid",
    estado: "agotado",
  },
  {
    id: "h-ubeda",
    proyectoSlug: "bestseller",
    fecha: "2026-10-04",
    ciudad: "Úbeda",
    sala: "Jaén",
    estado: "agotado",
  },
  {
    id: "h-vigo",
    proyectoSlug: "bestseller",
    fecha: "2026-10-24",
    ciudad: "Vigo",
    sala: "Pontevedra",
    estado: "agotado",
  },
  {
    id: "h-canals",
    proyectoSlug: "bestseller",
    fecha: "2026-10-31",
    ciudad: "Canals",
    sala: "Valencia",
    estado: "agotado",
  },
  {
    id: "h-san-fernando",
    proyectoSlug: "bestseller",
    fecha: "2026-11-07",
    ciudad: "San Fernando de Henares",
    sala: "Madrid",
    estado: "agotado",
  },
  {
    id: "h-san-martin",
    proyectoSlug: "bestseller",
    fecha: "2026-11-08",
    ciudad: "San Martín de la Vega",
    sala: "Madrid",
    estado: "agotado",
  },
  {
    id: "h-guadalajara",
    proyectoSlug: "bestseller",
    fecha: "2026-11-14",
    ciudad: "Guadalajara",
    sala: "",
    estado: "agotado",
  },
  {
    id: "h-herencia",
    proyectoSlug: "bestseller",
    fecha: "2026-11-28",
    ciudad: "Herencia",
    sala: "Ciudad Real",
    estado: "agotado",
  },
  {
    id: "h-elche",
    proyectoSlug: "bestseller",
    fecha: "2026-12-04",
    ciudad: "Elche",
    sala: "Alicante",
    estado: "agotado",
  },
  {
    id: "h-elda",
    proyectoSlug: "bestseller",
    fecha: "2026-12-05",
    ciudad: "Elda",
    sala: "Alicante",
    estado: "agotado",
  },
  {
    id: "h-molina",
    proyectoSlug: "bestseller",
    fecha: "2026-12-11",
    ciudad: "Molina de Segura",
    sala: "Murcia",
    estado: "agotado",
  },
  {
    id: "h-huercal",
    proyectoSlug: "bestseller",
    fecha: "2026-12-12",
    ciudad: "Huércal-Overa",
    sala: "Almería",
    estado: "agotado",
  },
];

/* ------------------------------------------------------------------ */
/*  PODCAST                                                            */
/* ------------------------------------------------------------------ */
export const podcastInfo = {
  titulo: "MCL Podcast",
  presentador: "Nacho Guerreros",
  // Foto conjunta de Nacho Guerreros y Pedro Palacios para la portada.
  fotoPortada: "/podcast/portada.png",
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
/*  DOCUMENTALES (ÁREA AUDIOVISUAL)                                    */
/* ------------------------------------------------------------------ */
export const documentales: Documental[] = [
  {
    slug: "hector",
    titulo: "Héctor",
    estado: "publicado",
    sinopsis:
      "Documental basado en la historia de Héctor, un joven mallorquín que lucha contra su adicción a las drogas. Un retrato honesto y cercano sobre la caída, la familia y el difícil camino de volver a empezar.",
    fichaTecnica: [{ rol: "Producción", nombre: "Mister Chaise Longue" }],
    poster: "/hector/poster.jpg",
    // Fotos del rodaje (se abren a pantalla completa al pulsar).
    galeria: [
      "/hector/foto-01.jpg",
      "/hector/foto-02.jpg",
      "/hector/foto-03.jpg",
      "/hector/foto-04.jpg",
      "/hector/foto-05.jpg",
      "/hector/foto-06.jpg",
      "/hector/foto-07.jpg",
      "/hector/foto-08.jpg",
      "/hector/foto-09.jpg",
      "/hector/foto-10.jpg",
      "/hector/foto-11.jpg",
      "/hector/foto-12.jpg",
      "/hector/foto-13.jpg",
      "/hector/foto-14.jpg",
    ],
  },
  {
    slug: "guerreros",
    titulo: "Guerreros",
    estado: "proximamente",
    sinopsis:
      "Documental centrado en la vida y la trayectoria de Nacho Guerreros. Próximo lanzamiento: estamos a la espera del tráiler oficial.",
    fichaTecnica: [{ rol: "Producción", nombre: "Mister Chaise Longue" }],
    // Cuando llegue el tráiler, pon aquí su ID de YouTube.
    trailerYoutubeId: "PLACEHOLDER_GUERREROS_TRAILER",
    poster: "",
  },
];

/* ------------------------------------------------------------------ */
/*  EQUIPO                                                             */
/* ------------------------------------------------------------------ */
export const textoProductora = {
  titular: "Hacemos cultura sin tomárnosla demasiado en serio",
  cuerpo:
    "Mister Chaise Longue es una productora española de teatro y audiovisual fundada en 2025 por Nacho Guerreros y Pedro Palacios. Producimos espectáculos de teatro que giran por toda España —con Bestseller a la cabeza—, documentales con mirada propia y un podcast semanal. Nos gusta el humor, el oficio bien hecho y la tumbona: trabajar mucho para que luego parezca que no cuesta nada.",
};

/* Galería "Entre bastidores" de la página de Equipo (fotos reales).
   Se muestra como carrusel animado (igual que la galería de Bestseller).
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
    nombre: "Pedro Palacios",
    rol: "Productor ejecutivo",
    // Sube su retrato a /public/equipo/pedro.jpg y pon la ruta aquí.
    foto: "",
    bio: "Licenciado por la Escuela Superior de Arte Dramático (ESAD) de Valladolid en dirección de escena, dramaturgia e interpretación. Ha trabajado como director de actores en el Circo de los Horrores, además de como actor en diferentes funciones. Desde 2025 inicia esta aventura de producción en Mister Chaise Longue junto a su socio y amigo Nacho Guerreros.",
  },
  {
    nombre: "Nacho Guerreros",
    rol: "Actor y productor",
    // Sube su retrato a /public/equipo/nacho.jpg y pon la ruta aquí.
    foto: "",
    bio: "Ignacio Guerreros García, conocido como Nacho Guerreros, es un actor español conocido principalmente por sus personajes en las series de televisión Aquí no hay quien viva (José María) y La que se avecina (Coque). Además, lleva más de 10 años produciendo sus propias obras —Juguetes Rotos, Dos Tronos Dos Reinas, Bestseller…—, en las que participa también como protagonista, con una amplia lista de producciones a sus espaldas. Desde 2025 inicia esta aventura de producción en Mister Chaise Longue junto a su socio y amigo Pedro Palacios.",
  },
];

/* ------------------------------------------------------------------ */
/*  COLABORADORES / TEATROS                                            */
/* ------------------------------------------------------------------ */
export const colaboradores: string[] = [
  "Horma Creativa",
  "Vania Produccions",
  "Lastura Ediciones",
  "Teatro Pavón",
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
