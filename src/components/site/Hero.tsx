import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useParallax } from "@/hooks/use-parallax";
import { withBaseUrl } from "@/lib/base-url";

import { ActionLink } from "./ActionLink";
import { HeroMedia } from "./HeroMedia";
import { HERC_VIDEO_START_SECONDS } from "./video-library";

const heroImage = withBaseUrl("/assets/nasa/shared/herc-students-rover.webp");
const desktopVideo = withBaseUrl("/assets/nasa/mission/herc-2024-preview.mp4");
const mobileVideo = withBaseUrl("/assets/nasa/mission/herc-2024-mobile.mp4");

const FACTS = [
  { value: "De propulsión humana", label: "Movilidad" },
  { value: "Liderado por estudiantes", label: "Proyecto" },
  { value: "Terreno planetario", label: "Desafío" },
  { value: "Aprender haciendo", label: "Enfoque" },
];

const delay = (ms: number) => ({ "--line-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  const mediaRef = useParallax<HTMLDivElement>(-0.18);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const viewport = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canPlay = () => !reducedMotion.matches || import.meta.env.DEV;
    const seekToAction = () => {
      if (!canPlay() || video.readyState < HTMLMediaElement.HAVE_METADATA) return;
      const start = Math.min(HERC_VIDEO_START_SECONDS, Math.max(0, video.duration - 0.5));
      if (video.currentTime < start || video.ended) video.currentTime = start;
      void video.play().catch(() => setPlaying(false));
    };
    const syncVideo = () => {
      video.pause();
      setPlaying(false);
      if (canPlay()) video.load();
    };
    const restartActionLoop = () => {
      if (!canPlay()) return;
      video.currentTime = Math.min(HERC_VIDEO_START_SECONDS, Math.max(0, video.duration - 0.5));
      void video.play().catch(() => setPlaying(false));
    };

    video.addEventListener("loadedmetadata", seekToAction);
    video.addEventListener("canplay", seekToAction);
    video.addEventListener("ended", restartActionLoop);
    syncVideo();
    viewport.addEventListener("change", syncVideo);
    reducedMotion.addEventListener("change", syncVideo);
    return () => {
      video.removeEventListener("loadedmetadata", seekToAction);
      video.removeEventListener("canplay", seekToAction);
      video.removeEventListener("ended", restartActionLoop);
      viewport.removeEventListener("change", syncVideo);
      reducedMotion.removeEventListener("change", syncVideo);
    };
  }, []);

  return (
    <section
      id="inicio"
      className="hero-atmosphere relative isolate flex min-h-svh flex-col overflow-hidden text-primary-foreground"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <div ref={mediaRef} className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform">
          <HeroMedia
            poster={heroImage}
            desktopVideo={desktopVideo}
            mobileVideo={mobileVideo}
            videoRef={videoRef}
            playing={playing}
            onPlayingChange={setPlaying}
          />
        </div>
      </div>

      {/* Light control: readable copy on the left, open sky on the right */}
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/70 to-transparent lg:via-ink/45" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-ink via-ink/60 to-transparent" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-ink/80 to-transparent" />
      <div
        aria-hidden="true"
        className="hero-light-spill pointer-events-none absolute inset-0 -z-10"
      />

      {/* Orbital trajectories */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute -top-24 -right-40 -z-10 size-[34rem] text-glow opacity-50 sm:size-[44rem] lg:-top-32 lg:-right-32 lg:size-[56rem]"
      >
        <g className="orbit-slow">
          <circle
            cx="300"
            cy="300"
            r="280"
            stroke="currentColor"
            strokeOpacity="0.28"
            strokeDasharray="2 10"
          />
          <circle cx="300" cy="20" r="4" fill="currentColor" />
        </g>
        <g className="orbit-mid">
          <ellipse
            cx="300"
            cy="300"
            rx="230"
            ry="120"
            transform="rotate(-24 300 300)"
            stroke="currentColor"
            strokeOpacity="0.35"
          />
          <circle cx="510" cy="206" r="3" fill="currentColor" />
        </g>
        <circle cx="300" cy="300" r="170" stroke="currentColor" strokeOpacity="0.14" />
        <path d="M300 0v600M0 300h600" stroke="currentColor" strokeOpacity="0.08" />
      </svg>

      <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-end px-5 pt-32 sm:px-8 lg:px-12">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-9">
            <p className="eyebrow fade-in flex items-center gap-4 text-glow" style={delay(100)}>
              <span className="relative grid size-2 place-items-center">
                <span className="absolute size-2 rounded-full bg-glow motion-safe:animate-[ping-soft_2.4s_ease-out_infinite]" />
                <span className="size-1.5 rounded-full bg-glow" />
              </span>
              Proyecto estudiantil de ingeniería · Human Exploration Rover Desafío
            </p>

            <h1 className="mt-7 text-[clamp(2.75rem,7.2vw,7rem)] leading-[0.94] tracking-[-0.035em]">
              <span className="line-mask" style={delay(200)}>
                <span className="font-light">Ingeniería</span>
              </span>
              <span className="line-mask" style={delay(320)}>
                <span className="font-semibold">aprende a</span>
              </span>
              <span className="line-mask" style={delay(440)}>
                <span className="font-semibold text-glow">explorar.</span>
              </span>
            </h1>
          </div>

          <div className="fade-in lg:col-span-3 lg:pb-4" style={delay(800)}>
            <p className="max-w-sm text-base leading-relaxed text-primary-foreground/80 lg:text-[0.9375rem]">
              Diseñamos y ponemos a prueba un rover de propulsión humana para el Human Exploration
              Rover Desafío, que convierte la ingeniería práctica en una forma de aprender ciencia.
            </p>
          </div>
        </div>

        <div className="fade-in mt-10 flex flex-wrap items-center gap-4" style={delay(950)}>
          <ActionLink href="#mision">Conoce nuestra misión</ActionLink>
          <ActionLink to="/educacion" tone="outline">
            Explora el Centro educativo
          </ActionLink>
        </div>

        <dl
          className="fade-in mt-12 grid grid-cols-2 border-t border-primary-foreground/15 lg:mt-14 lg:grid-cols-4"
          style={delay(1100)}
        >
          {FACTS.map((fact, index) => (
            <div
              key={fact.label}
              className={
                "flex flex-col-reverse gap-1 py-5 pr-4 lg:py-7 " +
                (index % 2 === 1 ? "border-l border-primary-foreground/15 pl-5 " : "") +
                (index === 2 ? "lg:border-l lg:border-primary-foreground/15 lg:pl-5 " : "") +
                (index >= 2 ? "border-t border-primary-foreground/15 lg:border-t-0" : "")
              }
            >
              <dt className="eyebrow text-primary-foreground/60">{fact.label}</dt>
              <dd className="text-lg leading-snug font-medium tracking-tight sm:text-xl lg:text-2xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
