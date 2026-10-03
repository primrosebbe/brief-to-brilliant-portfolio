import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Artwork, ContactCTA, ProjectCard, Reveal, SectionHeading, Ticker } from "@/components/site/ui";
import { bio, img, projects, services, skills, tools } from "@/lib/site";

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
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-28 md:px-10 md:pt-36">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <Reveal className="flex flex-col justify-between">
            <div className="flex flex-wrap gap-2">
              <span className="pill label">Graphic Designer</span>
              <span className="pill label">Harare, Zimbabwe</span>
            </div>
            <div className="mt-10">
              <h1 className="display text-[3.6rem] sm:text-7xl md:text-8xl xl:text-[8.5rem]">
                Graphic design<br />
                <em className="font-normal">with purpose.</em>
              </h1>
              <p className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
                Graphic Designer & Print Designer creating thoughtful visual identities, compelling promotional designs and print-ready visuals for brands and businesses.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link to="/projects" className="btn-dark">View my work <ArrowUpRight className="size-4" /></Link>
                <Link to="/contact" className="btn-line">Let's work together</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={150} className="grid grid-cols-5 grid-rows-[auto_auto] gap-3">
            <Artwork src={img.aviaBillboard} alt="Avia Beauty billboard design — Beauty for every occasion" className="col-span-5 aspect-[16/10] shadow-soft" />
            <Artwork src={img.ivyLogo} alt="Ivy Beauties logo on building signage" className="col-span-3 aspect-[4/3]" />
            <Artwork src={img.aviaIg1} alt="Avia Beauty bridal makeup Instagram post" className="col-span-2 aspect-[3/4] sm:aspect-auto" />
          </Reveal>
        </div>
      </section>

      <Ticker />

      {/* ABOUT */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="grid items-start gap-12 md:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Artwork src={img.aviaLogo} alt="Avia Beauty logo on building signage" className="aspect-[4/5] shadow-soft" />
          </Reveal>
          <div>
            <SectionHeading eyebrow="About" title={<>A little<br /><em>about me</em></>} />
            <Reveal delay={100}>
              <p className="mt-8 text-lg leading-relaxed">{bio}</p>
              <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-3">
                {[["Name", "Primrose Ruvimbo Wilson"], ["Role", "Graphic Designer & Print Designer"], ["Location", "Harare, Zimbabwe"]].map(([k, v]) => (
                  <div key={k} className="bg-card p-5">
                    <dt className="label text-muted-foreground">{k}</dt>
                    <dd className="mt-2 font-serif text-xl leading-tight">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link to="/about" className="label mt-8 inline-flex items-center gap-2 border-b border-foreground pb-1">More about me <ArrowUpRight className="size-3.5" /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="border-t border-border bg-paper/60">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Portfolio" title={<>Selected <em>work</em></>} intro="A selection of branding, graphic and print design projects." />
            <Link to="/projects" className="btn-line">All projects</Link>
          </div>
          <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-12">
            <Reveal className="md:col-span-7"><ProjectCard project={projects[0]} /></Reveal>
            <Reveal className="md:col-span-5 md:mt-24" delay={100}><ProjectCard project={projects[1]} tall /></Reveal>
            <Reveal className="md:col-span-5"><ProjectCard project={projects[2]} tall /></Reveal>
            <Reveal className="md:col-span-7 md:mt-24" delay={100}><ProjectCard project={projects[3]} /></Reveal>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <SectionHeading eyebrow="Skills" title={<>What <em>I do</em></>} />
        <div className="mt-12 grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, i) => (
            <Reveal key={s} delay={(i % 3) * 80} className="border-b border-r border-border">
              <div className="group flex h-full min-h-40 flex-col justify-between p-6 transition-colors hover:bg-secondary md:p-8">
                <span className="label text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-8 font-serif text-3xl">{s}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex flex-col gap-5 md:flex-row md:items-center">
          <p className="label shrink-0">Tools I use</p>
          <div className="flex flex-wrap gap-2">
            {tools.map((t) => <span key={t} className="pill text-sm">{t}</span>)}
          </div>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="bg-secondary/70">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Services" title={<>Design <em>services</em></>} />
            <Link to="/services" className="btn-line">All services</Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((s, i) => (
              <Reveal key={s.name} delay={i * 80}>
                <div className="h-full rounded-sm border border-border bg-card p-6 shadow-soft">
                  <span className="label text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 text-3xl">{s.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
