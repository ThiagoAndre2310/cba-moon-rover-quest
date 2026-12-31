import type { CSSProperties, ReactNode } from "react";

import { useParallax } from "@/hooks/use-parallax";

import { SectionLabel } from "./SectionLabel";

type PageHeroProps = {
  index: string;
  label: string;
  /** Headline, one entry per line. */
  lines: ReactNode[];
  intro: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  caption: string;
  children?: ReactNode;
};

const delay = (ms: number) => ({ "--line-delay": `${ms}ms` }) as CSSProperties;

/** Opening of an inner page: headline on the blueprint, photograph docked to the lower right. */
export function PageHero({
  index,
  label,
  lines,
  intro,
  image,
  imageAlt,
  imageWidth,
  imageHeight,
  caption,
  children,
}: PageHeroProps) {
  const imageRef = useParallax<HTMLDivElement>(0.045);

  return (
    <section data-page-index={index} className="page-hero-atmosphere relative isolate overflow-hidden text-primary-foreground">
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10" />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute -top-40 -left-48 -z-10 hidden size-[40rem] text-glow opacity-40 sm:block lg:size-[52rem]"
      >
        <g className="orbit-slow">
          <circle cx="300" cy="300" r="280" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 10" />
        </g>
        <circle cx="300" cy="300" r="190" stroke="currentColor" strokeOpacity="0.12" />
      </svg>

      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 pt-32 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:pt-44">
        <div className="lg:col-span-7 lg:pb-28">
          <div className="fade-in" style={delay(100)}>
            <SectionLabel index={index} className="text-glow">
              {label}
            </SectionLabel>
          </div>
          <h1 className="mt-8 text-[clamp(2.5rem,6vw,5.75rem)] leading-[0.98] tracking-[-0.035em]">
            {lines.map((line, lineIndex) => (
              <span key={lineIndex} className="line-mask" style={delay(200 + lineIndex * 120)}>
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p
            className="fade-in mt-8 max-w-xl text-lg leading-relaxed text-primary-foreground/75"
            style={delay(650)}
          >
            {intro}
          </p>
          {children ? (
            <div className="fade-in mt-10 flex flex-wrap gap-4" style={delay(800)}>
              {children}
            </div>
          ) : null}
        </div>

        <div className="fade-in relative lg:col-span-5 lg:self-end" style={delay(450)}>
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            fill="none"
            className="absolute -top-10 -left-10 hidden size-24 text-glow lg:block"
          >
            <circle cx="60" cy="60" r="44" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="3 6" />
            <path d="M60 4v24M60 92v24M4 60h24M92 60h24" stroke="currentColor" strokeOpacity="0.6" />
            <circle cx="60" cy="60" r="3" fill="currentColor" />
          </svg>
          <figure className="group relative -mx-5 overflow-hidden rounded-tl-[4.5rem] bg-ink/20 shadow-float ring-1 ring-inset ring-primary-foreground/10 sm:-mx-8 lg:mx-0 lg:-mr-12 min-[90rem]:-mr-[calc((100vw_-_90rem)/2_+_3rem)]">
            <div ref={imageRef} className="will-change-transform">
              <img
                src={image}
                alt={imageAlt}
                fetchPriority="high"
                width={imageWidth}
                height={imageHeight}
                className="aspect-3/2 w-full object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.04] lg:aspect-5/6"
              />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
            <figcaption className="eyebrow absolute bottom-5 left-6 text-primary-foreground/90 sm:left-8">
              {caption}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
