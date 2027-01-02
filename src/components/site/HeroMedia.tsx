import type { RefObject } from "react";

const ALT =
  "Participantes conducen un rover de propulsión humana por el circuito pedregoso de NASA HERC";

type HeroMediaProps = {
  poster: string;
  desktopVideo: string;
  mobileVideo: string;
  videoRef: RefObject<HTMLVideoElement | null>;
  playing: boolean;
  onPlayingChange: (playing: boolean) => void;
};

/** Hero backdrop: the photograph paints first, then the looping video fades in over it. */
export function HeroMedia({
  poster,
  desktopVideo,
  mobileVideo,
  videoRef,
  playing,
  onPlayingChange,
}: HeroMediaProps) {
  return (
    <>
      <img
        src={poster}
        alt={ALT}
        fetchPriority="high"
        width={1500}
        height={1000}
        className="cinematic-media absolute inset-0 size-full object-cover object-[68%_50%]"
      />
      <video
        ref={videoRef}
        poster={poster}
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        onError={() => onPlayingChange(false)}
        className={
          "cinematic-media absolute inset-0 size-full object-cover object-[68%_50%] transition-opacity duration-1000 " +
          (playing ? "opacity-100" : "opacity-0")
        }
      >
        <source src={mobileVideo} type="video/mp4" media="(max-width: 767px)" />
        <source src={desktopVideo} type="video/mp4" media="(min-width: 768px)" />
      </video>
    </>
  );
}
