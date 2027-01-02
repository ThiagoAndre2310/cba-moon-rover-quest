import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { withBaseUrl } from "@/lib/base-url";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const choices = [
  {
    type: "cientifico-por-un-dia",
    title: "Científico por un Día",
    detail: "Inscripción de estudiantes y autorización del responsable.",
    image: withBaseUrl("/assets/activities/cientifico-por-un-dia.jpg"),
    alt: "Una persona realiza una demostración de laboratorio con una esfera luminosa.",
    width: 1800,
    height: 1200,
    action: "Consultar e inscribirse",
  },
  {
    type: "charlas-colegio",
    title: "Charlas en el colegio",
    detail: "Envía una solicitud institucional para coordinar una charla.",
    image: withBaseUrl("/assets/activities/charlas-colegio.jpg"),
    alt: "Una expositora presenta un tema ante estudiantes reunidos en un aula.",
    width: 1800,
    height: 1120,
    action: "Solicitar una charla",
  },
  {
    type: "charlas-cine",
    title: "Charlas en el cine",
    detail: "Inscripción individual o grupal a una sesión publicada.",
    image: withBaseUrl("/assets/activities/charlas-cine.jpg"),
    alt: "Público sigue una presentación en un auditorio.",
    width: 1800,
    height: 1350,
    action: "Consultar sesiones",
  },
  {
    type: "feria-stem",
    title: "Feria STEM",
    detail: "Regístrate como visitante o presenta una propuesta expositora.",
    image: withBaseUrl("/assets/activities/feria-stem.jpg"),
    alt: "Estudiantes trabajan alrededor de computadoras en una actividad educativa.",
    width: 1800,
    height: 1013,
    action: "Ver opciones de participación",
  },
] as const;

export function RegistrationChoices() {
  return (
    <section
      className="bg-background py-20 text-foreground sm:py-28"
      aria-labelledby="registration-choices-title"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <SectionLabel index="00" className="text-azure">
            Participación
          </SectionLabel>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="registration-choices-title"
            className="mt-6 max-w-4xl text-[clamp(2rem,4.5vw,4.4rem)] font-light leading-[1.02] tracking-[-0.04em] text-navy"
          >
            Elige cómo <span className="font-semibold">participar.</span>
          </h2>
        </Reveal>
        <Reveal delay={160}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Cada opción abre el formulario correspondiente. Las inscripciones a eventos aparecen
            solo cuando su convocatoria está abierta y confirmada.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {choices.map((choice, index) => (
            <li key={choice.type}>
              <Reveal delay={index * 60} className="h-full">
                <article className="soft-card group flex h-full flex-col overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] border border-navy/12 bg-white">
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <img
                      src={choice.image}
                      alt={choice.alt}
                      width={choice.width}
                      height={choice.height}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                    />
                    <span className="eyebrow absolute bottom-3 left-3 rounded-full bg-ink/75 px-3 py-2 text-[0.58rem] text-primary-foreground">
                      Imagen de referencia
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-xl font-semibold leading-tight text-navy">
                      {choice.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {choice.detail}
                    </p>
                    <Link
                      to="/inscripciones/$tipo"
                      params={{ tipo: choice.type }}
                      className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-navy transition-colors hover:text-azure focus-visible:outline-2 focus-visible:outline-azure focus-visible:outline-offset-4"
                    >
                      {choice.action}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
