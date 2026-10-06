import { createFileRoute } from "@tanstack/react-router";
import { ImagePlaceholder, Reveal } from "@/components/site/ui";
import { CaseStudyLayout } from "@/components/site/case-study";
import { projects } from "@/lib/site";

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
    <CaseStudyLayout project={projects[2]} intro="Promotional posters, flyers and social graphics designed to communicate clearly and look visually appealing.">
      <div className="grid gap-4 pb-12 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal><ImagePlaceholder label="Upload Big Burger design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload Barbecue design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload Worship design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload Glow Avelio design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload The Encounter Group design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload Poster 06 design" className="aspect-[3/4]" /></Reveal>
      </div>
    </CaseStudyLayout>
  );
}
