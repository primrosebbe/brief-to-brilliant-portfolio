import type { ReactNode } from "react";
import { ContactCTA, NextProject, Reveal } from "./ui";
import { projects, type Project } from "@/lib/site";

export function CaseStudyLayout({ project, intro, children }: { project: Project; intro: string; children: ReactNode }) {
  const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length] ?? projects[0];
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-32 md:px-10 md:pt-40">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="pill label">{project.number}</span>
            <span className="label text-muted-foreground">{project.category}</span>
          </div>
          <h1 className="display mt-6 text-6xl md:text-8xl lg:text-9xl">{project.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>
        </Reveal>
      </section>
      <div className="mx-auto max-w-7xl px-5 md:px-10">{children}</div>
      <NextProject project={next} />
      <ContactCTA />
    </>
  );
}

export function Swatches({ colors }: { colors: { name: string; className: string }[] }) {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {colors.map((c) => (
        <div key={c.name}>
          <div className={`aspect-square rounded-sm border border-border ${c.className}`} />
          <p className="label mt-2 text-muted-foreground">{c.name}</p>
        </div>
      ))}
    </div>
  );
}
