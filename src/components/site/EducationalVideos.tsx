import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

import { withBaseUrl } from "@/lib/base-url";
import type { LibraryVideo } from "./video-library";

/** Contextual, click-to-load media used inside the educational article it supports. */
export function EducationalVideo({
  video,
  active,
  onActivate,
}: {
  video: LibraryVideo;
  active: boolean;
  onActivate: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const poster = video.posterSrc
    ? withBaseUrl(video.posterSrc)
    : video.poster
      ? withBaseUrl(`/videos/posters/${video.poster}`)
      : undefined;
  const fileUrl = withBaseUrl(video.src ?? `/videos/${video.file}`);
  const mobileFileUrl = video.mobileSrc ? withBaseUrl(video.mobileSrc) : undefined;

  useEffect(() => {
    if (!active) return;
    const element = videoRef.current;
    element?.focus();
    if (!element || !mobileFileUrl) return;

    const viewport = window.matchMedia("(max-width: 767px)");
    const reloadSource = () => element.load();
    viewport.addEventListener("change", reloadSource);
    return () => viewport.removeEventListener("change", reloadSource);
  }, [active, mobileFileUrl]);

  return (
    <article className="group overflow-hidden rounded-2xl bg-white shadow-float ring-1 ring-navy/10 transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-video overflow-hidden bg-gradient-deep">
        {failed ? (
          <div className="relative grid size-full place-items-center bg-navy p-5 text-center text-white">
            <div role="status" className="text-sm">
              <p>No se pudo cargar el video.</p>
              <div className="mt-3 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  className="underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-glow"
                  onClick={() => setFailed(false)}
                >
                  Reintentar
                </button>
                <a className="underline underline-offset-2" href={fileUrl}>
                  Abrir el archivo MP4
                </a>
              </div>
            </div>
          </div>
        ) : active ? (
          <video
            ref={videoRef}
            className="size-full bg-ink object-contain"
            controls
            playsInline
            preload="metadata"
            tabIndex={0}
            poster={poster}
            aria-label={video.title}
            onError={() => setFailed(true)}
          >
            {mobileFileUrl ? (
              <source src={mobileFileUrl} type="video/mp4" media="(max-width: 767px)" />
            ) : null}
            <source
              src={fileUrl}
              type="video/mp4"
              media={mobileFileUrl ? "(min-width: 768px)" : undefined}
            />
            Tu navegador no puede reproducir este video. Puedes{" "}
            <a href={fileUrl}>abrir el archivo MP4</a>.
          </video>
        ) : (
          <button
            type="button"
            onClick={onActivate}
            className="group relative grid size-full cursor-pointer place-items-center overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-azure"
            aria-label={`Cargar video: ${video.title}`}
          >
            {poster ? (
              <img
                src={poster}
                alt=""
                loading="lazy"
                decoding="async"
                width={video.posterSrc ? 1500 : 960}
                height={video.posterSrc ? 1000 : 540}
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            ) : (
              <span className="absolute inset-0 grid place-items-center border-b border-glow/20 bg-gradient-deep font-mono text-sm tracking-[0.25em] text-glow/75">
                MP4 · {video.file.replace(/\.mp4$/i, "")}
              </span>
            )}
            <span className="absolute inset-0 grid place-items-center bg-navy/20 transition-colors group-hover:bg-navy/40">
              <span className="grid size-12 place-items-center rounded-full bg-white/95 text-navy shadow-lg transition-transform group-hover:scale-110">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden="true" />
              </span>
            </span>
            <span className="absolute bottom-3 left-3 rounded-full bg-navy/85 px-3 py-1 text-xs font-medium text-white">
              Cargar reproductor
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <p className="eyebrow text-azure">{video.category}</p>
        <h3 className="mt-2 text-lg font-semibold text-navy">{video.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{video.visual}</p>
        {video.duration && video.dimensions && video.size ? (
          <p className="mt-3 font-mono text-[0.68rem] text-muted-foreground">
            {video.duration} · {video.dimensions} · {video.size}
          </p>
        ) : null}
      </div>
    </article>
  );
}
