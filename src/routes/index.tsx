import { createFileRoute } from "@tanstack/react-router";

import { CallToAction } from "@/components/site/CallToAction";
import { Disciplines } from "@/components/site/Disciplines";
import { Hero } from "@/components/site/Hero";
import { Mission } from "@/components/site/Mission";
import { Outreach } from "@/components/site/Outreach";
import { Process } from "@/components/site/Process";
import { RoverSystems } from "@/components/site/RoverSystems";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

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
      <a
        href="#mision"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-background focus:px-5 focus:py-3 focus:text-sm focus:text-navy"
      >
        Saltar al contenido
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Mission />
        <RoverSystems />
        <Process />
        <Outreach />
        <Disciplines />
        <CallToAction />
      </main>
      <SiteFooter />
    </>
  );
}
