import { Sparkles } from "lucide-react";

import { TEAM_MEMBERS } from "./data";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const initials = (name: string) => name.split(/\s+/).filter(Boolean).map((part) => part[0]).slice(0, 2).join("").toUpperCase();
const CULTURE = [
  { title: "Colaboración", copy: "Intereses distintos pueden converger en un desafío común." },
  { title: "Curiosidad científica", copy: "Haz preguntas, investiga y mantente abierto a lo que muestran las evidencias." },
  { title: "Aprendizaje continuo", copy: "Aprovecha cada prototipo y cada prueba para mejorar." },
  { title: "Responsabilidad", copy: "Contribuye con responsabilidad al trabajo, a las personas y a la comunidad." },
];

export function Roster() {
  return (
    <>
      <section id="integrantes" className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
        <div aria-hidden="true" className="absolute top-0 right-0 hidden h-[70%] w-[30%] bg-gradient-sky lg:block" />
        <div className="relative mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal><SectionLabel index="01" className="text-azure">Las personas detrás del proyecto</SectionLabel></Reveal>
              <Reveal delay={80}>
                <h2 className="mt-8 max-w-5xl text-[clamp(2.2rem,5vw,4.8rem)] leading-[1.02] font-light tracking-[-0.04em] text-navy">
                  Distintos caminos. <span className="font-semibold">Un equipo que aprende unido.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={160} className="lg:col-span-4">
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground">Conoce a estudiantes que aportan al proyecto CBA HERC sus intereses en ciencia, ingeniería, comunicación, deporte y creatividad.</p>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:mt-20">
            {TEAM_MEMBERS.map((member, index) => (
              <li key={member.name}>
                <Reveal delay={(index % 6) * 50} className="h-full">
                  <article className="group relative flex h-full min-h-64 flex-col overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] border border-navy/12 bg-white p-5 shadow-[0_12px_40px_-36px_var(--navy)] transition-[transform,border-color,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:border-azure/45 hover:shadow-float sm:p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span className="eyebrow text-azure">Integrante del equipo · {String(index + 1).padStart(2, "0")}</span>
                      {member.photo ? <img src={member.photo} alt={`${member.name} portrait`} width={64} height={64} loading="lazy" className="size-14 shrink-0 rounded-full object-cover ring-2 ring-sky" /> : <span aria-label={`${member.name} initials`} className="grid size-12 shrink-0 place-items-center rounded-full bg-sky font-mono text-sm font-medium text-navy ring-1 ring-inset ring-azure/20">{initials(member.name)}</span>}
                    </div>
                    <h3 className="mt-6 text-xl leading-tight font-semibold tracking-tight text-navy sm:text-2xl">{member.name}</h3>
                    <p className="mt-2 text-xs font-medium tracking-wide text-azure">{member.role ?? "Integrante del equipo CBA HERC"}</p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{member.bio ?? "Biografía pendiente de edición por el integrante."}</p>
                    {member.interests?.length ? <ul aria-label={`Intereses de ${member.name}`} className="mt-auto flex flex-wrap gap-2 pt-5">{member.interests.map((interest) => <li key={interest} className="rounded-full bg-mist px-3 py-1.5 text-[0.65rem] leading-none text-navy/75">{interest}</li>)}</ul> : null}
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">Las biografías se editaron para resumir la información proporcionada por el equipo. Se omiten edades, fechas de nacimiento y colegios. Como los recursos recibidos no incluyen retratos individuales, las tarjetas muestran iniciales.</p>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-navy py-20 text-primary-foreground sm:py-28 lg:py-36">
        <div aria-hidden="true" className="blueprint-grid absolute inset-0 -z-10 opacity-70" />
        <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:px-12">
          <div className="lg:col-span-5">
            <Reveal><SectionLabel index="02" className="text-glow">Cómo trabajamos</SectionLabel></Reveal>
            <Reveal delay={80}><h2 className="mt-7 text-[clamp(2.3rem,4.7vw,4.5rem)] leading-[1.02] font-light tracking-[-0.04em]">Una cultura de equipo que se construye con <span className="font-semibold">el trabajo.</span></h2></Reveal>
            <Reveal delay={160}><p className="mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/70">El proyecto reúne a personas que quieren aprender, construir, poner a prueba ideas y ayudarse a crecer.</p></Reveal>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {CULTURE.map((value, index) => <Reveal key={value.title} delay={index * 80}><article className="h-full border-t border-primary-foreground/20 py-5"><div className="flex items-center gap-3"><Sparkles aria-hidden="true" className="size-4 text-glow" /><h3 className="text-lg font-semibold">{value.title}</h3></div><p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">{value.copy}</p></article></Reveal>)}
          </div>
        </div>
      </section>

    </>
  );
}
