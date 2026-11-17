import { createFileRoute } from "@tanstack/react-router";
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
      <ReferenceDisciplines />
    </>
  );
}
