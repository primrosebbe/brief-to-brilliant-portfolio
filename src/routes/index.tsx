import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Artwork, ProjectCard, Reveal, SectionHeading, Statement } from "@/components/site/ui";
import { img, projects } from "@/lib/site";

const title = "Primrose Wilson | Graphic Designer & Print Designer";
const description =
  "Graphic Designer and Print Designer based in Harare, Zimbabwe, specializing in branding, visual identity, social media design, print design, posters, flyers and large-format design.";

export const Route = createFileRoute("/")({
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
  component: Home,
});

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-24 md:px-10 md:pb-16 md:pt-32">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <Reveal>
            <p className="label text-muted-foreground">Graphic Designer · Harare, Zimbabwe</p>
            <h1 className="display mt-4 text-[3.4rem] sm:text-7xl md:text-8xl xl:text-[7.5rem]">
              Primrose<br /><em className="font-normal">Wilson</em>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
              I create thoughtful visual identities, promotional designs and print-ready visuals that help brands communicate with confidence.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#selected-work" className="btn-dark">View my work <ArrowUpRight className="size-4" /></a>
              <a href="#work-together" className="btn-line">Work together</a>
            </div>
          </Reveal>
          <Reveal delay={150} className="grid grid-cols-6 gap-3">
            <Artwork src={img.ivyFlyer} alt="Ivy Beauties 'The Beauty Within' flyer" className="col-span-4 aspect-[4/5] shadow-soft" />
            <div className="col-span-2 grid grid-rows-2 gap-3">
              <Artwork src={img.aviaIg1} alt="Avia Beauty bridal makeup Instagram post" className="min-h-0" />
              <Artwork src={img.aviaMagazine} alt="Avia Beauty magazine layout" className="min-h-0" />
            </div>
          </Reveal>
        </div>
      </section>

      <Statement />

      {/* SELECTED WORK */}
      <section id="selected-work" className="scroll-mt-16">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <SectionHeading eyebrow="Portfolio" title={<>Selected <em>work</em></>} />
          <div className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 100}><ProjectCard project={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
