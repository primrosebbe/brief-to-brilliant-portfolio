import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading, Statement } from "@/components/site/ui";
import { img, projects } from "@/lib/site";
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
        <Reveal className="hero-composition">
          <div className="hero-greeting"><span className="status-pill"><span className="status-dot" aria-hidden="true" />Available for select projects · 2026</span><p className="label mt-6 text-primary">Hello there.</p><h1 className="display mt-3">I'm <em>Primrose.</em></h1></div>
          <figure className="hero-portrait"><div className="tilt-card" {...tilt}><img src={img.portrait} alt="Primrose Wilson, graphic designer, wearing a black suit" fetchPriority="high" /></div><figcaption className="label">01 — The designer</figcaption></figure>
          <p className="hero-discipline">GRAPHIC<br /><span>DESIGNER</span></p>
          <div className="hero-note"><p className="text-sm leading-relaxed text-muted-foreground">I create thoughtful visual identities, bold graphic compositions and print designs that give ideas a visual voice.</p><div className="mt-5 flex flex-wrap items-center gap-5"><a href="#selected-work" className="btn-dark magnetic">View my work <ArrowUpRight className="size-4" /></a><a href="#work-together" className="label magnetic border-b border-foreground pb-1">Work together</a></div></div>
          <span className="hero-vertical label" aria-hidden="true">A visual voice, with intention.</span>
        </Reveal>
      </section>

      <Statement />

      {/* SELECTED WORK */}
      <section id="selected-work" className="scroll-mt-16">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
          <SectionHeading eyebrow="02 — Portfolio" title={<>Selected <em>work</em></>} intro="A selection of identities, campaigns and print pieces created with intention." />
          <div className="editorial-work mt-12">
            {projects.map((p, i) => (
              <Reveal key={p.slug} className={`work-entry work-entry-${i + 1}`} delay={(i % 2) * 80}>
                <Link to={`/projects/${p.slug}`} className="group block">
                  <div className="mb-4 flex items-end justify-between gap-4 border-t border-border pt-4"><div><p className="label text-primary">Project {p.number}</p><h3 className="mt-2 text-4xl md:text-5xl">{p.title}</h3></div><ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div>
                  <div className={`work-visual ${i === 1 ? "work-pair" : ""}`}>
                    <img src={p.cover ?? ""} alt={`${p.title} — ${p.category}`} loading="lazy" className="transition-transform duration-700 group-hover:scale-[1.025]" />
                    {i === 1 && <img src={img.ivyFlyer} alt="Ivy Beauties flyer design" loading="lazy" />}
                  </div>
                  <div className="mt-4 flex flex-wrap justify-between gap-3"><p className="label text-muted-foreground">{p.category}</p><span className="label border-b border-primary pb-1 text-primary">View project</span></div>
                  <p className="mt-3 max-w-lg text-sm text-muted-foreground">{p.summary}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="border-t border-border">
        <Reveal className="mx-auto grid max-w-7xl gap-6 px-5 py-12 md:grid-cols-[1fr_2fr] md:px-10 md:py-16">
          <p className="label text-primary">03 — A little about me</p>
          <div><p className="font-serif text-3xl leading-snug md:text-4xl">A graphic designer passionate about creating visual identities, promotional designs and print pieces that communicate clearly and feel distinctive.</p><Link to="/about" className="label mt-6 inline-flex items-center gap-3 border-b border-primary pb-2 text-primary">Read more <ArrowUpRight className="size-4" /></Link></div>
        </Reveal>
      </section>
    </>
  );
}
