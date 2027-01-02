import cadImage from "@/assets/cad-design.jpg";
import terrainImage from "@/assets/hero-rover.jpg";
import outreachImage from "@/assets/outreach-stem.jpg";
import workshopImage from "@/assets/workshop-build.jpg";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const KINDS = [
  {
    name: "Pruebas de terreno",
    body: "Salidas para rodar el rover sobre pendientes, roca suelta y obstáculos.",
    image: terrainImage,
    alt: "Un rover de propulsión humana avanza sobre un terreno rocoso",
    width: 1792,
    height: 1008,
    layout: "lg:col-span-7",
    ratio: "aspect-3/2",
    shape: "rounded-tl-[4.5rem]",
  },
  {
    name: "Jornadas de fabricación",
    body: "Días de taller para cortar, soldar, ensamblar y ajustar.",
    image: workshopImage,
    alt: "Estudiantes ajustan el chasis de aluminio del rover en el taller",
    width: 1152,
    height: 1440,
    layout: "lg:col-span-4 lg:col-start-9 lg:mt-28",
    ratio: "aspect-4/5",
    shape: "rounded-br-[4.5rem]",
  },
  {
    name: "Revisiones de diseño",
    body: "Sesiones para presentar modelos, discutirlos y decidir qué se fabrica.",
    image: cadImage,
    alt: "Un estudiante revisa el modelo CAD del rover en pantalla",
    width: 1536,
    height: 1024,
    layout: "lg:col-span-4 lg:col-start-2 lg:-mt-24",
    ratio: "aspect-4/3",
    shape: "rounded-bl-[4.5rem]",
  },
  {
    name: "Encuentros de divulgación",
    body: "Talleres y charlas con escuelas, ferias y comunidades.",
    image: outreachImage,
    alt: "Una integrante del equipo muestra una rueda de rover a escolares",
    width: 1536,
    height: 1024,
    layout: "lg:col-span-6 lg:col-start-7 lg:mt-10",
    ratio: "aspect-3/2",
    shape: "rounded-tr-[4.5rem]",
  },
];

export function ActivityGallery() {
  return (
    <section
      id="galeria"
      className="relative overflow-hidden bg-gradient-sky py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionLabel index="03" className="text-deep">
                Galería
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-8 text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-navy">
                Cuatro formas <span className="font-light">de vivir el proyecto.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[0.9375rem] leading-relaxed text-muted-foreground">
              Imágenes ilustrativas. Las fotografías de cada actividad se publicarán aquí a medida
              que ocurran.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-14 sm:grid-cols-2 lg:mt-24 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          {KINDS.map((kind, index) => (
            <li key={kind.name} className={kind.layout}>
              <Reveal variant="clip">
                <figure className={cn("group relative overflow-hidden shadow-float", kind.shape)}>
                  <img
                    src={kind.image}
                    alt={kind.alt}
                    loading="lazy"
                    width={kind.width}
                    height={kind.height}
                    className={cn(
                      "w-full object-cover transition-transform duration-[1600ms] ease-out-expo group-hover:scale-[1.05]",
                      kind.ratio,
                    )}
                  />
                </figure>
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-6 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-azure">0{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-navy">{kind.name}</h3>
                    <p className="mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-muted-foreground">
                      {kind.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
