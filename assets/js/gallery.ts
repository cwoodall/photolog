// The site's galleries (layouts/_partials/gallery.html). Built by Hugo's
// js.Build; see gallery-core.ts for what it does.
import { enhanceGallery } from "./gallery-core";

for (const gallery of document.querySelectorAll<HTMLElement>("[data-gallery]")) {
  const track = gallery.querySelector<HTMLElement>(".gallery-track");
  if (track) enhanceGallery(gallery, { track, arrow: ".gallery-arrow" });
}
