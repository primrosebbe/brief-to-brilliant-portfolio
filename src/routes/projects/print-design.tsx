import { createFileRoute } from "@tanstack/react-router";
import { Artwork, ImagePlaceholder, Reveal } from "@/components/site/ui";
import { CaseStudyLayout } from "@/components/site/case-study";
import { img, projects } from "@/lib/site";

const title = "Print & Large-Format Design — Primrose Wilson";
const description = "Business cards, magazine layouts, billboards and signage prepared for print and large-format production by Primrose Wilson.";

export const Route = createFileRoute("/projects/print-design")({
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
  component: Print,
});

function Print() {
  return (
    <CaseStudyLayout project={projects[3]} intro="Print-ready and large-format applications that carry each brand from screen to street.">
      <div className="space-y-4 pb-12">
        <Reveal><Artwork src={img.aviaBillboard} alt="Avia Beauty billboard" className="aspect-[16/9]" caption="Billboard — Avia Beauty" /></Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <Reveal><Artwork src={img.aviaCard} alt="Avia Beauty business cards" className="aspect-[4/3]" caption="Business cards — Avia Beauty" /></Reveal>
          <Reveal><Artwork src={img.ivyCard} alt="Ivy Beauties business cards" className="aspect-[4/3]" caption="Business cards — Ivy Beauties" /></Reveal>
          <Reveal><Artwork src={img.aviaMagazine} alt="Avia Beauty magazine" fit="contain" className="aspect-[4/3]" caption="Magazine — Avia Beauty" /></Reveal>
          <Reveal><Artwork src={img.ivyLogo} alt="Ivy Beauties building signage" className="aspect-[4/3]" caption="Signage — Ivy Beauties" /></Reveal>
        </div>
        <Reveal><Artwork src={img.aviaLogo} alt="Avia Beauty building signage" className="aspect-[16/9]" caption="Signage — Avia Beauty" /></Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          <ImagePlaceholder label="Upload banner image" className="aspect-[4/3]" />
          <ImagePlaceholder label="Upload sticker / print image" className="aspect-[4/3]" />
        </div>
      </div>
    </CaseStudyLayout>
  );
}
