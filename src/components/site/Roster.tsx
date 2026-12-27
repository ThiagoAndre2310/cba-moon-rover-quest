import { TEAM_AREAS, TEAM_MEMBERS } from "./data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

export function Roster() {
  const hasMembers = TEAM_MEMBERS.length > 0;

  return (
    <section id="integrantes" className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="01" className="text-azure">
                Integrantes
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.06] font-light tracking-[-0.03em] text-navy">
                El equipo, <span className="font-semibold">área por área.</span>
              </h2>
            </Reveal>
          </div>
          {!hasMembers && (
            <Reveal delay={160} className="lg:col-span-4 lg:col-start-9">
              <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
                Aquí aparecerá cada integrante con su área y su rol, en cuanto el equipo confirme la
                lista de la temporada.
              </p>
            </Reveal>
          )}
        </div>

        <ul className="mt-16 border-b border-navy/15 lg:mt-24">
          {TEAM_AREAS.map((area, index) => {
            const members = TEAM_MEMBERS.filter((member) => member.area === area.id);
            return (
              <li key={area.id}>
                <Reveal delay={index * 70}>
                  <div className="grid gap-6 border-t border-navy/15 py-9 lg:grid-cols-12 lg:gap-8 lg:py-12">
                    <div className="lg:col-span-4">
                      <p className="font-mono text-xs text-azure">Área 0{index + 1}</p>
                      <h3 className="mt-2 text-2xl font-medium tracking-tight text-navy lg:text-[1.75rem]">
                        {area.name}
                      </h3>
                    </div>

                    <div className="lg:col-span-7 lg:col-start-6">
                      {members.length > 0 ? (
                        <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                          {members.map((member) => (
                            <li key={member.name} className="flex items-center gap-4">
                              {member.photo ? (
                                <img
                                  src={member.photo}
                                  alt=""
                                  loading="lazy"
                                  width={112}
                                  height={112}
                                  className="size-14 shrink-0 rounded-full object-cover"
                                />
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="grid size-14 shrink-0 place-items-center rounded-full bg-sky font-mono text-sm text-navy"
                                >
                                  {initials(member.name)}
                                </span>
                              )}
                              <span className="min-w-0">
                                <span className="block font-medium text-navy">{member.name}</span>
                                <span className="block text-sm text-muted-foreground">
                                  {member.role}
                                </span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                          <div aria-hidden="true" className="flex -space-x-3">
                            {[0, 1, 2].map((slot) => (
                              <span
                                key={slot}
                                className="size-14 rounded-full border border-dashed border-azure/60 bg-background"
                              />
                            ))}
                          </div>
                          <p className="eyebrow text-muted-foreground">Integrantes por anunciar</p>
                        </div>
                      )}
                    </div>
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
