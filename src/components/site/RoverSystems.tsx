import { useState } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

type SystemId = "chasis" | "ruedas" | "transmision" | "direccion" | "ergonomia";

const SYSTEMS: { id: SystemId; name: string; summary: string; criteria: string[] }[] = [
  {
    id: "chasis",
    name: "Chasis",
    summary:
      "Estructura tubular que se pliega para entrar en el volumen de almacenamiento que exige la competencia y se despliega lista para rodar.",
    criteria: ["Rigidez torsional", "Plegado rápido", "Bajo peso"],
  },
  {
    id: "ruedas",
    name: "Ruedas",
    summary:
      "Diseñadas y fabricadas por el equipo: sin cámaras de aire ni neumáticos comerciales. La tracción sale de la geometría y del material.",
    criteria: ["Tracción en roca suelta", "Absorción de impacto", "Fabricación propia"],
  },
  {
    id: "transmision",
    name: "Transmisión",
    summary:
      "Toda la potencia viene de quienes pilotan. La transmisión reparte ese esfuerzo para subir pendientes sin perder cadencia.",
    criteria: ["Relaciones para pendiente", "Eficiencia mecánica", "Mantenimiento en pista"],
  },
  {
    id: "direccion",
    name: "Dirección",
    summary:
      "Geometría pensada para giros cerrados, inclinaciones laterales y cambios bruscos de superficie sin comprometer la estabilidad.",
    criteria: ["Radio de giro", "Estabilidad lateral", "Respuesta precisa"],
  },
  {
    id: "ergonomia",
    name: "Ergonomía",
    summary:
      "Posición de pedaleo, sujeción y centro de gravedad se estudian con los pilotos reales: el rover se diseña alrededor de las personas.",
    criteria: ["Seguridad de pilotos", "Centro de gravedad", "Postura de potencia"],
  },
];

