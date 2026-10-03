import { createFileRoute } from "@tanstack/react-router";
import { Artwork, ContactCTA, PageHero, Reveal } from "@/components/site/ui";
import { aiTools, bio, img, skills, tools } from "@/lib/site";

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
      <PageHero eyebrow="About me" title={<>Primrose<br /><em>Ruvimbo Wilson</em></>} intro="Graphic Designer & Print Designer · Harare, Zimbabwe" />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 md:grid-cols-[1.1fr_1fr] md:px-10">
        <Reveal>
          <p className="font-serif text-3xl leading-snug md:text-4xl">{bio}</p>
          <p className="mt-8 text-muted-foreground">
            My focus is branding, posters, social media and print — design that communicates clearly and holds together across every touchpoint, from a logo to a billboard.
          </p>
        </Reveal>
        <Reveal delay={120} className="grid grid-cols-2 gap-3">
          <Artwork src={img.aviaMagazine} alt="Avia Beauty magazine layout" className="col-span-2 aspect-[16/10]" />
          <Artwork src={img.ivyFlyer} alt="Ivy Beauties services flyer" className="aspect-square" />
          <Artwork src={img.aviaCard} alt="Avia Beauty business cards" className="aspect-square" />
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
            <p className="mt-4 text-sm text-muted-foreground">Details coming soon.</p>
          </Reveal>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
