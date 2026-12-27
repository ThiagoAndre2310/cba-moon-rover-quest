import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import fieldImage from "@/assets/field-test.jpg";
import hubImage from "@/assets/stem-hub.jpg";
import teamImage from "@/assets/team-table.jpg";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const PATHS = [
  {
    to: "/educacion",
    name: "Hub Educativo STEM",
    body: "Talleres, rutas de aprendizaje y recursos para llevar la ingeniería del rover al aula.",
    image: hubImage,
    alt: "Manos de estudiantes arman un mecanismo de engranajes sobre una mesa de trabajo",
    shape: "rounded-tl-[4.5rem]",
    offset: "",
  },
  {
    to: "/equipo",
    name: "Nuestro equipo",
    body: "Las disciplinas que hacen rodar el proyecto y la forma de sumarte a ellas.",
    image: teamImage,
    alt: "Vista cenital de una mesa de taller con piezas del rover, planos y herramientas",
    shape: "rounded-br-[4.5rem]",
    offset: "lg:mt-20",
  },
  {
    to: "/actividades",
    name: "Actividades y eventos",
    body: "Pruebas de terreno, jornadas de taller y la ruta que sigue cada temporada.",
    image: fieldImage,
    alt: "Un rover de propulsión humana detenido en un circuito de pruebas al aire libre",
    shape: "rounded-tr-[4.5rem]",
    offset: "lg:mt-40",
  },
] as const;

/** Home teaser: three doors into the other pages of the site. */
export function Pathways() {
  return (
    <section className="relative overflow-hidden bg-background py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="04" className="text-azure">
                Sigue explorando
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.06] font-light tracking-[-0.03em] text-navy">
                La misión continúa <span className="font-semibold">fuera del plano.</span>
              </h2>
            </Reveal>
          </div>
        </div>

        <ul className="mt-14 grid gap-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-10">
          {PATHS.map((path, index) => (
            <li key={path.to} className={path.offset}>
              <Reveal delay={index * 120}>
                <Link to={path.to} className="group block">
                  <figure className={cn("relative overflow-hidden shadow-float", path.shape)}>
                    <img
                      src={path.image}
                      alt={path.alt}
                      loading="lazy"
                      width={1152}
                      height={1440}
                      className="aspect-4/5 w-full object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-linear-to-b from-navy/60 via-transparent via-35% to-navy/65 transition-opacity duration-700 group-hover:opacity-70" />
                    <span className="eyebrow absolute top-6 left-6 text-primary-foreground/90">
                      0{index + 2} / 04
                    </span>
                    <span className="absolute right-5 bottom-5 grid size-12 place-items-center overflow-hidden rounded-full bg-primary-foreground text-navy">
                      <ArrowUpRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-7 group-hover:-translate-y-7" />
                      <ArrowUpRight className="absolute size-4 -translate-x-7 translate-y-7 transition-transform duration-500 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0" />
                    </span>
                  </figure>
                  <h3 className="mt-7 text-2xl font-semibold tracking-tight text-navy">
                    <span className="link-sweep pb-1 group-hover:bg-[length:100%_1px]">{path.name}</span>
                  </h3>
                  <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {path.body}
                  </p>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
