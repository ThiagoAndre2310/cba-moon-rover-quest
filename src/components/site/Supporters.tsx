import { mailto } from "./content";
import { MENTORS, PARTNERS, type Supporter } from "./data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const GROUPS: {
  name: string;
  body: string;
  people: Supporter[];
  empty: string;
  action: string;
  subject: string;
}[] = [
  {
    name: "Mentores",
    body: "Docentes y profesionales que revisan diseños, comparten oficio y acompañan las decisiones difíciles.",
    people: MENTORS,
    empty: "Mentores por anunciar",
    action: "Quiero ser mentor",
    subject: "Quiero ser mentor del equipo",
  },
  {
    name: "Aliados",
    body: "Instituciones y empresas que aportan espacio, materiales o conocimiento para que el rover exista.",
    people: PARTNERS,
    empty: "Aliados por anunciar",
    action: "Quiero ser aliado",
    subject: "Quiero ser aliado del proyecto",
  },
];

export function Supporters() {
  return (
    <section id="aliados" className="relative overflow-hidden bg-gradient-sky py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <Reveal>
            <SectionLabel index="03" className="text-deep">
              Mentores y aliados
            </SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-navy">
              Nadie llega lejos <span className="font-light">en solitario.</span>
            </h2>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          {GROUPS.map((group, index) => (
            <Reveal
              key={group.name}
              delay={index * 140}
              className={index === 0 ? "lg:col-span-5" : "lg:col-span-5 lg:col-start-8 lg:mt-24"}
            >
              <div className="border-t border-navy/25 pt-7">
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="text-3xl font-medium tracking-tight text-navy">{group.name}</h3>
                  <span className="font-mono text-xs text-azure">{index === 0 ? "A" : "B"}</span>
                </div>
                <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{group.body}</p>

                {group.people.length > 0 ? (
                  <ul className="mt-8 space-y-4">
                    {group.people.map((person) => (
                      <li key={person.name} className="flex items-center gap-4">
                        {person.logo ? (
                          <img
                            src={person.logo}
                            alt=""
                            loading="lazy"
                            className="size-12 shrink-0 object-contain"
                          />
                        ) : null}
                        <div className="min-w-0">
                          {person.url ? (
                            <a
                              href={person.url}
                              target="_blank"
                              rel="noreferrer"
                              className="link-sweep pb-0.5 text-lg font-medium text-navy"
                            >
                              {person.name}
                            </a>
                          ) : (
                            <p className="text-lg font-medium text-navy">{person.name}</p>
                          )}
                          {person.detail ? (
                            <p className="mt-0.5 text-sm text-muted-foreground">{person.detail}</p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="eyebrow mt-8 w-fit rounded-full px-3 py-1.5 text-deep ring-1 ring-inset ring-deep/35">
                    {group.empty}
                  </p>
                )}

                <a
                  href={mailto(group.subject)}
                  className="link-sweep mt-8 inline-block pb-1 text-sm font-medium text-deep"
                >
                  {group.action} →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
