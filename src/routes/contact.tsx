import { createFileRoute } from "@tanstack/react-router";
import { ContactCTA } from "@/components/site/ui";

const title = "Contact — Primrose Wilson, Graphic Designer";
const description = "Start a branding, poster or print design project with Primrose Wilson in Harare, Zimbabwe. Email or WhatsApp.";

export const Route = createFileRoute("/contact")({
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
  component: () => (
    <div className="pt-16">
      <ContactCTA />
    </div>
  ),
});
