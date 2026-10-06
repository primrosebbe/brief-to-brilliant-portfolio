import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/ui";
import { CaseStudyLayout } from "@/components/site/case-study";
import { img, projects } from "@/lib/site";

const title = "Posters & Flyers — Primrose Wilson";
const description = "Promotional poster, flyer and social graphic design by Primrose Wilson, built on clear hierarchy and expressive typography.";

export const Route = createFileRoute("/projects/posters-flyers")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Posters,
});

function Posters() {
  return (
    <CaseStudyLayout project={projects[2]} intro="Digital promotional design with expressive typography, rich colour and a clear visual message.">
      <div className="grid items-start gap-10 border-t border-border py-10 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <Reveal><figure><img src={img.biryani} alt="Biryani promotional poster with chicken, rice and bold burgundy typography" className="h-auto w-full" /><figcaption className="label mt-4 text-muted-foreground">01 — Biryani · Digital promotional poster</figcaption></figure></Reveal>
        <Reveal delay={100} className="md:pt-20"><p className="label text-primary">Digital design</p><h2 className="display mt-4 text-5xl md:text-6xl">An appetite<br />for <em>design.</em></h2><p className="mt-6 max-w-sm text-muted-foreground">Bold type and a generous product image give this food promotion its focus. Burgundy and neutral tones bring the composition together.</p></Reveal>
      </div>
    </CaseStudyLayout>
  );
}
