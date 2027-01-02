export type VideoCategory = "Astronomía" | "Ciencia" | "Exploración" | "Por identificar";

export type LibraryVideo = {
  file: string;
  src?: string;
  mobileSrc?: string;
  poster?: string;
  posterSrc?: string;
  title: string;
  visual: string;
  category: VideoCategory;
  duration?: string;
  dimensions?: string;
  size?: string;
};

// The source opens with an 18-second title slate; decorative playback starts at the rover footage.
export const HERC_VIDEO_START_SECONDS = 18;

export const LIBRARY_VIDEOS: LibraryVideo[] = [
  {
    file: "herc-2024",
    src: "/assets/nasa/mission/herc-2024-preview.mp4",
    mobileSrc: "/assets/nasa/mission/herc-2024-mobile.mp4",
    posterSrc: "/assets/nasa/shared/herc-students-rover.webp",
    title: "NASA HERC 2024 en el circuito",
    visual:
      "Participantes conducen un rover de propulsión humana por el circuito pedregoso de NASA HERC.",
    category: "Exploración",
  },
  {
    file: "140733-775596128_medium.mp4",
    poster: "black-hole.png",
    title: "Visualización de un agujero negro",
    visual: "Fotograma con un agujero negro y un disco brillante de material alrededor.",
    category: "Astronomía",
    duration: "58 s",
    dimensions: "1280 × 720",
    size: "8,3 MiB",
  },
  {
    file: "228-135860602_medium.mp4",
    poster: "rocket-launch.png",
    title: "Lanzamiento de un cohete",
    visual: "Despegue vertical de un cohete desde una plataforma junto a la costa.",
    category: "Exploración",
    duration: "61 s",
    dimensions: "1280 × 720",
    size: "19,4 MiB",
  },
  {
    file: "256756_medium.mp4",
    poster: "jupiter-probe.png",
    title: "Nave espacial frente a Júpiter",
    visual: "Una nave aparece frente a Júpiter y su Gran Mancha Roja.",
    category: "Exploración",
    duration: "15 s",
    dimensions: "2560 × 1440",
    size: "4,3 MiB",
  },
  {
    file: "2619-865412755_medium.mp4",
    poster: "solar-system.png",
    title: "Órbitas del sistema solar",
    visual: "Animación de órbitas planetarias alrededor del Sol.",
    category: "Astronomía",
    duration: "32 s",
    dimensions: "1280 × 720",
    size: "11,2 MiB",
  },
  {
    file: "262188_medium.mp4",
    poster: "microscope.png",
    title: "Observación con microscopio",
    visual: "Una persona con guante azul prepara una muestra bajo un microscopio.",
    category: "Ciencia",
    duration: "14 s",
    dimensions: "2730 × 1440",
    size: "6,0 MiB",
  },
  {
    file: "308739.mp4",
    poster: "nebula.png",
    title: "Nebulosa y campo estelar",
    visual: "Nube de gas iluminada en tonos rojizos dentro de un campo de estrellas.",
    category: "Astronomía",
    duration: "8 s",
    dimensions: "1920 × 1080",
    size: "4,2 MiB",
  },
  ...[
    "137081-765727884_medium.mp4",
    "147324-791334109_medium.mp4",
    "284181.mp4",
    "5373-183629075_medium.mp4",
    "55759-503981014_medium.mp4",
    "71715-539969521_medium.mp4",
  ].map((file) => ({
    file,
    title: file.replace(/\.mp4$/i, ""),
    visual: "Clip disponible; falta confirmar su contenido antes de añadir una descripción.",
    category: "Por identificar" as const,
  })),
];

export const FEATURED_EDUCATIONAL_VIDEOS = LIBRARY_VIDEOS.filter(
  (video) => video.category !== "Por identificar",
);
