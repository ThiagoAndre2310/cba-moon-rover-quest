import lunarImage from "@/assets/lunar-horizon.jpg";
import { useParallax } from "@/hooks/use-parallax";

import { ActionLink } from "./ActionLink";
import { CONTACT_EMAIL } from "./content";
import { Reveal } from "./Reveal";

export function CallToAction() {
  const imageRef = useParallax<HTMLImageElement>(-0.12);

  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden bg-ink py-28 text-primary-foreground sm:py-36 lg:py-52"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          ref={imageRef}
          src={lunarImage}
          alt=""
          loading="lazy"
          width={1792}
          height={1008}
          className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover will-change-transform"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy via-ink/55 to-ink" />

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-glow">Próximo terreno</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-8 max-w-5xl text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.98] font-light tracking-[-0.035em]">
            Las huellas que siguen{" "}
            <span className="font-semibold">las dejamos juntos.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={160} className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-primary-foreground/75">
              Buscamos estudiantes con ganas de construir, docentes que quieran un taller en su aula
              y aliados que crean en la educación científica.
            </p>
          </Reveal>
          <Reveal delay={240} className="flex flex-wrap gap-4 lg:col-span-7 lg:justify-end">
            <ActionLink href={`mailto:${CONTACT_EMAIL}?subject=Quiero%20sumarme%20al%20equipo`}>
              Sumarme al equipo
            </ActionLink>
            <ActionLink
              href={`mailto:${CONTACT_EMAIL}?subject=Quiero%20apoyar%20el%20proyecto`}
              tone="outline"
            >
              Apoyar el proyecto
            </ActionLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
