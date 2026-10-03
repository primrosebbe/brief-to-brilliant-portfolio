import { createFileRoute } from "@tanstack/react-router";
import { ContactCTA, PageHero, Reveal } from "@/components/site/ui";
import { services } from "@/lib/site";

const title = "Design Services — Primrose Wilson";
const description = "Brand identity, logo, social media, poster, flyer, print and large-format design services from Harare-based designer Primrose Wilson.";

export const Route = createFileRoute("/services")({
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
  component: Services,
});

function Services() {
  return (
    <>
      <PageHero eyebrow="Services" title={<>Design <em>services</em></>} intro="Thoughtful design for brands, businesses and individuals — from identity to print." />
      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-10">
        <div className="grid border-l border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.name} delay={(i % 3) * 80} className="border-b border-r border-border">
              <div className="flex h-full flex-col p-7 transition-colors hover:bg-secondary md:p-10">
                <div className="flex items-center justify-between">
                  <span className="label text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="size-3 rounded-full border border-foreground" aria-hidden />
                </div>
                <h2 className="mt-14 text-4xl">{s.name}</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
