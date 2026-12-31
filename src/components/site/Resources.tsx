import { ArrowUpRight } from "lucide-react";

import { RESOURCES } from "./data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { EducationalVideos } from "./EducationalVideos";

const PLANNED = [
  {
    kind: "Guías de actividad",
    description: "Experimentos paso a paso con materiales fáciles de conseguir.",
  },
  {
    kind: "Fichas para docentes",
    description: "Objetivos, tiempos y conexiones con los contenidos del aula.",
  },
  {
    kind: "Videos del taller",
    description: "El proceso de diseño y fabricación contado por el propio equipo.",
  },
];

export function Resources() {
  return (
    <section id="recursos" className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 hidden h-full w-[28%] bg-gradient-sky lg:block"
      />
      <div className="relative mx-auto grid max-w-[90rem] gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-5">
          <Reveal>
            <SectionLabel index="03" className="text-azure">
              Recursos
            </SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-8 text-[clamp(2rem,3.8vw,3.5rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-navy">
              Material para <span className="font-light">seguir en casa o en clase.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              {RESOURCES.length > 0
                ? "Descarga o abre cada recurso y úsalo libremente con tu grupo."
                : "Estamos preparando la primera entrega. Estos son los formatos que publicaremos aquí."}
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {RESOURCES.length > 0 ? (
            <ul className="border-b border-navy/15">
              {RESOURCES.map((resource, index) => (
                <li key={resource.href}>
                  <Reveal delay={index * 70}>
                    <a
                      href={resource.href}
                      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-t border-navy/15 py-7"
                    >
                      <span className="min-w-0">
                        <span className="eyebrow text-azure">{resource.kind}</span>
                        <span className="mt-2 block text-2xl font-medium tracking-tight text-navy">
                          {resource.title}
                        </span>
                        <span className="mt-2 block text-[0.9375rem] leading-relaxed text-muted-foreground">
                          {resource.description}
                        </span>
                      </span>
                      <ArrowUpRight className="size-5 shrink-0 text-azure transition-transform duration-500 ease-out-expo group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                  </Reveal>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="border-b border-dashed border-navy/25">
              {PLANNED.map((item, index) => (
                <li key={item.kind}>
                  <Reveal delay={index * 70}>
                    <div className="grid gap-3 border-t border-dashed border-navy/25 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6">
                      <div className="min-w-0">
                        <h3 className="text-2xl font-medium tracking-tight text-navy">{item.kind}</h3>
                        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                      <span className="eyebrow w-fit rounded-full px-3 py-1.5 text-azure ring-1 ring-inset ring-azure/40">
                        En preparación
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <EducationalVideos />
      </div>
    </section>
  );
}
