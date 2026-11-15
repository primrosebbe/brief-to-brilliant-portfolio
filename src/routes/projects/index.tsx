import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/ui";
import { ProjectEntry } from "@/components/site/project-entry";
import { projects } from "@/lib/site";

const title = "Work — Primrose Wilson Portfolio";
const description = "Branding, visual identity, posters, flyers and print design projects by graphic designer Primrose Wilson.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Work,
});

function Work() {
  return (
    <>
      <PageHero eyebrow="Portfolio" title={<>Selected <em>work</em></>} intro="A selection of branding, graphic and print design projects." />
      <section className="editorial-work mx-auto max-w-7xl px-5 pb-16 md:px-10">
        {projects.map((p, i) => (
          <ProjectEntry key={p.slug} project={p} index={i} />
        ))}
      </section>
      
    </>
  );
}
