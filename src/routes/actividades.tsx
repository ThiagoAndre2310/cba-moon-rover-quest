import { createFileRoute, Outlet, useMatchRoute } from "@tanstack/react-router";

import fieldImage from "@/assets/field-test.jpg";
import { ActionLink } from "@/components/site/ActionLink";
import { ActivityGallery } from "@/components/site/ActivityGallery";
import { Agenda } from "@/components/site/Agenda";
import { CallToAction } from "@/components/site/CallToAction";
import { PageHero } from "@/components/site/PageHero";
import { RegistrationChoices } from "@/components/site/RegistrationChoices";
import { SeasonPath } from "@/components/site/SeasonPath";
import { VideoFeature } from "@/components/site/VideoFeature";
import { HERC_VIDEO_START_SECONDS, LIBRARY_VIDEOS } from "@/components/site/video-library";

const TITLE = "Actividades y eventos — CBA HERC";
const DESCRIPTION =
  "Agenda de pruebas de terreno, jornadas de taller y encuentros de divulgación de CBA HERC, y la ruta que sigue cada temporada.";

export const Route = createFileRoute("/actividades")({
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
  component: ActividadesPage,
});

function ActividadesPage() {
  const matchRoute = useMatchRoute();
  if (matchRoute({ to: "/actividades/$slug", fuzzy: false })) return <Outlet />;

  return (
    <>
      <PageHero
        index="04"
        label="Actividades y eventos"
        lines={[
          <span className="font-light">Del taller</span>,
          <span className="font-semibold">al terreno,</span>,
          <span className="font-semibold text-glow">paso a paso.</span>,
        ]}
        intro="Pruebas, jornadas de fabricación y encuentros con la comunidad. En esta página se publicará cada actividad del equipo, antes y después de que ocurra."
        image={fieldImage}
        imageAlt="Un rover de propulsión humana detenido en un circuito de pruebas al aire libre, entre conos y obstáculos"
        imageWidth={1152}
        imageHeight={1440}
        caption="Fig. 01 — Circuito de pruebas"
      >
        <ActionLink href="#agenda">Ver agenda</ActionLink>
        <ActionLink href="#temporada" tone="outline">
          Ruta de la temporada
        </ActionLink>
      </PageHero>
      <RegistrationChoices />
      <Agenda />
      <VideoFeature
        video={LIBRARY_VIDEOS.find((video) => video.file === "228-135860602_medium.mp4")!}
        className="my-4"
      />
      <SeasonPath />
      <ActivityGallery />
      <VideoFeature
        video={LIBRARY_VIDEOS.find((video) => video.file === "herc-2024")!}
        startAtSeconds={HERC_VIDEO_START_SECONDS}
        className="min-h-[clamp(14rem,30svh,25rem)]"
      />
      <CallToAction
        eyebrow="Participa"
        title={
          <>
            La próxima actividad <span className="font-semibold">puede ser contigo.</span>
          </>
        }
        body="Si quieres invitar al equipo a tu evento o acompañarnos en una jornada, escríbenos."
        actions={[
          { label: "Invitar al equipo", subject: "Quiero invitar al equipo a una actividad" },
          { label: "Asistir a una jornada", subject: "Quiero asistir a una jornada" },
        ]}
      />
    </>
  );
}
