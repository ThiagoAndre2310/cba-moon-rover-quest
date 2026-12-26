import type { RefObject } from "react";

import loopVideo from "@/assets/rover-terreno-loop.mp4.asset.json";

const ALT =
  "Dos pilotos estudiantes conducen un rover de propulsión humana sobre un terreno rocoso al anochecer";

type HeroMediaProps = {
  poster: string;
  videoRef: RefObject<HTMLVideoElement | null>;
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
};

/** Hero backdrop: the photograph paints first, then the looping video fades in over it. */
export function HeroMedia({ poster, videoRef, playing, onPlayingChange }: HeroMediaProps) {
  return (
    <>
      <img
        src={poster}
        alt={ALT}
        fetchPriority="high"
        width={1792}
        height={1008}
        className="absolute inset-0 size-full object-cover object-[68%_50%]"
      />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        className={
          "absolute inset-0 size-full object-cover object-[68%_50%] transition-opacity duration-1000 " +
          (playing ? "opacity-100" : "opacity-0")
        }
      >
        <source src={loopVideo.url} type="video/mp4" />
      </video>
    </>
  );
}
