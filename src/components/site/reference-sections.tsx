import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Diamond, Layers3, Monitor, PenTool, Printer, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { disciplinePreviews, getFeaturedProjects, img, projects, referenceCopy, workFilters, type WorkFilter } from "@/lib/site";
import { ProjectEntry } from "./project-entry";
import { Reveal } from "./ui";
import { SignatureMark, Wave } from "./wave";

const disciplines = [
  { label: "Brand identity", Icon: Diamond },
  { label: "Digital design", Icon: Monitor },
  { label: "Print design", Icon: Printer },
  { label: "Visual storytelling", Icon: Sparkles },
];

export function ReferenceHero() {
  return (
    <section className="reference-hero" aria-labelledby="portfolio-title">
      <img className="hero-photograph" src={img.portrait} alt="Primrose Ruvimbo Wilson wearing a black suit" fetchPriority="high" width={540} height={1044} />
      <div className="hero-photo-shade" aria-hidden="true" />
      <div className="reference-container hero-content">
        <div className="hero-introduction">
          <p className="eyebrow">{referenceCopy.greeting}</p>
          <h1 id="portfolio-title">Primrose<br /><span>Wilson.</span></h1>
          <p className="hero-profession">Graphic &amp; Print Designer</p>
          <p className="hero-summary">{referenceCopy.intro}</p>
          <Button variant="sea" asChild className="hero-work-button"><a href="#selected-work">Explore my work <ArrowRight /></a></Button>
          <div className="hero-location"><SignatureMark className="size-8 shrink-0" /><p>Independent creative<br /><span>Harare, Zimbabwe</span></p></div>
        </div>
        <div className="hero-feature">
          <p className="handwritten hero-next">A closer look <ArrowUpRight className="size-6" /></p>
          <Link to="/projects/avia-beauty" className="hero-feature-card" aria-label="View Avia Beauty featured project">
            <img src={img.aviaBillboard} alt="Avia Beauty billboard design" width={320} height={180} />
            <div className="hero-feature-copy"><p className="eyebrow">Featured project</p><div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2"><h2>Avia Beauty</h2><span className="small-arrow"><ArrowRight className="size-3" /></span></div><p>Brand identity, social &amp; print</p></div>
          </Link>
        </div>
      </div>
      <Wave className="hero-wave" />
      <p className="handwritten hero-signoff" aria-hidden="true">Made with<br />intention.</p>
    </section>
  );
}

export function ReferenceAbout() {
  return (
    <section className="reference-about">
      <div className="reference-container about-reference-grid">
        <Reveal className="about-art-collage">
          <figure className="collage-one"><img src={img.aviaMagazine} alt="Avia Beauty magazine cover designs" loading="lazy" /></figure>
          <figure className="collage-two"><img src={img.ivyCard} alt="Ivy Beauties business card designs" loading="lazy" /></figure>
          <figure className="collage-three"><img src={img.barbecue} alt="Barbecue House printed banner mockup" loading="lazy" /></figure>
          <SignatureMark className="collage-mark" />
        </Reveal>
        <Reveal className="about-reference-copy">
          <p className="eyebrow text-primary">The designer</p>
          <h2>A little instinct.<br />A lot of intention.<br />A love for <em>design.</em></h2>
          <p>{referenceCopy.about}</p>
          <p>{referenceCopy.training}</p>
          <div className="reference-disciplines">{disciplines.map(({ label, Icon }) => <div key={label}><span><Icon strokeWidth={1.5} /></span><p>{label}</p></div>)}</div>
          <Button asChild variant="link" className="about-link"><Link to="/about">More about me <ArrowRight /></Link></Button>
        </Reveal>
      </div>
    </section>
  );
}

export function FeaturedWork() {
  const [filter, setFilter] = useState<WorkFilter>("All");
  const selectedProjects = getFeaturedProjects(filter);
  return (
    <section id="selected-work" className="reference-featured" aria-labelledby="featured-title">
      <Wave className="featured-top-wave" variant="soft" />
      <div className="reference-container featured-reference-grid">
        <Reveal className="featured-reference-copy">
          <p className="eyebrow text-primary">Selected work</p>
          <h2 id="featured-title">A selection of work,<br />made with <em>intention.</em></h2>
          <p>{referenceCopy.featuredIntro}</p>
          <div className="reference-filters" aria-label="Project categories">{workFilters.map((value) => <Button key={value} variant="category" size="sm" data-active={filter === value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</Button>)}</div>
          <Button asChild variant="link" className="all-work-link"><Link to="/projects"><span className="round-action"><ArrowRight /></span>View all my work <ArrowRight className="size-3" /></Link></Button>
        </Reveal>
        <div className="featured-project-grid" data-count={selectedProjects.length} aria-live="polite">{selectedProjects.map((project, index) => <ProjectEntry key={project.slug} project={project} index={index} />)}</div>
      </div>
      <Wave className="featured-bottom-wave" variant="soft" />
    </section>
  );
}

const disciplineIcons: Record<string, typeof PenTool> = { brand: PenTool, digital: Monitor, poster: Layers3, print: Printer };

export function ReferenceDisciplines() {
  return (
    <section className="reference-experiences" aria-labelledby="disciplines-title">
      <div className="reference-container">
        <Reveal className="experience-heading">
          <div><p className="eyebrow text-primary flex items-center gap-2"><SignatureMark className="h-6 w-9" />Different forms. One creative voice.</p><h2 id="disciplines-title">Design, beyond<br />a single format.</h2></div>
          <Button asChild variant="link"><Link to="/services">All design services <ArrowRight className="size-3" /></Link></Button>
        </Reveal>
        <div className="experience-grid">{disciplinePreviews.map((item) => {
          const Icon = disciplineIcons[item.icon] ?? PenTool;
          return <Reveal key={item.title} className="experience-entry"><Link to={`/projects/${item.project}`} className="experience-card" aria-label={`Explore ${item.title}`}><span className="discipline-symbol"><Icon strokeWidth={1.5} /></span><div className="experience-image"><img src={item.src} alt={item.alt} loading="lazy" /></div><div className="experience-card-copy"><div className="min-w-0"><h3>{item.title}</h3><p>{item.text}</p></div><span className="small-arrow"><ArrowRight className="size-3" /></span></div></Link></Reveal>;
        })}</div>
      </div>
    </section>
  );
}