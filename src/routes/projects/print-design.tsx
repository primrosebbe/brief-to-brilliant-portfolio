import { createFileRoute } from "@tanstack/react-router";
import { ImagePlaceholder, Reveal } from "@/components/site/ui";
import { CaseStudyLayout } from "@/components/site/case-study";
import { projects } from "@/lib/site";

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
      <div className="grid gap-4 pb-12 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal><ImagePlaceholder label="Upload Banner design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload Sticker design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload Promotional print design" className="aspect-[3/4]" /></Reveal>
        <Reveal><ImagePlaceholder label="Upload Large-format design design" className="aspect-[3/4]" /></Reveal>
      </div>
    </CaseStudyLayout>
  );
}
