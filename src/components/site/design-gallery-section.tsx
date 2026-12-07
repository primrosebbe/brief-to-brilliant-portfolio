import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { GalleryDesign } from "@/lib/gallery";
import { Reveal } from "./ui";

type Props = { id: string; number: string; eyebrow: string; title: React.ReactNode; intro: string; note?: string; designs: GalleryDesign[]; tinted?: boolean };

export function DesignGallerySection({ id, number, eyebrow, title, intro, note, designs, tinted = false }: Props) {
  const [selected, setSelected] = useState<number | null>(null);
  const design = selected === null ? undefined : designs[selected];
  const move = (step: number) => { if (selected !== null) setSelected((selected + step + designs.length) % designs.length); };
  return (
    <section id={id} className="work-gallery" data-tinted={tinted} aria-labelledby={`${id}-title`}>
      <div className="reference-container">
        <Reveal className="work-gallery-heading">
          <div className="min-w-0"><p className="eyebrow text-primary">{number} — {eyebrow}</p><h2 id={`${id}-title`}>{title}</h2></div>
          <div className="min-w-0"><p>{intro}</p>{note && <p className="work-gallery-note">{note}</p>}</div>
        </Reveal>
        <div className="work-gallery-grid">
          {designs.map((item, index) => (
            <Reveal key={item.id} className="work-gallery-item">
              <button type="button" className="work-gallery-card" aria-label={`Open ${item.title} larger`} onClick={() => setSelected(index)}>
                <span className="work-gallery-image"><img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" /><span className="work-gallery-open" aria-hidden="true"><ArrowUpRight className="size-4" /></span></span>
                <span className="work-gallery-caption"><span className="eyebrow text-primary">{item.category}</span><span className="work-gallery-title">{item.title}</span><span className="work-gallery-text">{item.description}</span>{item.role && <span className="work-gallery-text"><strong>My role:</strong> {item.role}</span>}</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Dialog.Root open={Boolean(design)} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <Dialog.Portal>
          <Dialog.Overlay className="artwork-overlay" />
          <Dialog.Content className="artwork-dialog" aria-describedby={undefined} onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}>
            {design && <>
              <div className="viewer-toolbar">
                <div className="min-w-0"><p className="eyebrow text-primary">{design.category}</p><Dialog.Title className="text-2xl font-semibold">{design.title}</Dialog.Title><p className="mt-1 text-sm text-muted-foreground">{design.description}{design.role ? ` My role: ${design.role}` : ""}</p></div>
                <Dialog.Close asChild><Button variant="ghost" size="icon" aria-label="Close preview"><X /></Button></Dialog.Close>
              </div>
              <div className="viewer-image"><img src={design.src} alt={design.alt} /></div>
              <div className="viewer-footer">
                <span className="eyebrow tabular-nums">{(selected ?? 0) + 1} / {designs.length}</span>
                <div className="flex shrink-0 gap-3"><Button variant="outline" size="icon" aria-label="Previous design" onClick={() => move(-1)}><ArrowLeft /></Button><Button variant="outline" size="icon" aria-label="Next design" onClick={() => move(1)}><ArrowRight /></Button></div>
              </div>
            </>}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
