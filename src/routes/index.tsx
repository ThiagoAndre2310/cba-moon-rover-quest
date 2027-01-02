import { createFileRoute } from "@tanstack/react-router";

import { CallToAction } from "@/components/site/CallToAction";
import { Hero } from "@/components/site/Hero";
import { Mission } from "@/components/site/Mission";
import { Pathways } from "@/components/site/Pathways";
import { Process } from "@/components/site/Process";
import { RoverSystems } from "@/components/site/RoverSystems";
import { VideoFeature } from "@/components/site/VideoFeature";
import { LIBRARY_VIDEOS } from "@/components/site/video-library";

const TITLE = "CBA HERC — Ingeniería que aprende a explorar";
const DESCRIPTION =
  "Equipo estudiantil que diseña y pilota un rover de propulsión humana para el Human Exploration Rover Challenge y lleva la ciencia a las aulas.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Mission />
      <VideoFeature
        video={LIBRARY_VIDEOS.find((video) => video.file === "2619-865412755_medium.mp4")!}
      />
      <RoverSystems />
      <Process />
      <VideoFeature
        video={LIBRARY_VIDEOS.find((video) => video.file === "308739.mp4")!}
        className="min-h-[clamp(14rem,30svh,25rem)]"
      />
      <Pathways />
      <CallToAction />
    </>
  );
}
