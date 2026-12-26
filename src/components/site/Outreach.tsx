import outreachImage from "@/assets/outreach-stem.jpg";
import { useParallax } from "@/hooks/use-parallax";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const PROGRAMS = [
  {
    name: "Talleres en escuelas",
    body: "Sesiones prácticas donde niñas y niños arman, miden y prueban mecanismos con sus propias manos.",
  },
  {
    name: "Charlas de divulgación",
    body: "Contamos cómo se explora otro mundo y qué física hay detrás de una rueda que no se pincha.",
  },
  {
    name: "Mentorías STEM",
    body: "Acompañamos a estudiantes más jóvenes en sus primeros proyectos de ciencia e ingeniería.",
  },
  {
    name: "Taller abierto",
    body: "Abrimos las puertas del laboratorio para mostrar el rover, el proceso y los errores que nos enseñaron.",
  },
];

export function Outreach() {
  const imageRef = useParallax<HTMLImageElement>(0.06);

  return (
    <section id="educacion" className="relative overflow-hidden bg-background pt-6 pb-24 sm:pb-32 lg:pt-10 lg:pb-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-12">
          <Reveal variant="clip" className="lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:-ml-12 min-[90rem]:-ml-[calc((100vw_-_90rem)/2_+_3rem)]">
            <figure className="relative overflow-hidden rounded-tr-[4.5rem] lg:rounded-br-[4.5rem]">
              <img
                ref={imageRef}
                src={outreachImage}
                alt="Una integrante del equipo muestra una rueda de rover a tres escolares durante un taller"
                loading="lazy"
                width={1536}
                height={1024}
                className="aspect-4/3 w-full scale-110 object-cover will-change-transform lg:aspect-16/11"
              />
              <figcaption className="eyebrow absolute top-5 left-5 bg-ink/70 px-3 py-2 text-primary-foreground backdrop-blur-sm sm:left-8 lg:top-auto lg:bottom-5 lg:left-12">
                Fig. 02 — Taller de divulgación
              </figcaption>
            </figure>
          </Reveal>

          <div className="relative z-10 -mt-16 ml-6 bg-background pt-10 pl-8 sm:ml-16 sm:pl-12 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-28 lg:ml-0 lg:self-start lg:py-14 lg:pl-14">
            <Reveal>
              <SectionLabel index="04" className="text-azure">
                Educación
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.06] font-light tracking-[-0.03em] text-navy">
                La ciencia se entiende{" "}
                <span className="font-semibold">cuando se toca.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
                La divulgación no es un extra del proyecto: es la mitad de la misión. Cada temporada
                llevamos el rover fuera del taller.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-20 border-b border-navy/15 lg:mt-28">
          {PROGRAMS.map((program, index) => (
            <li key={program.name}>
              <Reveal delay={index * 70}>
                <div className="group relative grid gap-2 border-t border-navy/15 py-7 transition-[padding] duration-500 ease-out-expo hover:px-4 sm:grid-cols-12 sm:items-baseline sm:gap-6 lg:py-9 lg:hover:px-8">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-sky transition-transform duration-500 ease-out-expo group-hover:scale-y-100"
                  />
                  <span className="font-mono text-xs text-azure sm:col-span-1">0{index + 1}</span>
                  <h3 className="text-2xl font-medium tracking-tight text-navy sm:col-span-5 lg:text-[2rem]">
                    {program.name}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-muted-foreground sm:col-span-6 lg:col-span-5 lg:col-start-8">
                    {program.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
