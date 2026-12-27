import { createFileRoute } from "@tanstack/react-router";

import teamImage from "@/assets/team-table.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { CallToAction } from "@/components/site/CallToAction";
import { Disciplines } from "@/components/site/Disciplines";
import { PageHero } from "@/components/site/PageHero";
import { Roster } from "@/components/site/Roster";
import { Supporters } from "@/components/site/Supporters";

const TITLE = "Nuestro equipo — CBA HERC";
const DESCRIPTION =
  "Las áreas, las personas y los aliados detrás del rover de CBA HERC, y cómo sumarte al equipo estudiantil.";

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
  return (
    <>
      <PageHero
        index="03"
        label="Nuestro equipo"
        lines={[
          <span className="font-light">Personas que</span>,
          <span className="font-semibold">construyen lo</span>,
          <span className="font-semibold text-glow">que imaginan.</span>,
        ]}
        intro="CBA HERC es un equipo estudiantil: quienes diseñan, fabrican, prueban y comunican el rover aprenden haciéndolo, hombro a hombro."
        image={teamImage}
        imageAlt="Vista cenital de una mesa de taller con planos del rover, piezas de aluminio y varias manos señalando el diseño"
        imageWidth={1152}
        imageHeight={1440}
        caption="Fig. 01 — Mesa de diseño"
      >
        <ActionLink href="#contacto">Quiero sumarme</ActionLink>
        <ActionLink href="#disciplinas" tone="outline">
          Áreas de trabajo
        </ActionLink>
      </PageHero>
      <Roster />
      <Disciplines />
      <Supporters />
      <CallToAction
        eyebrow="Convocatoria"
        title={
          <>
            Hay un lugar en el taller <span className="font-semibold">con tu nombre.</span>
          </>
        }
        body="No hace falta experiencia previa: buscamos curiosidad, constancia y ganas de trabajar en equipo."
        actions={[
          { label: "Sumarme al equipo", subject: "Quiero sumarme al equipo" },
          { label: "Apoyar el proyecto", subject: "Quiero apoyar el proyecto" },
        ]}
      />
    </>
  );
}
