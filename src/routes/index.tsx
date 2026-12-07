import { createFileRoute } from "@tanstack/react-router";
import { DesignGallerySection } from "@/components/site/design-gallery-section";
import { personalWork, professionalWork } from "@/lib/gallery";
import { FeaturedWork, ReferenceAbout, ReferenceDisciplines, ReferenceHero } from "@/components/site/reference-sections";

const title = "Primrose Wilson | Graphic Designer & Print Designer";
const description =
  "Graphic Designer and Print Designer based in Harare, Zimbabwe, specializing in branding, visual identity, social media design, print design, posters, flyers and large-format design.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <ReferenceHero />
      <ReferenceAbout />
      <FeaturedWork />
      <DesignGallerySection id="professional-work" number="03" eyebrow="Professional work" title={<>Designed at work,<br />made for <em>real clients.</em></>} intro="Flyers, advertisements, event posters and print production completed as part of my role at my workplace." designs={professionalWork} />
      <DesignGallerySection id="personal-projects" number="04" eyebrow="Personal & creative projects" title={<>Self-initiated,<br />made to <em>explore.</em></>} intro="Independent concepts and creative challenges I design to develop my skills." note="These are personal, conceptual projects — not commissioned client work." designs={personalWork} tinted />
      <ReferenceDisciplines />
    </>
  );
}
