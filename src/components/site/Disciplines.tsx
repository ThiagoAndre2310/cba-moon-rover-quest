import { Atom, Cog, DraftingCompass, RadioTower, type LucideIcon } from "lucide-react";

import { TEAM_AREAS, type TeamAreaId } from "./data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const ICONS: Record<TeamAreaId, LucideIcon> = {
  mecanica: Cog,
  diseno: DraftingCompass,
  fisica: Atom,
  divulgacion: RadioTower,
};

export function Disciplines() {
  return (
    <section
      id="disciplinas"
      className="relative isolate overflow-hidden bg-navy py-24 text-primary-foreground sm:py-32 lg:py-40"
    >
      <p
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -top-6 -right-6 -z-10 text-[clamp(7rem,24vw,24rem)] leading-none font-bold tracking-[-0.05em] select-none"
      >
        EQUIPO
      </p>

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel index="02" className="text-glow">
              Áreas de trabajo
            </SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-8 text-[clamp(2rem,4.6vw,4.25rem)] leading-[1.04] font-semibold tracking-[-0.03em]">
              Un rover.{" "}
              <span className="font-light text-primary-foreground/75">Muchas disciplinas.</span>
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
              Aquí caben quienes sueldan, quienes calculan, quienes programan y quienes saben contar
              una buena historia. Lo único que pedimos es curiosidad.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {TEAM_AREAS.map((area, index) => {
            const Icon = ICONS[area.id];
            return (
            <li key={area.id}>
              <Reveal delay={index * 90} className="h-full">
                <div className="group relative h-full border-t border-primary-foreground/15 py-8 pr-6 sm:pl-6 lg:border-t-0 lg:border-l lg:py-2 lg:pl-8">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 hidden h-0 w-px bg-glow transition-[height] duration-700 ease-out-expo group-hover:h-full lg:block"
                  />
                  <Icon
                    strokeWidth={1.25}
                    className="size-10 text-glow transition-transform duration-700 ease-out-expo group-hover:rotate-12 group-hover:scale-110"
                  />
                  <p className="mt-8 font-mono text-[0.6875rem] text-primary-foreground/45 lg:mt-16">
                    Área 0{index + 1}
                  </p>
                  <h3 className="mt-2 text-xl font-medium tracking-tight">{area.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">
                    {area.body}
                  </p>
                </div>
              </Reveal>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
