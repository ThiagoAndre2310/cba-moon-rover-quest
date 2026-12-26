import cadImage from "@/assets/cad-design.jpg";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const PHASES = [
  { name: "Investigación", body: "Estudiamos el reglamento, el terreno y lo aprendido en temporadas anteriores." },
  { name: "Diseño CAD", body: "Modelamos y simulamos cada pieza antes de cortar el primer tubo." },
  { name: "Fabricación", body: "Corte, soldadura, mecanizado e impresión 3D en nuestro taller." },
  { name: "Pruebas", body: "Rodamos sobre obstáculos reales, medimos y volvemos a iterar." },
  { name: "Competencia", body: "Dos pilotos, un recorrido y todo el equipo detrás de cada metro." },
];

// Node positions along the trajectory, in the 1000 x 120 drawing space.
const NODES = [
  { x: 100, y: 88 },
  { x: 300, y: 32 },
  { x: 500, y: 88 },
  { x: 700, y: 32 },
  { x: 900, y: 88 },
];

export function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden bg-gradient-sky py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 lg:pt-10">
            <Reveal>
              <SectionLabel index="03" className="text-deep">
                Proceso
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-navy">
                Del primer boceto{" "}
                <span className="font-light">a la línea de salida.</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-muted-foreground">
                Trabajamos como trabaja un equipo de ingeniería real: con requisitos, revisiones de
                diseño, prototipos y datos que deciden el siguiente paso.
              </p>
            </Reveal>
          </div>

          <div className="relative lg:col-span-7 lg:-mr-12 min-[90rem]:-mr-[calc((100vw_-_90rem)/2_+_3rem)]">
            <Reveal variant="clip">
              <figure className="group relative overflow-hidden rounded-tl-[4.5rem] lg:rounded-bl-none">
                <img
                  src={cadImage}
                  alt="Un estudiante revisa el modelo CAD del rover en pantalla, junto a bocetos y una pieza impresa en 3D"
                  loading="lazy"
                  width={1536}
                  height={1024}
                  className="aspect-3/2 w-full object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.04] lg:aspect-16/10"
                />
              </figure>
            </Reveal>
            <Reveal variant="left" delay={300} className="relative z-10 -mt-12 mr-8 sm:absolute sm:-bottom-10 sm:left-6 lg:-left-10 sm:mt-0 sm:mr-0 sm:w-80">
              <div className="bg-navy p-7 text-primary-foreground shadow-float">
                <p className="eyebrow text-glow">Método</p>
                <p className="mt-3 text-lg leading-snug font-light">
                  Diseñar, simular, fabricar, probar.{" "}
                  <span className="font-medium">Y otra vez.</span>
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Trajectory timeline */}
        <Reveal variant="fade" className="mt-24 lg:mt-36">
          <div className="relative">
            <div className="relative hidden h-[120px] lg:block" aria-hidden="true">
              <svg viewBox="0 0 1000 120" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
                <path
                  d="M0 60C50 60 50 88 100 88C200 88 200 32 300 32C400 32 400 88 500 88C600 88 600 32 700 32C800 32 800 88 900 88C950 88 950 60 1000 60"
                  pathLength={1}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth="1.5"
                  className="draw-path stroke-azure"
                />
                <path
                  d="M0 60H1000"
                  vectorEffect="non-scaling-stroke"
                  strokeDasharray="2 8"
                  className="stroke-navy/25"
                />
              </svg>
              {NODES.map((node, index) => (
                <span
                  key={node.x}
                  className="absolute grid size-9 -translate-1/2 place-items-center rounded-full bg-background font-mono text-[0.6875rem] font-medium text-navy shadow-[0_0_0_1px_var(--azure)]"
                  style={{ left: `${node.x / 10}%`, top: `${node.y}px` }}
                >
                  0{index + 1}
                </span>
              ))}
            </div>

            <ol className="relative grid gap-0 lg:mt-8 lg:grid-cols-5">
              <span
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[1.0625rem] w-px bg-azure/40 lg:hidden"
              />
              {PHASES.map((phase, index) => (
                <li key={phase.name} className="group relative flex gap-6 pb-10 last:pb-0 lg:block lg:px-4 lg:pb-0 lg:text-center">
                  <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-background font-mono text-[0.6875rem] font-medium text-navy shadow-[0_0_0_1px_var(--azure)] lg:hidden">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-navy transition-colors duration-300 group-hover:text-azure">
                      {phase.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground lg:mx-auto lg:max-w-[13rem]">
                      {phase.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
