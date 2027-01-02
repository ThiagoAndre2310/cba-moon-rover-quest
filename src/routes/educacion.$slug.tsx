import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock3, ListTree } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

import wheelDetailImage from "@/assets/wheel-detail.jpg";
import { AmbientVideo } from "@/components/site/AmbientVideo";
import { EDUCATION_ARTICLES } from "@/components/site/education-articles";
import { Reveal } from "@/components/site/Reveal";
import {
  FEATURED_EDUCATIONAL_VIDEOS,
  HERC_VIDEO_START_SECONDS,
} from "@/components/site/video-library";
import { prefersReducedMotion, registerMotionPlugins } from "@/lib/motion";

export const Route = createFileRoute("/educacion/$slug")({
  beforeLoad: ({ params }) => {
    if (!EDUCATION_ARTICLES.some((article) => article.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const article = EDUCATION_ARTICLES.find((item) => item.slug === params.slug);
    return {
      meta: [
        { title: `${article?.title ?? "Artículo"} — CBA HERC Centro educativo` },
        {
          name: "description",
          content: article?.dek ?? "Artículo de divulgación STEM de CBA HERC.",
        },
      ],
    };
  },
  component: EducationArticlePage,
});

function EducationArticlePage() {
  const { slug } = Route.useParams();
  const article = EDUCATION_ARTICLES.find((item) => item.slug === slug)!;
  const progressRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);
  const articleIndex = EDUCATION_ARTICLES.findIndex((item) => item.slug === slug);
  const previous =
    EDUCATION_ARTICLES[(articleIndex - 1 + EDUCATION_ARTICLES.length) % EDUCATION_ARTICLES.length]!;
  const next = EDUCATION_ARTICLES[(articleIndex + 1) % EDUCATION_ARTICLES.length]!;
  const related = EDUCATION_ARTICLES.filter(
    (item) =>
      item.slug !== slug &&
      (item.category === article.category || item.slug === "design-prototyping"),
  ).slice(0, 3);
  const videoFilesByArticle: Record<string, string[]> = {
    "aerospace-engineering": ["228-135860602_medium.mp4"],
    "planetary-rovers": ["herc-2024"],
    "materials-structures": ["262188_medium.mp4"],
    "space-exploration": [
      "256756_medium.mp4",
      "2619-865412755_medium.mp4",
      "140733-775596128_medium.mp4",
      "308739.mp4",
    ],
  };
  const articleVideos = (videoFilesByArticle[slug] ?? []).flatMap((file) => {
    const video = FEATURED_EDUCATIONAL_VIDEOS.find((item) => item.file === file);
    return video ? [video] : [];
  });

  useEffect(() => {
    const progress = progressRef.current;
    const root = articleRef.current;
    if (!root || prefersReducedMotion()) {
      if (progress) progress.style.transform = "scaleX(1)";
      return;
    }
    let disposed = false;
    let context: gsap.Context | undefined;
    void registerMotionPlugins().then((ready) => {
      if (!ready || disposed || prefersReducedMotion()) {
        if (!ready && progress) progress.style.transform = "scaleX(1)";
        return;
      }
      context = gsap.context(() => {
        if (progress)
          gsap.to(progress, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.2 },
          });
        gsap.fromTo(
          "[data-article-entrance]",
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            immediateRender: false,
          },
        );
        gsap.utils
          .toArray<HTMLElement>("[data-article-section]", root)
          .forEach((section, index) => {
            gsap.fromTo(
              section,
              { autoAlpha: 0.7, y: 16 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.65,
                ease: "power2.out",
                immediateRender: false,
                scrollTrigger: {
                  trigger: section,
                  start: "top 88%",
                  once: true,
                  onEnter: () => setActiveSection(index),
                  onEnterBack: () => setActiveSection(index),
                },
              },
            );
          });
      }, root);
    });
    return () => {
      disposed = true;
      context?.revert();
    };
  }, [slug]);

  return (
    <div ref={articleRef} className="education-article-motion bg-background text-foreground">
      <div className="fixed inset-x-0 top-0 z-[60] h-1 bg-navy/10" aria-hidden="true">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-azure" />
      </div>
      <article>
        <header className="relative isolate overflow-hidden bg-gradient-deep text-primary-foreground">
          <div className="absolute inset-0 -z-10">
            <img
              src={article.image}
              alt=""
              fetchPriority="high"
              className="size-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/35" />
          </div>
          <div className="mx-auto max-w-[90rem] px-5 pb-16 pt-32 sm:px-8 sm:pb-20 lg:px-12 lg:pb-28 lg:pt-44">
            <Link
              to="/educacion"
              className="inline-flex items-center gap-2 text-sm text-primary-foreground/75 transition-colors hover:text-primary-foreground"
            >
              <ArrowLeft className="size-4" />
              Volver al Centro educativo
            </Link>
            <div data-article-entrance className="mt-12 max-w-4xl">
              <p className="eyebrow text-glow">
                {article.category} · {article.difficulty} · {article.minutes} min de lectura
              </p>
              <h1 className="mt-6 text-[clamp(2.8rem,7vw,6.7rem)] leading-[0.96] font-semibold tracking-[-0.045em]">
                {article.title}
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-relaxed text-primary-foreground/75 sm:text-xl">
                {article.intro}
              </p>
            </div>
          </div>
        </header>
        <figure data-article-entrance className="mx-auto -mt-8 max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <img
            src={article.image}
            alt={article.alt}
            width={1500}
            height={1000}
            className="max-h-[42rem] w-full rounded-tl-[3rem] rounded-br-[3rem] object-cover shadow-float"
          />
        </figure>
        <div className="mx-auto grid max-w-[76rem] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:py-24">
          <aside className="lg:sticky lg:top-24 lg:h-fit">
            <div className="border-y border-navy/15 py-5">
              <p className="eyebrow flex items-center gap-2 text-azure">
                <ListTree className="size-3.5" />
                En esta página
              </p>
              <nav aria-label="Article contents" className="mt-4">
                <ol className="space-y-3 text-sm text-muted-foreground">
                  {article.sections.map((section, index) => (
                    <li key={section.heading}>
                      <a
                        aria-current={activeSection === index ? "location" : undefined}
                        className={`border-l-2 py-0.5 pl-3 transition-[color,border-color] ${activeSection === index ? "border-azure text-azure" : "border-transparent hover:text-azure"}`}
                        href={`#section-${index + 1}`}
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
                <a
                  className="mt-3 block text-sm text-muted-foreground hover:text-azure"
                  href="#conclusion"
                >
                  Conclusión
                </a>
              </nav>
            </div>
            <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
              <Clock3 className="size-3.5" />
              {article.minutes} min de lectura
            </p>
          </aside>
          <div className="min-w-0">
            <p
              data-article-entrance
              className="border-l-2 border-azure pl-5 text-xl leading-relaxed text-navy sm:text-2xl"
            >
              {article.dek}
            </p>
            <div className="mt-12 space-y-12 sm:mt-16 sm:space-y-16">
              {article.sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={`section-${index + 1}`}
                  data-article-section
                  className="scroll-mt-24"
                >
                  <p className="eyebrow text-azure">
                    Artículo {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                    {section.heading}
                  </h2>
                  <div className="mt-5 space-y-5 text-base leading-[1.85] text-muted-foreground sm:text-lg">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}
                  </div>
                  {slug === "motion-traction" && index === 1 ? (
                    <figure className="mt-8 max-w-xl">
                      <img
                        src={wheelDetailImage}
                        alt="Detalle ilustrativo de una rueda de rover con banda de rodadura de malla sobre terreno rocoso."
                        width={1152}
                        height={1440}
                        loading="lazy"
                        decoding="async"
                        className="max-h-[34rem] w-full rounded-tl-[2rem] rounded-br-[2rem] object-cover shadow-float"
                      />
                      <figcaption className="mt-3 text-xs text-muted-foreground">
                        Imagen ilustrativa de una rueda de rover y su banda de rodadura.
                      </figcaption>
                    </figure>
                  ) : null}
                  {section.equation && (
                    <div className="my-7 rounded-2xl border border-azure/20 bg-sky/55 p-5 sm:p-7">
                      <p className="font-mono text-lg font-semibold text-navy sm:text-xl">
                        {section.equation.expression}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {section.equation.explanation}
                      </p>
                    </div>
                  )}
                  {section.takeaway && (
                    <p className="mt-5 font-medium text-navy">{section.takeaway}</p>
                  )}
                  {index === 0 && articleVideos[0] ? (
                    <figure className="mt-9 overflow-hidden rounded-tl-[2.5rem] rounded-br-[2.5rem] shadow-float">
                      <AmbientVideo
                        video={articleVideos[0]}
                        startAtSeconds={
                          articleVideos[0].file === "herc-2024" ? HERC_VIDEO_START_SECONDS : 0
                        }
                        className="aspect-video w-full"
                      />
                    </figure>
                  ) : null}
                </section>
              ))}
              <section
                data-article-section
                className="rounded-tl-[2rem] rounded-br-[2rem] bg-navy p-6 text-primary-foreground sm:p-9"
              >
                <p className="eyebrow text-glow">Llévalo a la práctica</p>
                <p className="mt-4 text-lg leading-relaxed">{article.activity}</p>
              </section>
              <section
                id="conclusion"
                data-article-section
                className="scroll-mt-24 border-t border-navy/15 pt-9"
              >
                <p className="eyebrow text-azure">Conclusión</p>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                  {article.conclusion}
                </p>
              </section>
              <section data-article-section className="border-t border-navy/15 pt-9">
                <h2 className="text-2xl font-semibold tracking-tight text-navy">
                  Fuentes para seguir aprendiendo
                </h2>
                <ol className="mt-5 space-y-3">
                  {article.references.map((reference) => (
                    <li key={reference.url}>
                      <a
                        href={reference.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm leading-relaxed text-azure underline decoration-azure/35 underline-offset-4 hover:decoration-azure"
                      >
                        {reference.label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </div>
      </article>
      <Reveal>
        <nav aria-label="Article navigation" className="border-y border-navy/15 bg-mist">
          <div className="mx-auto grid max-w-[76rem] gap-px px-5 sm:grid-cols-2 sm:px-8 lg:px-12">
            {[
              { item: previous, label: "Artículo anterior", icon: ArrowLeft },
              { item: next, label: "Artículo siguiente", icon: ArrowRight },
            ].map(({ item, label, icon: Icon }) => (
              <Link
                key={label}
                to="/educacion/$slug"
                params={{ slug: item.slug }}
                className="group flex items-center gap-4 py-7 transition-colors hover:text-azure"
              >
                <Icon className="size-5 shrink-0 transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="eyebrow block text-muted-foreground">{label}</span>
                  <span className="mt-1 block text-lg font-medium text-navy">{item.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </Reveal>
      <Reveal>
        <section className="mx-auto max-w-[90rem] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <p className="eyebrow text-azure">Seguir explorando</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to="/educacion/$slug"
                params={{ slug: item.slug }}
                className="group overflow-hidden rounded-tl-2xl rounded-br-2xl border border-navy/15 transition-colors hover:border-azure/50"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width={1500}
                  height={1000}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="p-5">
                  <p className="eyebrow text-azure">{item.category}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-navy">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
          <Link
            to="/educacion"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Volver al Centro educativo <ArrowLeft className="size-4" />
          </Link>
        </section>
      </Reveal>
    </div>
  );
}
