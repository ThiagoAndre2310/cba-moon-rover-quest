import { AmbientVideo } from "./AmbientVideo";
import type { LibraryVideo } from "./video-library";

/** Full-bleed decorative video plane embedded in an existing site area. */
export function VideoFeature({
  video,
  className = "",
  startAtSeconds = 0,
}: {
  video: LibraryVideo;
  className?: string;
  startAtSeconds?: number;
}) {
  return (
    <section
      aria-label="Secuencia visual"
      className={`video-reel relative isolate min-h-[clamp(18rem,42svh,34rem)] overflow-hidden bg-ink ${className}`}
    >
      <AmbientVideo video={video} fill startAtSeconds={startAtSeconds} />
      <div
        aria-hidden="true"
        className="video-reel-vignette pointer-events-none absolute inset-0"
      />
      <div aria-hidden="true" className="video-reel-orbit pointer-events-none absolute inset-0" />
      <span
        aria-hidden="true"
        className="video-reel-scan pointer-events-none absolute inset-y-0 left-0 w-[22%]"
      />
    </section>
  );
}
