import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { img, type Project } from "@/lib/site";
import { Reveal } from "./ui";

/** The same editorial presentation is used on the homepage and work index. */
export function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal className={`work-entry work-entry-${index + 1}`} delay={(index % 2) * 80}>
      <Link to={`/projects/${project.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-primary" aria-label={`View ${project.title} project`}>
        <div className="work-heading">
          <div className="flex items-baseline gap-4">
            <span className="label shrink-0 text-primary">{project.number}</span>
            <h3>{project.title}</h3>
          </div>
          <ArrowUpRight className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>
        <div className={`work-visual ${project.slug === "ivy-beauties" ? "work-pair" : ""}`}>
          {project.cover && <img src={project.cover} alt={`${project.title} — ${project.category}`} loading="lazy" className="transition-transform duration-700 group-hover:scale-[1.025]" />}
          {project.slug === "ivy-beauties" && <img src={img.ivyFlyer} alt="Ivy Beauties flyer design" loading="lazy" />}
        </div>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
          <p className="label text-muted-foreground">{project.category}</p>
          <span className="label inline-flex items-center gap-2 border-b border-primary pb-1 text-primary">View project <ArrowUpRight className="size-3" /></span>
        </div>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      </Link>
    </Reveal>
  );
}