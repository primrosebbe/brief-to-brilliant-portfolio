import { createFileRoute } from "@tanstack/react-router";
import { ContactCTA, PageHero, ProjectCard, Reveal } from "@/components/site/ui";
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
      <section className="mx-auto grid max-w-7xl gap-x-10 gap-y-16 px-5 pb-10 md:grid-cols-2 md:px-10">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 2) * 100} className={i % 2 ? "md:mt-24" : ""}>
            <ProjectCard project={p} tall={i % 3 !== 0} />
          </Reveal>
        ))}
      </section>
      <ContactCTA />
    </>
  );
}
