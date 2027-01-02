import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

import teamImage from "@/assets/team-table.jpg";
import { AmbientVideo } from "@/components/site/AmbientVideo";
import { HERC_VIDEO_START_SECONDS, LIBRARY_VIDEOS } from "@/components/site/video-library";
import { withBaseUrl } from "@/lib/base-url";
import { ActionLink } from "@/components/site/ActionLink";
import { Disciplines } from "@/components/site/Disciplines";
import { PageHero } from "@/components/site/PageHero";
import { Roster } from "@/components/site/Roster";
import { Supporters } from "@/components/site/Supporters";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";

const TITLE = "Nuestro equipo — CBA HERC";
const DESCRIPTION =
  "Conoce a estudiantes que aportan al proyecto CBA HERC sus intereses en ciencia, ingeniería y comunicación.";

export const Route = createFileRoute("/equipo")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  const challengeVideo = LIBRARY_VIDEOS.find((video) => video.file === "herc-2024");

  return (
    <>
      <PageHero
        index="03"
        label="CBA HERC · Nuestro equipo"
        lines={[
          <span className="font-light">Distintas perspectivas.</span>,
          <span className="font-semibold">Un mismo impulso.</span>,
          <span className="font-semibold text-glow">Un proyecto.</span>,
        ]}
        intro="Un equipo estudiantil reúne intereses en ciencia, tecnología, ingeniería y comunicación, junto con el aprendizaje práctico."
        image={teamImage}
        imageAlt="Vista cenital de una mesa de taller con planos de diseño, piezas de aluminio y estudiantes revisando el trabajo"
        imageWidth={1152}
        imageHeight={1440}
        caption="Un espacio de trabajo de ingeniería compartido"
      >
        <ActionLink href="#integrantes">Conoce al equipo</ActionLink>
        <ActionLink href="#disciplinas" tone="outline">
          Cómo trabajamos
        </ActionLink>
      </PageHero>
      <Roster />
      <Disciplines />
      {challengeVideo ? (
        <section className="bg-mist px-5 py-10 sm:px-8 sm:py-16 lg:px-12">
          <div className="mx-auto max-w-[90rem]">
            <AmbientVideo
              video={challengeVideo}
              startAtSeconds={HERC_VIDEO_START_SECONDS}
              className="aspect-[2/1] rounded-tl-[2.5rem] rounded-br-[2.5rem] shadow-float"
            />
          </div>
        </section>
      ) : null}
      <Supporters />
      <section className="relative isolate overflow-hidden bg-ink py-20 text-primary-foreground sm:py-28 lg:py-36">
        <img
          src={withBaseUrl("/assets/nasa/shared/mars-yard-rover-mobility-test.webp")}
          alt=""
          loading="lazy"
          width={1500}
          height={1000}
          className="absolute inset-0 -z-20 size-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/60"
        />
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <SectionLabel index="04" className="text-glow">
              Propósito compartido
            </SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="mt-7 max-w-4xl text-[clamp(2.4rem,5vw,5rem)] leading-none font-light tracking-[-0.04em]">
              Seguir preguntando. Seguir construyendo.{" "}
              <span className="font-semibold">Seguir aprendiendo en equipo.</span>
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/"
              hash="mision"
              className="group inline-flex h-12 items-center gap-3 rounded-full bg-primary-foreground px-5 text-sm font-medium text-navy transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-glow"
            >
              Nuestra misión{" "}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/actividades"
              className="group inline-flex h-12 items-center gap-3 rounded-full px-5 text-sm font-medium text-primary-foreground ring-1 ring-inset ring-primary-foreground/40 transition-colors hover:bg-primary-foreground/10 focus-visible:outline-2 focus-visible:outline-glow"
            >
              Explorar actividades{" "}
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
