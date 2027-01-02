import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, LockKeyhole, Mail } from "lucide-react";

import lunarImage from "@/assets/lunar-horizon.jpg";
import { useParallax } from "@/hooks/use-parallax";

import { ActionLink } from "./ActionLink";
import { CONTACT_EMAIL, mailto } from "./content";
import { Reveal } from "./Reveal";

type CallToActionProps = {
  eyebrow?: string;
  title?: ReactNode;
  body?: string;
  /** Up to two actions; each opens an email with its subject. */
  actions?: { label: string; subject: string }[];
};

const DEFAULT_ACTIONS = [
  { label: "Sumarme al equipo", subject: "Quiero sumarme al equipo" },
  { label: "Apoyar el proyecto", subject: "Quiero apoyar el proyecto" },
];

export function CallToAction({
  eyebrow = "Próximo terreno",
  title = (
    <>
      Las huellas que siguen <span className="font-semibold">las dejamos juntos.</span>
    </>
  ),
  body = "Buscamos estudiantes con ganas de construir, docentes que quieran un taller en su aula y aliados que crean en la educación científica.",
  actions = DEFAULT_ACTIONS,
}: CallToActionProps) {
  const imageRef = useParallax<HTMLImageElement>(-0.12);

  return (
    <section
      id="contacto"
      className="relative isolate overflow-hidden bg-ink py-24 text-primary-foreground sm:py-32 lg:py-40"
    >
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          ref={imageRef}
          src={lunarImage}
          alt=""
          loading="lazy"
          width={1792}
          height={1008}
          className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover will-change-transform"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy/95 via-ink/75 to-ink" />
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-35"
      />

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-glow">{eyebrow}</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-7 max-w-5xl text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.98] font-light tracking-[-0.035em]">
            {title}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 border-t border-primary-foreground/15 pt-8 lg:grid-cols-12 lg:items-end lg:pt-10">
          <Reveal delay={160} className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-primary-foreground/80">{body}</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="group mt-7 inline-flex max-w-full items-center gap-3 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-3 transition-[border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-glow/50 hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-glow focus-visible:outline-offset-4"
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-glow/15 text-glow">
                <Mail aria-hidden="true" className="size-4" />
              </span>
              <span className="min-w-0 text-left">
                <span className="block text-xs text-primary-foreground/60">
                  Escríbenos directamente
                </span>
                <span className="mt-0.5 block [overflow-wrap:anywhere] text-sm text-primary-foreground">
                  {CONTACT_EMAIL}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="ml-auto size-4 shrink-0 text-primary-foreground/55 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </Reveal>

          <Reveal delay={240} className="lg:col-span-7">
            <div className="flex flex-wrap gap-4 lg:justify-end">
              {actions.map((action, index) => (
                <ActionLink
                  key={action.label}
                  href={mailto(action.subject)}
                  tone={index === 0 ? "light" : "outline"}
                >
                  {action.label}
                </ActionLink>
              ))}
            </div>
            <div className="mt-5 flex lg:justify-end">
              <Link
                to="/admin/login"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm text-primary-foreground/70 transition-[color,background-color] duration-300 hover:bg-primary-foreground/8 hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-glow focus-visible:outline-offset-2"
              >
                <LockKeyhole aria-hidden="true" className="size-3.5 text-glow/80" />
                Acceso del equipo
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
