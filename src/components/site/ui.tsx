import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin } from "lucide-react";
import { contact, disciplines, type Project } from "@/lib/site";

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
  { to: "/projects", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10" aria-label="Main">
        <Link to="/" className="label text-[0.75rem] tracking-[0.3em]" onClick={() => setOpen(false)}>
          Primrose Wilson
        </Link>
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="label text-muted-foreground transition-colors hover:text-foreground" activeProps={{ className: "text-foreground" }}>
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-dark !px-5 !py-3">Let's work together</Link>
        </div>
        <button className="md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background px-5 pb-8 pt-4 md:hidden">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block border-b border-border py-4 font-serif text-3xl">
              {l.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="btn-dark mt-6">Let's work together</Link>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3 md:px-10">
        <div>
          <p className="font-serif text-3xl">Primrose Wilson</p>
          <p className="label mt-2 text-muted-foreground">Graphic Designer & Print Designer</p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="label hover:text-muted-foreground">{l.label}</Link>
          ))}
        </div>
        <div className="space-y-2 text-sm md:text-right">
          <a href={`mailto:${contact.email}`} className="block break-all hover:underline">{contact.email}</a>
          <a href={`https://wa.me/${contact.phoneIntl}`} className="block hover:underline">{contact.phone}</a>
        </div>
      </div>
      <p className="border-t border-border py-5 text-center text-xs text-muted-foreground">© 2026 Primrose Wilson. All rights reserved.</p>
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
        <img src={project.cover} alt={`${project.title} — ${project.category}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
        <span className="pill label absolute left-4 top-4">{project.number}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="label text-muted-foreground">{project.category}</p>
          <h3 className="mt-2 text-3xl md:text-4xl">{project.title}</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        </div>
        <span className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:bg-foreground group-hover:text-background">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

export function Ticker() {
  const items = [...disciplines, ...disciplines];
  return (
    <div className="overflow-hidden border-y border-border bg-espresso py-4 text-espresso-foreground" aria-label={disciplines.join(", ")}>
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {[...items, ...items].map((d, i) => (
          <span key={i} className="flex items-center gap-10 font-serif text-2xl italic">
            {d} <span className="text-taupe not-italic">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ContactCTA() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
      <Reveal>
        <div className="grid overflow-hidden rounded-sm border border-border md:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col justify-center bg-secondary p-8 md:p-14">
            <p className="label text-muted-foreground">Get in touch</p>
            <h2 className="display mt-5 text-5xl md:text-7xl">
              Let's create<br />something<br /><em>meaningful.</em>
            </h2>
          </div>
          <div className="bg-espresso p-8 text-espresso-foreground md:p-14">
            <p className="max-w-sm text-lg">Have a project, brand or design idea in mind? Let's talk.</p>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex items-center gap-4"><Mail className="size-4 shrink-0" /><a className="break-all hover:underline" href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li className="flex items-center gap-4"><Phone className="size-4 shrink-0" /><a className="hover:underline" href={`https://wa.me/${contact.phoneIntl}`}>{contact.phone} · Phone / WhatsApp</a></li>
              <li className="flex items-center gap-4"><MapPin className="size-4 shrink-0" />{contact.location}</li>
            </ul>
            <a href={`mailto:${contact.email}?subject=New%20project`} className="mt-10 inline-flex items-center gap-3 rounded-full bg-background px-6 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground transition-transform hover:-translate-y-0.5">
              Start a project <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: ReactNode; intro?: string }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 pt-32 md:px-10 md:pb-16 md:pt-40">
      <Reveal>
        <p className="label text-muted-foreground">{eyebrow}</p>
        <h1 className="display mt-5 text-6xl md:text-8xl lg:text-9xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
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
