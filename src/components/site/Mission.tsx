import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";

import { prefersReducedMotion, registerMotionPlugins } from "@/lib/motion";
import { withBaseUrl } from "@/lib/base-url";
import { SectionLabel } from "./SectionLabel";

const STORIES = [
  {
    number: "01",
    title: "Misión",
    image: withBaseUrl("/assets/nasa/mission/mars-rover-twins-jpl.webp"),
    alt: "Modelos de ingeniería de Curiosity y Perseverance en el taller de pruebas del JPL",
    credit: "NASA / JPL-Caltech · modelos de ingeniería de rovers",
    lead: "Convertir la curiosidad en ingeniería práctica.",
    body: "CBA HERC es un equipo estudiantil que prepara un vehículo rover de propulsión humana para el Human Exploration Rover Challenge. El proyecto pone en práctica la ciencia y la ingeniería mediante el diseño, la fabricación, las pruebas y la iteración.",
    note: "Un rover convierte una pregunta en algo tangible: ¿qué podemos construir, medir, aprender y mejorar?",
  },
  {
    number: "02",
    title: "Visión",
    image: withBaseUrl("/assets/nasa/education/aerospace-wind-tunnel.webp"),
    alt: "Ala de aeronave a escala preparada para una prueba en el túnel de viento de la NASA en Langley",
    credit: "NASA / David C. Bowman · prueba en túnel de viento",
    lead: "Acercar la ciencia y la tecnología a todas las personas.",
    body: "Queremos que los estudiantes vean la ciencia no solo como algo que se estudia, sino como una herramienta para plantear mejores preguntas, tomar decisiones fundamentadas y crear soluciones útiles junto con otras personas.",
    note: "Una cultura científica más sólida comienza cuando más estudiantes pueden participar en la creación y puesta a prueba de ideas.",
  },
  {
    number: "03",
    title: "Propósito",
    image: withBaseUrl("/assets/nasa/shared/herc-students-rover.webp"),
    alt: "Estudiantes conducen un rover de propulsión humana sobre grava durante una prueba del HERC",
    credit: "NASA / Charles Beason · HERC 2025",
    lead: "Reunir a quienes construyen, aprenden y hacen preguntas.",
    body: "El rover plantea a los estudiantes un desafío de ingeniería común: comprender el problema, diseñar una solución, probarla en el mundo real y aprender de los resultados. La colaboración convierte los intereses individuales por la ciencia, la fabricación y la tecnología en un esfuerzo de equipo.",
    note: "El trabajo es práctico, iterativo y abierto a quienes quieran aprender haciendo.",
  },
];

const PATHS = [
  {
    to: "/educacion",
    label: "Centro educativo",
    detail: "Explora las ideas que sustentan la ingeniería.",
    image: withBaseUrl("/assets/nasa/education/cadre-mini-rover-rock.webp"),
    alt: "Un rover de desarrollo CADRE avanza sobre una roca",
  },
  {
    to: "/equipo",
    label: "Nuestro equipo",
    detail: "Conoce a las personas y disciplinas que participan.",
    image: withBaseUrl("/assets/nasa/education/cad-3d-coronagraph-system.webp"),
    alt: "Ingenieros trabajan en un instrumento espacial junto a su modelo digital",
  },
  {
    to: "/actividades",
    label: "Actividades",
    detail: "Conoce los talleres, las pruebas y las novedades del proyecto.",
    image: withBaseUrl("/assets/nasa/education/planetary-rover-test-yard.webp"),
    alt: "Un modelo de ingeniería de rover recorre un terreno simulado de Marte",
  },
] as const;

