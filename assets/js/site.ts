// The site's one script, built by Hugo's js.Build: galleries (gallery-core.ts)
// and the arrow keys (keys.ts). Pages work without it. Loaded only where it
// has something to do (layouts/_partials/needs-script.html).
import { enhanceGallery } from "./gallery-core";
import { arrowKeys, follow } from "./keys";

for (const gallery of document.querySelectorAll<HTMLElement>("[data-gallery]")) {
  const track = gallery.querySelector<HTMLElement>(".gallery-track");
  if (!track) continue;
  // Past the last photo, on to the older post; before the first, the newer one.
  enhanceGallery(gallery, { track, arrow: ".gallery-arrow", pastEnd: (forward) => follow(forward ? "ArrowRight" : "ArrowLeft") });
}
arrowKeys();
