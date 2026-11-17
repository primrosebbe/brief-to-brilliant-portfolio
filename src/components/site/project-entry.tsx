import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { type Project } from "@/lib/site";
import { Reveal } from "./ui";

/** Full original artwork with a compact caption, shared by home and work index. */
export function ProjectEntry({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal className={`work-entry work-entry-${index + 1}`} delay={(index % 2) * 80}>
      <Link to={`/projects/${project.slug}`} className="project-preview group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary" aria-label={`View ${project.title} project`}>
        <div className="project-preview-image">
          {project.cover && <img src={project.cover} alt={`${project.title} — ${project.category}`} loading="lazy" className="transition-transform duration-700 group-hover:scale-[1.025]" />}
        </div>
        <div className="project-preview-copy">
          <div className="min-w-0"><p className="project-preview-category">{project.category}</p><h3>{project.title}</h3><p className="project-preview-summary">{project.summary}</p></div>
          <span className="small-arrow shrink-0"><ArrowRight className="size-4" /></span>
        </div>
      </Link>
    </Reveal>
  );
}