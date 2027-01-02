import { createFileRoute } from "@tanstack/react-router";

import { ActionLink } from "@/components/site/ActionLink";
import { CallToAction } from "@/components/site/CallToAction";
import { LearningTracks } from "@/components/site/LearningTracks";
import { Outreach } from "@/components/site/Outreach";
import { PageHero } from "@/components/site/PageHero";
import { Resources } from "@/components/site/Resources";
import { VideoFeature } from "@/components/site/VideoFeature";
import { LIBRARY_VIDEOS } from "@/components/site/video-library";
import { withBaseUrl } from "@/lib/base-url";

const hubImage = withBaseUrl("/assets/nasa/education/cadre-mini-rover-rock.webp");

const TITLE = "Centro educativo — CBA HERC";
const DESCRIPTION =
  "Explora la ingeniería aeroespacial, la robótica, la física y las ciencias planetarias mediante diez artículos de CBA HERC.";

export const Route = createFileRoute("/educacion/")({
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
  component: EducationPage,
});

function EducationPage() {
  return (
    <>
      <PageHero
        index="02"
        label="CBA HERC · Centro educativo"
        lines={[
          <span className="font-light">Ingeniería</span>,
          <span className="font-semibold">comienza con</span>,
          <span className="font-semibold text-glow">una pregunta.</span>,
        ]}
        intro="Descubre la ciencia y la ingeniería detrás de la exploración. Lee artículos prácticos sobre vuelo, movilidad de rovers, robótica, materiales y misiones espaciales."
        image={hubImage}
        imageAlt="Un rover de desarrollo CADRE supera una roca durante una prueba de movilidad y autonomía"
        imageWidth={1152}
        imageHeight={1440}
        caption="NASA/JPL-Caltech · CADRE rover test"
      >
        <ActionLink href="#rutas">Explorar la biblioteca</ActionLink>
        <ActionLink href="#rutas" tone="outline">
          Ver los 10 artículos
        </ActionLink>
      </PageHero>
      <VideoFeature video={LIBRARY_VIDEOS.find((video) => video.file === "256756_medium.mp4")!} />
      <Outreach />
      <LearningTracks />
      <VideoFeature
        video={LIBRARY_VIDEOS.find((video) => video.file === "262188_medium.mp4")!}
        className="min-h-[clamp(14rem,30svh,25rem)]"
      />
      <Resources />
      <CallToAction
        eyebrow="Lleva la ingeniería de rovers a tu aula"
        title={
          <>
            El aprendizaje comienza <span className="font-semibold">con una pregunta.</span>
          </>
        }
        body="Cuéntanos sobre tu colegio, grupo o evento y coordinaremos una actividad adecuada."
        actions={[
          { label: "Solicitar un taller", subject: "Quiero solicitar un taller" },
          { label: "Proponer una charla", subject: "Quiero proponer una charla" },
        ]}
      />
    </>
  );
}
