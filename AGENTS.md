<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Portfolio architecture
- Keep shared portfolio copy and asset URLs in the central site content module so homepage previews and project galleries stay consistent.
- Keep the shared navigation, contact section and footer in the root layout so every project provides the same contact path.
- Use CDN asset pointers for uploaded artwork and portraits so media stays out of the source repository.
- Use the shared ProjectEntry for homepage and work-index previews so editorial variations and artwork proportions remain consistent.
- Define the reference-inspired interface palette as base OKLCH tokens and semantic mixtures in the global stylesheet so light and dark themes share the same colours.
- Keep artwork filtering and the accessible artwork viewer in shared editorial sections driven by central artwork records, so gallery images and project links cannot drift apart.
- Keep reference-inspired homepage sections in one shared presentation module driven by central portfolio records, so artwork, filters and project destinations remain consistent.
- Generate wave dividers as small inline SVG source and keep hero photography separate from decorative layers, so curves resize cleanly without altering original artwork.
- Keep professional and personal gallery designs as records in src/lib/gallery.ts rendered by the shared DesignGallerySection, so new uploads need only one record.
