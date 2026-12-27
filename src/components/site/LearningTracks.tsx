import { Atom, Cog, DraftingCompass, Orbit } from "lucide-react";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const TRACKS = [
  {
    icon: Cog,
    name: "Mecánica",
    body: "Cómo viaja la fuerza de una persona hasta una rueda.",
    questions: [
      "¿Qué cambia cuando cambia el tamaño de un engranaje?",
      "¿Por qué una estructura triangulada resiste más?",
      "¿Cómo se pliega un chasis sin perder rigidez?",
    ],
  },
  {
    icon: DraftingCompass,
    name: "Diseño",
    body: "Del boceto en papel al modelo que se puede fabricar.",
    questions: [
      "¿Cómo se convierte una idea en un plano?",
      "¿Qué dice una simulación antes de cortar material?",
      "¿Por qué conviene prototipar antes de fabricar?",
    ],
  },
  {
    icon: Atom,
    name: "Física",
    body: "Fricción, energía y equilibrio puestos a prueba.",
    questions: [
      "¿Por qué una rueda sin aire no se pincha?",
      "¿Dónde conviene ubicar el centro de gravedad?",
      "¿Cuánta energía cuesta subir una pendiente?",
    ],
  },
  {
    icon: Orbit,
    name: "Exploración",
    body: "Lo que exige un terreno que no es el de la Tierra.",
    questions: [
      "¿Cómo es el suelo de la Luna y de Marte?",
      "¿Qué obstáculos enfrenta un vehículo de exploración?",
      "¿Cómo se planifica una misión paso a paso?",
    ],
  },
];

export function LearningTracks() {
  return (
    <section
      id="rutas"
      className="relative isolate overflow-hidden bg-navy py-24 text-primary-foreground sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10 opacity-70" />

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="02" className="text-glow">
                Rutas de aprendizaje
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.04] font-light tracking-[-0.03em]">
                Cuatro preguntas grandes,{" "}
                <span className="font-semibold">un mismo rover.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.9375rem] leading-relaxed text-primary-foreground/70">
              Cada ruta parte de una pieza real del vehículo y la convierte en preguntas que se
              responden experimentando.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-16 lg:mt-24">
          {/* Crosshair where the four quadrants meet */}
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 hidden size-3 -translate-1/2 rotate-45 bg-glow lg:block"
          />
          <ul className="grid lg:grid-cols-2">
            {TRACKS.map((track, index) => (
              <li
                key={track.name}
                className={
                  "group border-t border-primary-foreground/15 py-10 lg:px-12 lg:py-14 " +
                  (index % 2 === 0 ? "lg:border-r lg:pl-0 " : "lg:pr-0 ") +
                  (index < 2 ? "lg:border-t-0 lg:pt-0" : "lg:pb-0")
                }
              >
                <Reveal delay={(index % 2) * 120}>
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-[0.6875rem] text-primary-foreground/45">
                        Ruta 0{index + 1}
                      </p>
                      <h3 className="mt-2 text-3xl font-medium tracking-tight lg:text-4xl">
                        {track.name}
                      </h3>
                    </div>
                    <track.icon
                      strokeWidth={1.25}
                      className="size-11 shrink-0 text-glow transition-transform duration-700 ease-out-expo group-hover:rotate-12 group-hover:scale-110"
                    />
                  </div>
                  <p className="mt-4 max-w-md leading-relaxed text-primary-foreground/70">
                    {track.body}
                  </p>
                  <ul className="mt-8 space-y-3">
                    {track.questions.map((question) => (
                      <li
                        key={question}
                        className="flex items-baseline gap-4 text-[0.9375rem] text-primary-foreground/85"
                      >
                        <span aria-hidden="true" className="size-1.5 shrink-0 rotate-45 bg-azure" />
                        {question}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
