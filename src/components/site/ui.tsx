import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin } from "lucide-react";
import { contact, type Project } from "@/lib/site";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { Button } from "@/components/ui/button";
import { RoseDetail } from "./rose-detail";
import { SignatureMark, Wave } from "./wave";

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="reference-container site-nav" aria-label="Main">
        <Link to="/" className="site-wordmark" onClick={() => setOpen(false)}>
          <SignatureMark /><span className="truncate">Primrose Wilson</span>
        </Link>
        <div className="site-nav-links">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} activeOptions={{ exact: true }}>
              {l.label}
            </Link>
          ))}
          <ThemeToggle />
          <Button asChild variant="ocean" className="nav-cta"><a href="#work-together">Work together <ArrowUpRight /></a></Button>
        </div>
        <div className="mobile-nav-actions">
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </nav>
      {open && (
        <div className="mobile-menu md:hidden" id="mobile-navigation">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Button asChild variant="ocean" className="mt-5"><a href="#work-together" onClick={() => setOpen(false)}>Work together <ArrowUpRight /></a></Button>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="reference-container footer-spread">
        <p>© 2026 Primrose Wilson · Graphic &amp; Print Designer</p>
        <div className="footer-links">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to}>{l.label}</Link>
          ))}
          <a href="#work-together">Work Together</a>
        </div>
      </div>
    </footer>
  );
}

export function SectionHeading({ eyebrow, title, intro, className = "" }: { eyebrow?: string; title: ReactNode; intro?: string; className?: string }) {
  return (
    <Reveal className={className}>
      {eyebrow && <p className="label mb-4 text-muted-foreground">{eyebrow}</p>}
      <h2 className="display text-5xl md:text-7xl">{title}</h2>
      {intro && <p className="mt-5 max-w-xl text-muted-foreground">{intro}</p>}
    </Reveal>
  );
}

/** Real artwork. fit="contain" shows the whole design; "cover" crops to fill. */
export function Artwork({ src, alt, fit = "cover", className = "", caption }: { src: string; alt: string; fit?: "cover" | "contain"; className?: string; caption?: string }) {
  return (
    <figure className={className}>
      <div className={`h-full w-full overflow-hidden rounded-sm border border-border ${fit === "contain" ? "bg-secondary" : "bg-muted"}`}>
        <img src={src} alt={alt} loading="lazy" className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"}`} />
      </div>
      {caption && <figcaption className="label mt-3 text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}

/** Labelled slot for work still to be uploaded. */
export function ImagePlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center rounded-sm border border-dashed border-taupe bg-secondary/70 p-6 text-center ${className}`}>
      <span className="label text-muted-foreground">{label}</span>
    </div>
  );
}

export function ProjectCard({ project, className = "", tall = false }: { project: Project; className?: string; tall?: boolean }) {
  return (
    <Link to={`/projects/${project.slug}`} className={`group block ${className}`}>
      <div className={`relative overflow-hidden rounded-sm border border-border bg-muted ${tall ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
        {project.cover ? (
          <img src={project.cover} alt={`${project.title} — ${project.category}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        ) : (
          <ImagePlaceholder label={`Upload ${project.title} cover image`} className="h-full w-full !rounded-none !border-0" />
        )}
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
        <span className="pill label absolute left-4 top-4">{project.number}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="label text-muted-foreground">{project.category}</p>
          <h3 className="mt-2 text-3xl md:text-4xl">{project.title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <p className="label mt-4 inline-flex items-center gap-2 border-b border-foreground pb-1">View project <ArrowUpRight className="size-3.5" /></p>
        </div>
      </div>
    </Link>
  );
}

export function Statement() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[1.4fr_1fr] md:items-end md:px-10 md:py-20">
        <Reveal>
          <p className="label mb-6 text-muted-foreground">03 — My approach</p>
          <p className="display text-5xl md:text-7xl">Design that speaks<br /><em>before words do.</em></p>
        </Reveal>
        <Reveal delay={100}>
          <RoseDetail className="statement-rose mb-6 ml-auto" />
          <p className="max-w-sm text-muted-foreground">Clear hierarchy, considered typography and colour with intent — so every piece communicates at a glance.</p>
        </Reveal>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section id="work-together" className="contact-section">
      <Wave className="contact-top-wave" variant="soft" />
      <Reveal className="reference-container contact-reference-grid">
          <div><p className="eyebrow text-primary">Work together</p><h2>Good ideas deserve<br /><em>great design.</em></h2><p className="handwritten">New ideas.<br />Real possibilities.</p></div>
          <div className="contact-reference-copy">
            <p>Have a brand, campaign or print project in mind? I'd love to hear about it.</p>
            <Button asChild variant="ocean"><a href={`mailto:${contact.email}?subject=New%20project`}>Let's talk <ArrowUpRight /></a></Button>
            <ul>
              <li><Mail className="size-3.5 shrink-0" /><a className="hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><Phone className="size-3.5 shrink-0" /><a className="hover:underline" href={`https://wa.me/${contact.phoneIntl}`}>{contact.phone} · WhatsApp</a></li>
              <li><MapPin className="size-3.5 shrink-0" />{contact.location}</li>
            </ul>
          </div>
      </Reveal>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <section className="reference-container page-edition">
      <Reveal>
        <p className="label text-muted-foreground">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="page-intro">{intro}</p>}
      </Reveal>
    </section>
  );
}

export function CaseSection({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <div className="grid gap-6 border-t border-border py-12 md:grid-cols-[220px_1fr] md:py-16">
        <p className="label text-muted-foreground">{n} — {title}</p>
        <div className="max-w-2xl text-lg leading-relaxed">{children}</div>
      </div>
    </Reveal>
  );
}

export function NextProject({ project }: { project: Project }) {
  return (
    <Link to={`/projects/${project.slug}`} className="group mx-auto flex max-w-7xl items-end justify-between gap-6 border-t border-border px-5 py-14 md:px-10">
      <div>
        <p className="label text-muted-foreground">Next project</p>
        <p className="display mt-3 text-5xl md:text-7xl">{project.title}</p>
      </div>
      <ArrowUpRight className="size-10 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
    </Link>
  );
}
