import wheelImage from "@/assets/wheel-detail.jpg";
import workshopImage from "@/assets/workshop-build.jpg";
import { useParallax } from "@/hooks/use-parallax";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const PILLARS = [
  {
    index: "A",
    title: "Desafío de ingeniería",
    body: "Un vehículo para dos pilotos, sin motor, capaz de superar pendientes, cráteres y roca suelta. Cada pieza se calcula, se fabrica y se pone a prueba en el taller.",
  },
  {
    index: "B",
    title: "Educación y divulgación",
    body: "Lo que aprendemos no se queda en el laboratorio: lo llevamos a aulas, ferias y comunidades para que más jóvenes se vean a sí mismos haciendo ciencia.",
  },
];

export function Mission() {
  const wheelRef = useParallax<HTMLDivElement>(0.1);

  return (
    <section id="mision" className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-44">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 hidden h-[78%] w-[34%] bg-gradient-sky lg:block"
      />

      <div className="relative mx-auto grid max-w-[90rem] gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-7">
          <Reveal>
            <SectionLabel index="01" className="text-azure">
              Misión
            </SectionLabel>
          </Reveal>

          <Reveal delay={80}>
            <h2 className="mt-8 text-[clamp(1.875rem,3.9vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.025em] text-navy">
              Construimos un rover de propulsión humana y, en el camino,{" "}
              <span className="text-azure">una generación que se atreve a hacer ciencia.</span>
            </h2>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              CBA HERC es un equipo estudiantil que se prepara para el Human Exploration Rover
              Challenge: una competencia internacional de ingeniería en la que estudiantes diseñan
              y conducen vehículos pensados para terrenos de otros mundos.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 sm:gap-8 lg:mt-24">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 120}>
                <div className="group border-t border-navy/20 pt-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-semibold tracking-tight text-navy">{pillar.title}</h3>
                    <span className="font-mono text-xs text-azure">{pillar.index}</span>
                  </div>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {pillar.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-5 lg:col-start-8 lg:pl-8">
          <div className="relative mx-auto max-w-md pb-20 pl-12 sm:pl-16 lg:mx-0 lg:mt-10 lg:max-w-none">
            <Reveal variant="clip">
              <figure className="group relative overflow-hidden rounded-tl-[4.5rem] rounded-br-[4.5rem] shadow-float">
                <img
                  src={workshopImage}
                  alt="Dos estudiantes ajustan el chasis de aluminio del rover en el taller"
                  loading="lazy"
                  width={1152}
                  height={1440}
                  className="aspect-4/5 w-full object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-linear-to-t from-navy/55 via-transparent to-transparent" />
                <figcaption className="eyebrow absolute right-6 bottom-6 text-primary-foreground/90">
                  Fig. 01 — Ensamble de chasis
                </figcaption>
              </figure>
            </Reveal>

            <div className="absolute bottom-0 left-0 w-36 sm:w-44" aria-hidden="false">
              <div ref={wheelRef} className="will-change-transform">
                <Reveal variant="left" delay={250}>
                  <div className="overflow-hidden rounded-full shadow-float ring-[6px] ring-background">
                    <img
                      src={wheelImage}
                      alt="Detalle de una rueda de malla metálica fabricada por el equipo"
                      loading="lazy"
                      width={1152}
                      height={1440}
                      className="aspect-square w-full scale-125 object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            </div>

            {/* Technical callout */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              fill="none"
              className="absolute -top-8 right-0 hidden size-28 text-azure sm:block lg:-right-6"
            >
              <circle cx="60" cy="60" r="44" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="3 6" />
              <path d="M60 4v24M60 92v24M4 60h24M92 60h24" stroke="currentColor" strokeOpacity="0.6" />
              <circle cx="60" cy="60" r="3" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
