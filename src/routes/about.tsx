import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Reveal } from "@/components/site/ui";
import { aiTools, bio, homeCopy, img, services, skills, tools } from "@/lib/site";

const title = "About — Primrose Wilson, Graphic Designer";
const description = "Meet Primrose Ruvimbo Wilson, a young graphic and print designer in Harare turning ideas into clean, creative and meaningful visuals.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About me" title={<>Primrose<br /><em>Ruvimbo Wilson</em></>} intro="Graphic Designer · Harare, Zimbabwe" />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-[1.1fr_1fr] md:px-10">
        <Reveal>
          <p className="font-serif text-3xl leading-snug md:text-4xl">{bio}</p>
          <p className="mt-8 text-muted-foreground">
            My focus is branding, posters, social media and print — design that communicates clearly and holds together across every touchpoint, from a logo to a billboard.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <figure className="about-portrait">
            <span className="portrait-initial" aria-hidden="true">P.</span>
            <img src={img.portrait} alt="Primrose Ruvimbo Wilson in a black suit" className="relative aspect-[3/4] w-full object-cover object-top" />
            <figcaption className="label mt-4 text-primary">Primrose Ruvimbo Wilson · Harare</figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="border-t border-border bg-paper/60">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-3 md:px-10">
          <Reveal>
            <p className="label text-muted-foreground">Skills</p>
            <ul className="mt-6 space-y-3 font-serif text-2xl">{skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </Reveal>
          <Reveal delay={80}>
            <p className="label text-muted-foreground">Tools</p>
            <div className="mt-6 flex flex-wrap gap-2">{tools.map((t) => <span key={t} className="pill text-sm">{t}</span>)}</div>
            <p className="label mt-10 text-muted-foreground">AI tools</p>
            <div className="mt-6 flex flex-wrap gap-2">{aiTools.map((t) => <span key={t} className="pill text-sm">{t}</span>)}</div>
          </Reveal>
          <Reveal delay={160}>
            <p className="label text-muted-foreground">Design interests</p>
            <p className="mt-6 font-serif text-2xl leading-snug">Beauty and lifestyle branding, feminine and elegant visual directions, promotional posters and large-format print.</p>
            <p className="label mt-10 text-muted-foreground">Education</p>
            <p className="mt-4 text-sm text-muted-foreground">Training at Uncommon.org</p>
            <p className="label mt-10 text-muted-foreground">Learning & training</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{homeCopy.training}</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
        <Reveal><p className="label text-muted-foreground">What I offer</p><h2 className="display mt-4 text-5xl md:text-7xl">Design <em>services</em></h2></Reveal>
        <ul className="mt-10 border-t border-border">
          {services.map((s, i) => (
            <li key={s.name} className="grid gap-2 border-b border-border py-5 md:grid-cols-[80px_1fr_1.2fr] md:items-baseline">
              <span className="label text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-2xl md:text-3xl">{s.name}</span>
              <span className="text-sm text-muted-foreground">{s.text}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
