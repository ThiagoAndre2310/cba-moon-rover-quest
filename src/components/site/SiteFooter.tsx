import { Wordmark } from "./BrandMark";
import { CONTACT_EMAIL, NAV_ITEMS } from "./content";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-primary-foreground">
      <div className="mx-auto max-w-[90rem] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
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
                <li key={item.id}>
                  <a href={`#${item.id}`} className="link-sweep pb-0.5 text-sm text-primary-foreground/80 hover:text-primary-foreground">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="eyebrow text-primary-foreground/45">Contacto</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="link-sweep mt-5 inline-block pb-1 text-xl font-light tracking-tight break-all sm:text-2xl"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-primary-foreground/12 pt-6 text-xs leading-relaxed text-primary-foreground/50 lg:flex-row lg:justify-between lg:gap-12">
          <p className="max-w-3xl">
            CBA HERC es un proyecto estudiantil independiente. No está afiliado, patrocinado ni
            respaldado por NASA. «NASA» y «Human Exploration Rover Challenge» se mencionan
            únicamente para describir la competencia en la que el equipo busca participar.
          </p>
          <p className="shrink-0 font-mono">© 2026 CBA HERC</p>
        </div>
      </div>
    </footer>
  );
}
