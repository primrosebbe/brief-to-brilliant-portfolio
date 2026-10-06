import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/site/ui";
import { CaseStudyLayout } from "@/components/site/case-study";
import { img, projects } from "@/lib/site";

const title = "Print & Large-Format Design — Primrose Wilson";
const description = "Big Burger and Barbecue promotional banner designs by Primrose Wilson, displayed in large-format print mockups.";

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
    <CaseStudyLayout project={projects[3]} intro="Promotional banner designs for Big Burger and Barbecue, shown as large-format display mockups.">
      <div className="space-y-12 border-t border-border py-10">
        <Reveal><figure><img src={img.burger} alt="Big Burger promotional banner displayed on a freestanding metal frame" className="h-auto w-full" /><figcaption className="mt-4 flex flex-wrap justify-between gap-2"><span className="label">01 — Big Burger</span><span className="label text-muted-foreground">Large-format banner · Mockup</span></figcaption></figure></Reveal>
        <Reveal className="md:ml-auto md:w-4/5"><figure><img src={img.barbecue} alt="Barbecue House chicken promotional banner on a metal display frame" className="h-auto w-full" /><figcaption className="mt-4 flex flex-wrap justify-between gap-2"><span className="label">02 — Barbecue</span><span className="label text-muted-foreground">Promotional print · Mockup</span></figcaption></figure></Reveal>
      </div>
    </CaseStudyLayout>
  );
}