export function Mission() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;
    let disposed = false;
    let context: gsap.Context | undefined;
    void registerMotionPlugins().then((ready) => {
      if (!ready || disposed || prefersReducedMotion()) return;
      context = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-mission-story]", root).forEach((story) => {
          const copy = story.querySelector<HTMLElement>("[data-story-copy]");
          const image = story.querySelector<HTMLElement>("[data-story-image]");
          if (copy)
            gsap.fromTo(
              copy,
              { autoAlpha: 0, y: 36 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.85,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: { trigger: story, start: "top 78%", once: true },
              },
            );
          if (image)
            gsap.fromTo(
              image,
              { clipPath: "inset(8% 8% 8% 8%)", scale: 1.035 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                scale: 1,
                duration: 1.1,
                ease: "power3.out",
                immediateRender: false,
                scrollTrigger: { trigger: story, start: "top 78%", once: true },
              },
            );
        });
        gsap.utils.toArray<HTMLElement>("[data-mission-depth]", root).forEach((image) => {
          gsap.to(image, {
            yPercent: -7,
            ease: "none",
            scrollTrigger: { trigger: image, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        });
      }, root);
    });
    return () => {
      disposed = true;
      context?.revert();
    };
  }, []);

  return (
    <section
      id="mision"
      ref={sectionRef}
      className="mission-atmosphere relative overflow-hidden text-foreground"
    >
      <div className="relative mx-auto max-w-[90rem] px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-32 lg:px-12 lg:pb-36 lg:pt-44">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionLabel index="01" className="text-azure">
              La misión detrás de la máquina
            </SectionLabel>
            <h2 className="mt-8 max-w-5xl text-[clamp(2.4rem,6.3vw,6.1rem)] leading-[0.98] font-light tracking-[-0.045em] text-navy">
              Construir con propósito.{" "}
              <span className="font-semibold">Aprender a través del desafío.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:col-span-4 lg:pb-2">
            CBA HERC es un proyecto estudiantil centrado en un vehículo rover de propulsión humana,
            la ingeniería práctica y el aprendizaje de las ciencias.
          </p>
        </div>

        <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-28 lg:mt-32 lg:space-y-40">
          {STORIES.map((story, index) => (
            <article
              key={story.number}
              data-mission-story
              className={`grid items-center gap-9 lg:grid-cols-12 lg:gap-12 ${index % 2 ? "" : ""}`}
            >
              <div
                data-story-copy
                className={`relative z-10 lg:col-span-5 ${index % 2 ? "lg:col-start-8 lg:row-start-1" : ""}`}
              >
                <p className="eyebrow text-azure">
                  {story.number} / {story.title}
                </p>
                <h3 className="mt-5 text-[clamp(2.25rem,4vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.04em] text-navy">
                  {story.lead}
                </h3>
                <p className="mt-6 max-w-xl text-base leading-[1.8] text-muted-foreground sm:text-lg">
                  {story.body}
                </p>
                <p className="mt-7 max-w-lg border-l border-azure/50 pl-4 text-sm leading-relaxed text-navy/75">
                  {story.note}
                </p>
              </div>
              <figure
                className={`relative lg:col-span-7 ${index % 2 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-6"}`}
              >
                <div className="relative overflow-hidden rounded-tl-[3rem] rounded-br-[3rem] bg-sky shadow-float ring-1 ring-inset ring-navy/10 sm:rounded-tl-[5rem]">
                  <img
                    data-story-image
                    data-mission-depth
                    src={story.image}
                    alt={story.alt}
                    width={1500}
                    height={1000}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover sm:aspect-[5/4]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <figcaption className="eyebrow absolute bottom-5 left-5 text-[0.55rem] text-white drop-shadow sm:bottom-7 sm:left-7">
                    {story.credit}
                  </figcaption>
                </div>
                <span
                  aria-hidden="true"
                  className={`absolute -z-10 hidden h-[70%] w-[45%] bg-gradient-sky lg:block ${index % 2 ? "-right-8 -top-8" : "-bottom-8 -left-8"}`}
                />
              </figure>
            </article>
          ))}
        </div>
        <p className="mt-20 max-w-4xl border-t border-navy/15 pt-5 text-xs leading-relaxed text-muted-foreground sm:mt-28">
          La información del proyecto se basa en el contenido disponible en este sitio. Las imágenes
          de la NASA conservan el crédito de origen; CBA HERC es independiente y su uso no implica
          patrocinio ni respaldo de la NASA.
        </p>
      </div>

      <div className="relative isolate overflow-hidden bg-ink py-20 text-primary-foreground sm:py-28 lg:py-36">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <img
            data-mission-depth
            src={withBaseUrl("/assets/nasa/shared/mars-yard-rover-mobility-test.webp")}
            alt=""
            loading="lazy"
            width={1500}
            height={1000}
            className="absolute inset-0 size-full scale-110 object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        </div>
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <SectionLabel index="02" className="text-glow">
            Seguir explorando
          </SectionLabel>
          <h2 className="mt-7 max-w-4xl text-[clamp(2.4rem,5vw,5rem)] leading-[1] font-light tracking-[-0.04em]">
            Un proyecto. <span className="font-semibold">Muchas formas de participar.</span>
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PATHS.map((path, index) => (
              <Link
                key={path.to}
                to={path.to}
                className="group overflow-hidden rounded-tl-[2rem] rounded-br-[2rem] border border-primary-foreground/20 bg-ink/45 transition-colors hover:border-glow/70 focus-visible:outline-2 focus-visible:outline-glow"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={path.image}
                    alt={path.alt}
                    loading="lazy"
                    width={1500}
                    height={1000}
                    className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
                  <span className="eyebrow absolute bottom-4 left-5 text-primary-foreground/90">
                    0{index + 1} / 03
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
                  <span>
                    <span className="block text-xl font-semibold tracking-tight">{path.label}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-primary-foreground/65">
                      {path.detail}
                    </span>
                  </span>
                  <ArrowUpRight className="size-5 shrink-0 text-glow transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
          <a
            href="#inicio"
            className="mt-10 inline-flex items-center gap-3 text-sm text-primary-foreground/70 transition-colors hover:text-primary-foreground"
          >
            <ArrowDown className="size-4 rotate-180" />
            Volver al inicio
          </a>
        </div>
      </div>
    </section>
  );
}
