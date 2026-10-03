import { createFileRoute } from "@tanstack/react-router";
import { Artwork, CaseSection, ImagePlaceholder, Reveal } from "@/components/site/ui";
import { CaseStudyLayout } from "@/components/site/case-study";
import { img, projects } from "@/lib/site";

const title = "Avia Beauty Brand Identity — Primrose Wilson";
const description = "A luxurious, modern and approachable beauty brand identity: logo, colour palette, typography, social media and print applications.";

export const Route = createFileRoute("/projects/avia-beauty")({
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
  component: Avia,
});

function Avia() {
  return (
    <CaseStudyLayout project={projects[0]} intro="A beauty brand identity created to communicate elegance, femininity and confidence.">
      <Reveal><Artwork src={img.aviaLogo} alt="Avia Beauty logo mounted on building signage" className="aspect-[16/9] shadow-soft" /></Reveal>
      <CaseSection n="01" title="Overview">
        A beauty brand identity created to communicate elegance, femininity and confidence. The visual direction combines soft, sophisticated colours with clean typography to create a premium and memorable beauty brand.
      </CaseSection>
      <CaseSection n="02" title="The brief">
        To create a visual identity that feels luxurious, modern, soft and approachable while maintaining consistency across different brand materials.
      </CaseSection>
      <CaseSection n="03" title="What I created">
        <ul className="grid gap-2 sm:grid-cols-2">
          {["Logo Design", "Colour Palette", "Typography", "Brand Direction", "Social Media Designs", "Promotional Materials", "Brand Applications"].map((x) => (
            <li key={x} className="border-b border-border pb-2 font-serif text-2xl">{x}</li>
          ))}
        </ul>
      </CaseSection>
      <CaseSection n="04" title="Visual direction">
        Soft, sophisticated tones paired with an elegant script monogram and clean supporting type — a look that feels premium without losing warmth.
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <ImagePlaceholder label="Upload Avia Beauty brand board" className="aspect-[4/3]" />
          <ImagePlaceholder label="Upload Avia Beauty colour & type sheet" className="aspect-[4/3]" />
        </div>
      </CaseSection>
      <Reveal className="border-t border-border py-12">
        <p className="label mb-6 text-muted-foreground">05 — Social media</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Artwork src={img.aviaIg1} alt="Avia Beauty bridal makeup service Instagram post" fit="contain" className="aspect-square" caption="Instagram post — Bridal makeup" />
          <Artwork src={img.aviaIg2} alt="Avia Beauty services Instagram post" fit="contain" className="aspect-square" caption="Instagram post — Services" />
        </div>
      </Reveal>
      <Reveal className="border-t border-border py-12">
        <p className="label mb-6 text-muted-foreground">06 — Applications</p>
        <Artwork src={img.aviaBillboard} alt="Avia Beauty billboard: Beauty for every occasion" className="aspect-[16/9]" caption="Billboard" />
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Artwork src={img.aviaMagazine} alt="Avia Beauty magazine cover layouts — Glow with confidence" fit="contain" className="aspect-[4/3]" caption="Magazine" />
          <Artwork src={img.aviaCard} alt="Avia Beauty business cards" className="aspect-[4/3]" caption="Business card" />
        </div>
      </Reveal>
    </CaseStudyLayout>
  );
}
