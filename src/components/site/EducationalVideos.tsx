import { useState } from "react";
import { Play } from "lucide-react";

import { withBaseUrl } from "@/lib/base-url";
import { prefersReducedMotion } from "@/lib/motion";
import { Reveal } from "./Reveal";

const VIDEOS = [
  {
    file: "140733-775596128_medium.mp4",
    poster: "black-hole.png",
    title: "Visualización de un agujero negro",
    visual: "Fotograma con un agujero negro y un disco brillante de material alrededor.",
    duration: "58 s",
    dimensions: "1280 × 720",
    size: "8,3 MiB",
  },
  {
    file: "228-135860602_medium.mp4",
    poster: "rocket-launch.png",
    title: "Lanzamiento de un cohete",
    visual: "Despegue vertical de un cohete desde una plataforma junto a la costa.",
    duration: "61 s",
    dimensions: "1280 × 720",
    size: "19,4 MiB",
  },
  {
    file: "256756_medium.mp4",
    poster: "jupiter-probe.png",
    title: "Nave espacial frente a Júpiter",
    visual: "Una nave aparece frente a Júpiter y su Gran Mancha Roja.",
    duration: "15 s",
    dimensions: "2560 × 1440",
    size: "4,3 MiB",
  },
  {
    file: "2619-865412755_medium.mp4",
    poster: "solar-system.png",
    title: "Órbitas del sistema solar",
    visual: "Animación de órbitas planetarias alrededor del Sol.",
    duration: "32 s",
    dimensions: "1280 × 720",
    size: "11,2 MiB",
  },
  {
    file: "262188_medium.mp4",
    poster: "microscope.png",
    title: "Observación con microscopio",
    visual: "Una persona con guante azul prepara una muestra bajo un microscopio.",
    duration: "14 s",
    dimensions: "2730 × 1440",
    size: "6,0 MiB",
  },
  {
    file: "308739.mp4",
    poster: "nebula.png",
    title: "Nebulosa y campo estelar",
    visual: "Nube de gas iluminada en tonos rojizos dentro de un campo de estrellas.",
    duration: "8 s",
    dimensions: "1920 × 1080",
    size: "4,2 MiB",
  },
] as const;

function VideoCard({
  video,
  active,
  onActivate,
}: {
  video: (typeof VIDEOS)[number];
  active: boolean;
  onActivate: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const poster = withBaseUrl(`/videos/posters/${video.poster}`);

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-float ring-1 ring-navy/10 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-video overflow-hidden bg-navy">
        {failed ? (
          <div className="relative size-full">
            <img src={poster} alt="" className="size-full object-cover" />
            <p role="status" className="absolute inset-x-3 bottom-3 rounded-lg bg-navy/90 p-3 text-sm text-white">
              No se pudo reproducir el video. {" "}
              <a className="underline underline-offset-2" href={withBaseUrl(`/videos/${video.file}`)}>
                Abrir el archivo MP4
              </a>
            </p>
          </div>
        ) : active ? (
          <video
            className="size-full object-cover"
            controls
            muted
            loop
            playsInline
            autoPlay={!prefersReducedMotion()}
            preload="none"
            poster={poster}
            aria-label={`${video.title}. ${video.visual}`}
            onError={() => setFailed(true)}
          >
            <source src={withBaseUrl(`/videos/${video.file}`)} type="video/mp4" />
            Tu navegador no puede reproducir este video. Puedes abrirlo directamente: {" "}
            <a href={withBaseUrl(`/videos/${video.file}`)}>descargar el video</a>.
          </video>
        ) : (
          <button
            type="button"
            onClick={onActivate}
            className="group relative size-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-azure"
            aria-label={`Reproducir video: ${video.title}`}
          >
            <img
              src={poster}
              alt=""
              loading="lazy"
              decoding="async"
              width={960}
              height={540}
              className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 grid place-items-center bg-navy/20 transition-colors group-hover:bg-navy/35">
              <span className="grid size-12 place-items-center rounded-full bg-white/95 text-navy shadow-lg transition-transform group-hover:scale-110">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-xs font-medium text-white">
              Reproducir video
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-navy">{video.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{video.visual}</p>
        <p className="mt-3 font-mono text-[0.68rem] text-muted-foreground">
          {video.duration} · {video.dimensions} · {video.size}
        </p>
      </div>
    </article>
  );
}

export function EducationalVideos() {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  return (
    <div className="mt-16 border-t border-navy/15 pt-10 sm:mt-20 sm:pt-14">
      <div className="max-w-2xl">
        <p className="eyebrow text-azure">Biblioteca audiovisual</p>
        <h3 className="mt-4 text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
          Exploraciones en video
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Piezas visuales disponibles en el proyecto. Al reproducir una, las demás permanecen como
          posters para reducir descargas y movimiento simultáneo.
        </p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {VIDEOS.map((video, index) => (
          <Reveal key={video.file} delay={(index % 3) * 70}>
            <VideoCard
              video={video}
              active={activeVideo === video.file}
              onActivate={() => setActiveVideo(video.file)}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
