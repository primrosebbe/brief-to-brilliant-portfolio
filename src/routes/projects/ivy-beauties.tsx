import { createFileRoute } from "@tanstack/react-router";
import { Artwork, CaseSection, Reveal } from "@/components/site/ui";
import { CaseStudyLayout } from "@/components/site/case-study";
import { img, projects } from "@/lib/site";

const title = "Ivy Beauties Rebrand — Primrose Wilson";
const description = "A feminine, modern and approachable visual identity for Ivy Beauties, designed to work across social media, promotion and print.";

export const Route = createFileRoute("/projects/ivy-beauties")({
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
  component: Ivy,
});

function Ivy() {
  return (
    <CaseStudyLayout project={projects[1]} intro="A beauty brand identity created with my team to communicate elegance, femininity and confidence.">
      <Reveal><Artwork src={img.ivyLogo} alt="New Ivy Beauties lotus logo on building signage" className="aspect-[16/9] shadow-soft" /></Reveal>
      <CaseSection n="01" title="Overview">
        Our goal was to develop a cohesive visual direction that feels modern, attractive and memorable while connecting with the beauty audience.
      </CaseSection>
      <CaseSection n="02" title="What we created">
        <ul className="grid gap-2 sm:grid-cols-2">
          {["Logo Design", "Colour Palette", "Typography", "Brand Direction", "Social Media Designs", "Promotional Materials", "Brand Applications"].map((x) => (
            <li key={x} className="border-b border-border pb-2 font-serif text-2xl">{x}</li>
          ))}
        </ul>
      </CaseSection>
      <Reveal className="border-t border-border py-12">
        <p className="label mb-6 text-muted-foreground">03 — Before: logo & posters</p>
        <div className="grid grid-cols-3 gap-3">
          <Artwork src={img.ivyBeforeLogo} alt="Original Ivy Beauties logo in green on black" fit="contain" className="aspect-[3/5]" />
          <Artwork src={img.ivyBefore1} alt="Original Ivy Beauties price list poster" fit="contain" className="aspect-[3/5]" />
          <Artwork src={img.ivyBefore2} alt="Original Ivy Beauties summer promo poster" fit="contain" className="aspect-[3/5]" />
        </div>
      </Reveal>
      <CaseSection n="04" title="Design approach">
        We replaced the dark, green-heavy look with a soft pink palette, a delicate lotus mark and elegant script accents — feminine, modern and approachable.
      </CaseSection>
      <Reveal className="border-t border-border py-12">
        <p className="label mb-6 text-muted-foreground">05 — After</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <Artwork src={img.ivyFlyer} alt="Ivy Beauties 'The Beauty Within' services flyer" className="aspect-square" caption="Flyer" />
          <Artwork src={img.ivyIg} alt="Ivy Beauties cosmetics Instagram post" fit="contain" className="aspect-square" caption="Instagram post" />
        </div>
        <Artwork src={img.ivyCard} alt="Ivy Beauties makeup artist business cards" className="mt-3 aspect-[16/10]" caption="Business card and logo" />
      </Reveal>
      <CaseSection n="06" title="Project impact">
        Created a consistent and polished visual identity for Ivy Beauties that feels feminine, modern and approachable. The branding was designed to work across social media, promotional materials and other brand touchpoints while maintaining a strong and recognizable look.
      </CaseSection>
    </CaseStudyLayout>
  );
}
