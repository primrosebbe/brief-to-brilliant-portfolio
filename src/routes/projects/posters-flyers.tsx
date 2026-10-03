import { createFileRoute } from "@tanstack/react-router";
import { Artwork, ImagePlaceholder, Reveal } from "@/components/site/ui";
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
    <CaseStudyLayout project={projects[2]} intro="Promotional posters, flyers and social graphics designed to communicate clearly and look visually appealing.">
      <div className="columns-1 gap-4 pb-12 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid">
        <Reveal><Artwork src={img.ivyFlyer} alt="Ivy Beauties 'The Beauty Within' flyer" caption="Ivy Beauties — The Beauty Within" /></Reveal>
        <Reveal><Artwork src={img.aviaIg1} alt="Avia Beauty bridal makeup post" caption="Avia Beauty — Bridal makeup" /></Reveal>
        <Reveal><Artwork src={img.aviaMagazine} alt="Avia Beauty magazine layouts" caption="Avia Beauty — Glow with confidence" /></Reveal>
        <Reveal><Artwork src={img.ivyIg} alt="Ivy Beauties cosmetics promo post" caption="Ivy Beauties — Cosmetics promo" /></Reveal>
        <Reveal><Artwork src={img.aviaIg2} alt="Avia Beauty services post" caption="Avia Beauty — Services" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload poster image 01" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload poster image 02" className="aspect-[3/4]" /></Reveal>
      </div>
    </CaseStudyLayout>
  );
}
