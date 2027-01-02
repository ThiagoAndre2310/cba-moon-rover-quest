import { Link } from "@tanstack/react-router";

import { Wordmark } from "./BrandMark";
import { CONTACT_EMAIL, CONTACT_EMAIL_IS_PROVISIONAL, NAV_ITEMS } from "./content";
import { Reveal } from "./Reveal";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-primary-foreground">
      <div className="mx-auto max-w-[90rem] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
        <Reveal>
          <div className="grid gap-12 border-t border-primary-foreground/12 pt-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Wordmark />
              <p className="mt-6 max-w-sm text-sm leading-relaxed text-primary-foreground/60">
                Ingeniería, exploración espacial y educación STEM impulsadas por estudiantes.
              </p>
            </div>

            <nav aria-label="Pie de página" className="lg:col-span-3">
              <p className="eyebrow text-primary-foreground/45">Explorar</p>
              <ul className="mt-5 space-y-3">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="link-sweep pb-0.5 text-sm text-primary-foreground/80 hover:text-primary-foreground"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="lg:col-span-4">
              <p className="eyebrow flex flex-wrap items-center gap-3 text-primary-foreground/45">
                Contacto
                {CONTACT_EMAIL_IS_PROVISIONAL && (
                  <span className="rounded-full px-2.5 py-1 text-[0.5625rem] text-glow ring-1 ring-inset ring-glow/50">
                    Provisional
                  </span>
                )}
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="link-sweep mt-5 inline-block pb-1 text-xl font-light tracking-tight break-all sm:text-2xl"
              >
                {CONTACT_EMAIL}
              </a>
              <Link
                to="/admin/login"
                className="link-sweep mt-5 flex w-fit items-center gap-2 pb-1 text-sm text-primary-foreground/60 hover:text-primary-foreground"
              >
                Acceso del equipo <span aria-hidden="true">↗</span>
              </Link>
              {CONTACT_EMAIL_IS_PROVISIONAL && (
                <p className="mt-3 max-w-xs text-xs leading-relaxed text-primary-foreground/55">
                  Dirección provisional mientras el equipo confirma su correo oficial.
                </p>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16">
          <div className="flex flex-col gap-4 border-t border-primary-foreground/12 pt-6 text-xs leading-relaxed text-primary-foreground/50 lg:flex-row lg:justify-between lg:gap-12">
            <p className="max-w-3xl">
              CBA HERC es un proyecto estudiantil independiente. No está afiliado, patrocinado ni
              respaldado por NASA. «NASA» y «Human Exploration Rover Challenge» se mencionan
              únicamente para describir la competencia en la que el equipo busca participar.
            </p>
            <p className="shrink-0 font-mono">© 2026 CBA HERC</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
