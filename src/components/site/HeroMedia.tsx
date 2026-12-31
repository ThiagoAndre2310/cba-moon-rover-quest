import type { RefObject } from "react";

const ALT =
  "Participantes conducen un rover de propulsión humana por el circuito pedregoso de NASA HERC";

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
        className="cinematic-media absolute inset-0 size-full object-cover object-[68%_50%]"
      />
      <video
        ref={videoRef}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        className={
          "cinematic-media absolute inset-0 size-full object-cover object-[68%_50%] transition-opacity duration-1000 " +
          (playing ? "opacity-100" : "opacity-0")
        }
      >
      </video>
    </>
  );
}