export function RoverSystems() {
  const [active, setActive] = useState<SystemId>("chasis");
  const current = SYSTEMS.find((system) => system.id === active) ?? SYSTEMS[0];
  const currentIndex = SYSTEMS.findIndex((system) => system.id === active);

  const part = (id: SystemId) => ({
    onMouseEnter: () => setActive(id),
    onClick: () => setActive(id),
    className: cn(
      "cursor-pointer transition-[stroke,opacity] duration-500",
      active === id ? "stroke-glow opacity-100" : "stroke-primary-foreground opacity-30 hover:opacity-60",
    ),
    style: active === id ? { filter: "drop-shadow(0 0 6px var(--azure))" } : undefined,
  });

  return (
    <section
      id="rover"
      className="relative isolate overflow-hidden bg-gradient-deep py-24 text-primary-foreground sm:py-32 lg:py-40"
    >
      <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-ink/60 to-transparent"
      />

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <SectionLabel index="02" className="text-glow">
                El rover
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 max-w-3xl text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.04] font-light tracking-[-0.03em]">
                Cada subsistema es una{" "}
                <span className="font-semibold">decisión de ingeniería.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4">
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-primary-foreground/70 lg:ml-auto">
              Recorre el plano: selecciona un subsistema para ver qué resuelve y con qué criterios
              lo diseñamos.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <Reveal className="min-w-0 lg:col-span-3">
            <div
              role="tablist"
              aria-label="Subsistemas del rover"
              aria-orientation="vertical"
              className="-mx-5 flex gap-1 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {SYSTEMS.map((system, index) => {
                const selected = system.id === active;
                return (
                  <button
                    key={system.id}
                    type="button"
                    role="tab"
                    id={`tab-${system.id}`}
                    aria-selected={selected}
                    aria-controls="panel-subsistema"
                    onClick={() => setActive(system.id)}
                    className={cn(
                      "group relative flex shrink-0 items-baseline gap-4 rounded-full px-5 py-3 text-left transition-colors duration-300 lg:rounded-none lg:border-t lg:border-primary-foreground/12 lg:px-0 lg:py-5 lg:last:border-b",
                      selected
                        ? "bg-primary-foreground/10 text-primary-foreground lg:bg-transparent"
                        : "text-primary-foreground/50 hover:text-primary-foreground",
                    )}
                  >
                    <span className="font-mono text-[0.6875rem] text-glow">0{index + 1}</span>
                    <span
                      className={cn(
                        "text-lg tracking-tight transition-transform duration-500 ease-out-expo lg:text-2xl",
                        selected ? "font-medium lg:translate-x-2" : "font-light",
                      )}
                    >
                      {system.name}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-0 left-0 hidden h-px bg-glow transition-[width] duration-700 ease-out-expo lg:block",
                        selected ? "w-full" : "w-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal variant="fade" delay={120} className="min-w-0 lg:col-span-9">
            <div className="relative">
              {/* Drawing frame */}
              <div className="relative border border-primary-foreground/12 bg-ink/40 px-3 pt-10 pb-4 sm:px-8 sm:pt-12">
                {(["top-0 left-0 border-t border-l", "top-0 right-0 border-t border-r", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"] as const).map(
                  (corner) => (
                    <span
                      key={corner}
                      aria-hidden="true"
                      className={cn("absolute size-4 border-glow", corner)}
                    />
                  ),
                )}
                <p className="eyebrow absolute top-4 left-4 text-primary-foreground/50 sm:left-8">
                  Vista lateral<span className="hidden sm:inline"> · Esquema conceptual</span>
                </p>
                <p className="eyebrow absolute top-4 right-4 text-glow sm:right-8">
                  0{currentIndex + 1} / 0{SYSTEMS.length}
                </p>

                <svg
                  viewBox="0 62 640 278"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  role="img"
                  aria-label="Esquema lateral del rover con sus subsistemas"
                  className="w-full"
                >
                  {/* Ground and dimension lines */}
                  <g className="stroke-primary-foreground" opacity="0.28" strokeWidth="1">
                    <path d="M40 286h560" strokeDasharray="2 6" />
                    <path d="M150 304v18M490 304v18M150 313h340" />
                    <path d="M150 313l8-4v8zM490 313l-8-4v8z" className="fill-primary-foreground" />
                    <path d="M560 172v114M552 172h16M552 286h16" />
                  </g>
                  <text x="320" y="332" textAnchor="middle" className="fill-primary-foreground/50 font-mono text-[9px] tracking-[0.2em]">
                    DISTANCIA ENTRE EJES
                  </text>
                  <text x="574" y="232" className="fill-primary-foreground/50 font-mono text-[9px] tracking-[0.2em]">
                    Ø
                  </text>

                  {/* Chasis */}
                  <g {...part("chasis")}>
                    <path d="M150 228l72-34h206l62 34" strokeWidth="3" />
                    <path d="M222 194l-34-58M222 194l60 34h146M282 228l-60-34M428 194l-36 34" />
                    <path d="M150 228h132" />
                    <circle cx="282" cy="228" r="4" className="fill-ink" />
                    <circle cx="428" cy="194" r="4" className="fill-ink" />
                  </g>

                  {/* Ruedas */}
                  <g {...part("ruedas")}>
                    {[150, 490].map((cx) => (
                      <g key={cx}>
                        <circle cx={cx} cy="228" r="58" strokeWidth="3" />
                        <circle cx={cx} cy="228" r="48" strokeDasharray="4 5" />
                        <circle cx={cx} cy="228" r="12" />
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                          <path
                            key={angle}
                            d={`M${cx} 216V180`}
                            transform={`rotate(${angle} ${cx} 228)`}
                            strokeWidth="1.2"
                          />
                        ))}
                      </g>
                    ))}
                  </g>

                  {/* Transmisión */}
                  <g {...part("transmision")}>
                    <circle cx="188" cy="136" r="16" />
                    <path d="M188 136l-14-18M188 136l14 18M168 114h12M196 158h12" />
                    <circle cx="362" cy="150" r="16" />
                    <path d="M362 150l-14-18M362 150l14 18M342 128h12M370 172h12" />
                    <path d="M196 150L484 218M180 122L352 136M372 162L486 236" strokeDasharray="5 5" strokeWidth="1.4" />
                  </g>

                  {/* Dirección */}
                  <g {...part("direccion")}>
                    <path d="M252 211l10-64M246 147h34M150 228l22-30 70 8" />
                    <circle cx="262" cy="147" r="3" className="fill-ink" />
                  </g>

                  {/* Ergonomía */}
                  <g {...part("ergonomia")}>
                    <path d="M330 190l-22-78M304 190h46" strokeWidth="3" />
                    <path d="M476 186l-22-78M450 186h46" strokeWidth="3" />
                    <circle cx="322" cy="92" r="13" />
                    <circle cx="468" cy="88" r="13" />
                    <path d="M316 108l14 62 32-18M462 104l14 62" strokeDasharray="3 5" strokeWidth="1.4" />
                  </g>
                </svg>
              </div>

              {/* Detail panel overlaps the drawing on large screens */}
              <div
                id="panel-subsistema"
                role="tabpanel"
                aria-labelledby={`tab-${current?.id ?? "chasis"}`}
                className="relative mt-6 bg-primary-foreground p-7 text-navy shadow-float sm:p-9 lg:-mt-14 lg:ml-auto lg:mr-10 lg:w-[30rem]"
              >
                <div key={current?.id} className="fade-in">
                  <p className="eyebrow text-azure">Subsistema 0{currentIndex + 1}</p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight">{current?.name}</h3>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {current?.summary}
                  </p>
                  <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-navy/15 pt-5">
                    {current?.criteria.map((criterion) => (
                      <li key={criterion} className="flex items-center gap-2 text-sm font-medium">
                        <span aria-hidden="true" className="size-1.5 rotate-45 bg-azure" />
                        {criterion}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
