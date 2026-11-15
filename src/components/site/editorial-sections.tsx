import { Link } from "@tanstack/react-router";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { campaignCopy, creativeProcess, designCategories, homeCopy, img, portfolioArtwork, type DesignCategory, type PortfolioArtwork } from "@/lib/site";
import { Reveal } from "./ui";
import { RoseDetail } from "./rose-detail";

export function EditorialHeading({ number, label, title, children }: { number: string; label: string; title: React.ReactNode; children?: React.ReactNode }) {
  return (
    <Reveal className="editorial-section-heading">
      <p className="label section-index"><span>{number}</span> {label}</p>
      <div className="section-heading-row"><h2>{title}</h2>{children}</div>
    </Reveal>
  );
}

function ArtworkViewer({ artworks, selected, onSelect }: { artworks: PortfolioArtwork[]; selected: number | null; onSelect: (index: number | null) => void }) {
  const artwork = selected === null ? undefined : artworks[selected];
  const move = (direction: number) => {
    if (selected === null || artworks.length === 0) return;
    onSelect((selected + direction + artworks.length) % artworks.length);
  };
  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onSelect((selected + 1) % artworks.length);
      if (event.key === "ArrowLeft") onSelect((selected - 1 + artworks.length) % artworks.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected, artworks.length, onSelect]);

  return (
    <Dialog.Root open={Boolean(artwork)} onOpenChange={(open) => { if (!open) onSelect(null); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="artwork-overlay" />
        <Dialog.Content className="artwork-dialog" aria-describedby={undefined}>
          {artwork && <>
            <div className="viewer-toolbar">
              <div className="min-w-0"><Dialog.Title className="font-serif text-3xl">{artwork.title}</Dialog.Title><p className="label mt-2 text-muted-foreground">{artwork.medium}</p></div>
              <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close artwork" title="Close artwork"><X /></Button></Dialog.Close>
            </div>
            <div className="viewer-image"><img src={artwork.src} alt={artwork.alt} /></div>
            <div className="viewer-footer">
              <div className="flex shrink-0 items-center gap-3"><Button variant="outline" size="icon" aria-label="Previous artwork" title="Previous artwork" onClick={() => move(-1)}><ArrowLeft /></Button><span className="label tabular-nums">{(selected ?? 0) + 1} / {artworks.length}</span><Button variant="outline" size="icon" aria-label="Next artwork" title="Next artwork" onClick={() => move(1)}><ArrowRight /></Button></div>
              <Button variant="editorial" asChild className="label"><Link to="/projects/$" params={{ _splat: artwork.project }} onClick={() => onSelect(null)}>View project <ArrowUpRight /></Link></Button>
            </div>
          </>}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function DesignGallery({ compact = false }: { compact?: boolean }) {
  const [category, setCategory] = useState<"All" | DesignCategory>("All");
  const [selected, setSelected] = useState<number | null>(null);
  const filtered = portfolioArtwork.filter((artwork) => category === "All" || artwork.category === category);
  const artworks = compact ? filtered.slice(0, 3) : filtered;
  return (
    <section className="editorial-section gallery-section">
      <div className="portfolio-container">
        <EditorialHeading number="03" label="Graphic design & print" title={<>From screen<br />to <em>something tangible.</em></>}>
          <p className="section-note">Identities, posters and printed pieces.<br />Different formats. The same attention to detail.</p>
        </EditorialHeading>
        <div className="gallery-filters" aria-label="Artwork categories">
          {(["All", ...designCategories] as const).map((value) => <Button key={value} variant="filter" className="label" data-active={category === value} aria-pressed={category === value} onClick={() => { setCategory(value); setSelected(null); }}>{value}</Button>)}
        </div>
        <div className="design-gallery">
          {artworks.map((artwork, index) => <Reveal key={artwork.id} className={`gallery-item gallery-item-${index % 3}`}>
            <Button variant="gallery" aria-label={`Open ${artwork.title} artwork`} className="group" onClick={() => setSelected(index)}>
              <div className="gallery-image"><img src={artwork.src} alt={artwork.alt} loading="lazy" /><span className="artwork-open" aria-hidden="true"><ArrowUpRight className="size-4" /></span></div>
              <span className="gallery-caption"><span className="font-serif text-2xl">{artwork.title}</span><span className="label text-muted-foreground">{artwork.medium}</span></span>
            </Button>
          </Reveal>)}
        </div>
        {compact && <div className="section-end"><span className="label text-muted-foreground">A closer look at the details</span><Button variant="editorial" className="label" asChild><Link to="/design">Explore the gallery <ArrowUpRight /></Link></Button></div>}
      </div>
      <ArtworkViewer artworks={artworks} selected={selected} onSelect={setSelected} />
    </section>
  );
}

export function CampaignShowcase() {
  return (
    <section className="editorial-section campaign-section">
      <div className="portfolio-container">
        <EditorialHeading number="04" label="Digital campaigns" title={<>A brand.<br /><em>A whole conversation.</em></>} />
        <div className="campaign-spread">
          <Reveal className="campaign-copy"><p className="label text-primary">{campaignCopy.category}</p><h3>{campaignCopy.title}</h3><p className="text-muted-foreground">{campaignCopy.summary}</p><Button variant="editorial" asChild className="label mt-8"><Link to="/projects/avia-beauty">View project <ArrowUpRight /></Link></Button><RoseDetail className="campaign-rose" /></Reveal>
          <Reveal className="campaign-artworks"><figure><img src={img.aviaIg1} alt="Avia Beauty bridal makeup campaign artwork" loading="lazy" /><figcaption className="label">01 — Bridal makeup</figcaption></figure><figure><img src={img.aviaIg2} alt="Avia Beauty services campaign artwork" loading="lazy" /><figcaption className="label">02 — Beauty services</figcaption></figure></Reveal>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection() {
  const [active, setActive] = useState(0);
  return (
    <section className="editorial-section process-section">
      <div className="portfolio-container process-spread">
        <Reveal><p className="label section-index"><span>05</span> Creative process</p><h2>Good design<br />starts with<br /><em>a good question.</em></h2><RoseDetail className="process-rose" /></Reveal>
        <div className="process-list">{creativeProcess.map((step, index) => <div key={step.title} className="process-step" data-open={active === index}>
          <Button variant="ghost" className="process-step-button" aria-expanded={active === index} aria-controls={`process-step-${index}`} onClick={() => setActive(active === index ? -1 : index)}><span className="label text-muted-foreground">0{index + 1}</span><span className="font-serif">{step.title}</span><ArrowUpRight className="size-5 shrink-0" /></Button>
          <div id={`process-step-${index}`} hidden={active !== index} className="process-step-copy"><p>{step.text}</p></div>
        </div>)}</div>
      </div>
    </section>
  );
}

export function DesignerPreview() {
  return (
    <section className="editorial-section designer-section">
      <div className="portfolio-container designer-spread">
        <Reveal className="designer-image"><img src={img.portrait} alt="Primrose Ruvimbo Wilson in her black suit" loading="lazy" /><span className="designer-monogram" aria-hidden="true">Pw.</span></Reveal>
        <Reveal className="designer-copy"><p className="label section-index"><span>06</span> About the designer</p><h2>A little instinct.<br /><em>A lot of intention.</em></h2><p className="designer-intro">{homeCopy.about}</p><p className="text-muted-foreground">{homeCopy.training}</p><Button variant="editorial" className="label mt-8" asChild><Link to="/about">Meet the designer <ArrowUpRight /></Link></Button></Reveal>
      </div>
    </section>
  );
}