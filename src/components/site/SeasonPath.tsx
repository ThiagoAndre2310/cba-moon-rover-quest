import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const STAGES = [
  { name: "Convocatoria", body: "El equipo se abre a nuevas personas y se organizan las áreas de trabajo." },
  { name: "Diseño", body: "Requisitos, bocetos, modelos y revisiones hasta tener un rover que convenza en papel." },
  { name: "Fabricación", body: "Las jornadas de taller convierten los planos en piezas y las piezas en un vehículo." },
  { name: "Pruebas de terreno", body: "El rover sale a rodar sobre obstáculos reales y cada falla vuelve al diseño." },
  { name: "Competencia", body: "La meta de la temporada: llevar el rover al Human Exploration Rover Challenge." },
];

export function SeasonPath() {
  return (
    <section
      id="temporada"
      className="relative isolate overflow-hidden bg-gradient-deep py-24 text-primary-foreground sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10" />

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="lg:text-center">
          <Reveal>
            <SectionLabel index="02" className="text-glow lg:justify-center">
              Ruta de la temporada
            </SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-8 text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.04] font-light tracking-[-0.03em] lg:mx-auto lg:max-w-4xl">
              Cinco etapas entre la primera reunión{" "}
              <span className="font-semibold">y la línea de salida.</span>
            </h2>
          </Reveal>
        </div>

        <ol className="relative mt-16 lg:mt-24">
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[0.4375rem] w-px bg-glow/30 lg:left-1/2"
          />
          {STAGES.map((stage, index) => (
            <li key={stage.name} className="relative pb-12 pl-10 last:pb-0 lg:grid lg:grid-cols-2 lg:pb-16 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-0 size-[0.9375rem] rotate-45 bg-ink ring-1 ring-glow lg:left-1/2 lg:-translate-x-1/2"
              />
              <Reveal
                variant={index % 2 === 0 ? "left" : "right"}
                className={
                  index % 2 === 0
                    ? "lg:col-start-1 lg:pr-20 lg:text-right"
                    : "lg:col-start-2 lg:pl-20"
                }
              >
                <p className="font-mono text-[0.6875rem] text-glow">
                  Etapa 0{index + 1} · Fecha por confirmar
                </p>
                <h3 className="mt-2 text-3xl font-medium tracking-tight">{stage.name}</h3>
                <p
                  className={
                    "mt-3 max-w-md leading-relaxed text-primary-foreground/70 " +
                    (index % 2 === 0 ? "lg:ml-auto" : "")
                  }
                >
                  {stage.body}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
