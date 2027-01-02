import { useEffect, useRef, useState } from "react";

import { withBaseUrl } from "@/lib/base-url";
import type { LibraryVideo } from "./video-library";

/** Muted decorative footage: only fetches near view, loops while visible, and keeps its poster fallback. */
export function AmbientVideo({
  video,
  className = "",
  startAtSeconds = 0,
  fill = false,
}: {
  video: LibraryVideo;
  className?: string;
  startAtSeconds?: number;
  fill?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [nearViewport, setNearViewport] = useState(false);
  const source = withBaseUrl(video.src ?? `/videos/${video.file}`);
  const mobileSource = video.mobileSrc ? withBaseUrl(video.mobileSrc) : undefined;
  const poster = video.posterSrc
    ? withBaseUrl(video.posterSrc)
    : video.poster
      ? withBaseUrl(`/videos/posters/${video.poster}`)
      : undefined;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!("IntersectionObserver" in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setNearViewport(Boolean(entry?.isIntersecting)),
      { rootMargin: "240px 0px", threshold: 0.01 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canPlay = () =>
      nearViewport && !reducedMotion.matches && document.visibilityState === "visible";

    const seekToStart = () => {
      if (startAtSeconds <= 0 || !Number.isFinite(element.duration)) return;
      const start = Math.min(startAtSeconds, Math.max(0, element.duration - 0.5));
      if (element.currentTime < start || element.ended) element.currentTime = start;
    };

    const syncPlayback = () => {
      if (!canPlay()) return;
      if (element.readyState === 0) {
        element.load();
        return;
      }
      if (startAtSeconds > 0 && element.readyState < HTMLMediaElement.HAVE_METADATA) return;
      seekToStart();
      void element.play().catch(() => undefined);
    };

    const restartDecorativeLoop = () => {
      if (!canPlay()) return;
      seekToStart();
      void element.play().catch(() => undefined);
    };

    const syncDocumentVisibility = () => {
      if (document.visibilityState === "hidden") {
        element.pause();
        return;
      }
      syncPlayback();
    };

    const syncMotionPreference = () => {
      if (reducedMotion.matches) {
        element.pause();
        return;
      }
      syncPlayback();
    };

    element.addEventListener("loadedmetadata", syncPlayback);
    element.addEventListener("loadeddata", syncPlayback);
    element.addEventListener("canplay", syncPlayback);
    if (startAtSeconds > 0) element.addEventListener("ended", restartDecorativeLoop);
    if (canPlay()) syncPlayback();
    else element.pause();
    document.addEventListener("visibilitychange", syncDocumentVisibility);
    reducedMotion.addEventListener("change", syncMotionPreference);
    return () => {
      element.removeEventListener("loadedmetadata", syncPlayback);
      element.removeEventListener("loadeddata", syncPlayback);
      element.removeEventListener("canplay", syncPlayback);
      if (startAtSeconds > 0) element.removeEventListener("ended", restartDecorativeLoop);
      document.removeEventListener("visibilitychange", syncDocumentVisibility);
      reducedMotion.removeEventListener("change", syncMotionPreference);
    };
  }, [nearViewport, startAtSeconds]);

  return (
    <div
      ref={rootRef}
      className={`ambient-video isolate overflow-hidden ${fill ? "absolute inset-0 size-full" : "relative"} ${className}`}
    >
      {poster ? (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
        />
      ) : null}
      <video
        ref={videoRef}
        poster={poster}
        autoPlay={nearViewport && startAtSeconds <= 0}
        muted
        loop={startAtSeconds <= 0}
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 size-full object-cover"
      >
        {mobileSource ? (
          <source src={mobileSource} type="video/mp4" media="(max-width: 767px)" />
        ) : null}
        <source
          src={source}
          type="video/mp4"
          media={mobileSource ? "(min-width: 768px)" : undefined}
        />
      </video>
      <div
        aria-hidden="true"
        className="ambient-video-shade pointer-events-none absolute inset-0"
      />
    </div>
  );
}
