import type { ReactNode } from "react";

import lunarImage from "@/assets/lunar-horizon.jpg";
import { useParallax } from "@/hooks/use-parallax";

import { ActionLink } from "./ActionLink";
import { CONTACT_EMAIL, CONTACT_EMAIL_IS_PROVISIONAL, mailto } from "./content";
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
      className="relative isolate overflow-hidden bg-ink py-28 text-primary-foreground sm:py-36 lg:py-52"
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
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy via-ink/55 to-ink" />

      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="eyebrow text-glow">{eyebrow}</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-8 max-w-5xl text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.98] font-light tracking-[-0.035em]">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal delay={160} className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-primary-foreground/75">{body}</p>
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
            {CONTACT_EMAIL_IS_PROVISIONAL && (
              <p className="mt-6 font-mono text-xs leading-relaxed text-primary-foreground/60 lg:text-right">
                Correo provisional, pendiente de confirmación:
                <span className="mt-1 block text-primary-foreground/85 [overflow-wrap:anywhere]">{CONTACT_EMAIL}</span>
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
