import { createFileRoute } from "@tanstack/react-router";

import hubImage from "@/assets/stem-hub.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { CallToAction } from "@/components/site/CallToAction";
import { LearningTracks } from "@/components/site/LearningTracks";
import { Outreach } from "@/components/site/Outreach";
import { PageHero } from "@/components/site/PageHero";
import { Resources } from "@/components/site/Resources";

const TITLE = "Hub Educativo STEM — CBA HERC";
const DESCRIPTION =
  "Talleres, rutas de aprendizaje y recursos de ciencia e ingeniería que nacen del rover de CBA HERC, para escuelas, docentes y estudiantes.";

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
        label="Hub Educativo STEM"
        lines={[
          <span className="font-light">Un rover</span>,
          <span className="font-semibold">convertido</span>,
          <span className="font-semibold text-glow">en aula.</span>,
        ]}
        intro="Cada pieza del vehículo es una excusa para aprender mecánica, diseño y física. Aquí reunimos los programas, las rutas de aprendizaje y los recursos que el equipo comparte."
        image={hubImage}
        imageAlt="Manos de estudiantes arman un mecanismo de engranajes sobre una mesa de trabajo, junto a bocetos de un rover"
        imageWidth={1152}
        imageHeight={1440}
        caption="Fig. 01 — Aprender armando"
      >
        <ActionLink href="#programas">Ver programas</ActionLink>
        <ActionLink href="#rutas" tone="outline">
          Rutas de aprendizaje
        </ActionLink>
      </PageHero>
      <Outreach />
      <LearningTracks />
      <Resources />
      <CallToAction
        eyebrow="Lleva el rover a tu aula"
        title={
          <>
            Un taller empieza <span className="font-semibold">con un mensaje.</span>
          </>
        }
        body="Cuéntanos de tu escuela, tu grupo o tu evento y coordinamos juntos la actividad que mejor encaje."
        actions={[
          { label: "Solicitar un taller", subject: "Quiero solicitar un taller" },
          { label: "Proponer una charla", subject: "Quiero proponer una charla" },
        ]}
      />
    </>
  );
}
