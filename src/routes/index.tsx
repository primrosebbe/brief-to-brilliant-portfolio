import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading, Statement } from "@/components/site/ui";
import { Button } from "@/components/ui/button";
import { ProjectEntry } from "@/components/site/project-entry";
import { RoseDetail } from "@/components/site/rose-detail";
import { homeCopy, img, projects } from "@/lib/site";
import { useTilt } from "@/hooks/use-tilt";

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
  const tilt = useTilt<HTMLDivElement>(6);
  return (
    <>
      <section className="personal-hero mx-auto max-w-7xl px-5 md:px-10">
        <div className="hero-topline label flex justify-between gap-4 border-b border-border pb-4 text-muted-foreground"><span>Independent graphic designer</span><span>Harare, Zimbabwe</span></div>
        <Reveal className="hero-split">
          <div className="hero-copy">
            <p className="label text-primary">Hello there.</p>
            <h1 className="display mt-3">I'm <em>Primrose.</em></h1>
            <p className="hero-role"><span>Graphic</span><span>Designer</span></p>
            <p className="label mt-4 text-muted-foreground">& Print Designer</p>
            <div className="hero-actions flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button asChild variant="editorial" className="label magnetic h-10 px-0"><a href="#selected-work">View my work <ArrowUpRight /></a></Button>
              <Button asChild variant="editorial" className="label magnetic h-10 border-foreground px-0 text-foreground"><a href="#work-together">Work together <ArrowUpRight /></a></Button>
            </div>
            <p className="label mt-7 flex items-center gap-2 text-muted-foreground"><span className="status-dot" aria-hidden="true" />Available for select projects · 2026</p>
          </div>
          <div className="hero-profile">
            <figure className="hero-portrait">
              <div className="tilt-card" {...tilt}><img src={img.portrait} alt="Primrose Wilson, graphic designer, wearing a black suit" fetchPriority="high" width="540" height="1044" /></div>
              <figcaption className="label">01 — The designer</figcaption>
            </figure>
            <p className="hero-description text-muted-foreground">{homeCopy.intro}</p>
            <RoseDetail className="hero-rose" />
          </div>
        </Reveal>
      </section>

      <section className="border-t border-border">
        <Reveal className="mx-auto grid max-w-7xl gap-6 px-5 py-10 md:grid-cols-[1fr_2fr] md:px-10 md:py-12">
          <p className="label text-primary">A little about me</p>
          <div><p className="font-serif text-2xl leading-snug md:text-3xl">{homeCopy.about}</p><Button asChild variant="editorial" className="label mt-5"><Link to="/about">Read more <ArrowUpRight /></Link></Button></div>
        </Reveal>
      </section>

      {/* SELECTED WORK */}
      <section id="selected-work" className="scroll-mt-16">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <SectionHeading eyebrow="02 — Portfolio" title={<>Selected <em className="text-primary">work</em></>} intro={homeCopy.workIntro} />
          <div className="editorial-work mt-12">
            {projects.map((p, i) => (
              <ProjectEntry key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>
      <Statement />
    </>
  );
}
