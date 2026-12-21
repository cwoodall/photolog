// One photo at a time: arrows and arrow keys scroll a snapping strip in place.
// Shared by the site (gallery.ts) and photopost's preview page, which imports
// this file directly. The markup works without it: the strip swipes, and the
// arrows are links to each slide; this only stops the page jumping and adds
// the keyboard.

export interface GalleryParts {
  /** The scrolling strip; its children are the slides. */
  track: HTMLElement;
  /** Selector for the previous/next links inside the gallery (".next" marks forward). */
  arrow: string;
  /**
   * An arrow key past the first or last photo: return true if it was dealt
   * with (the site goes on to the next post); otherwise the gallery wraps.
   */
  pastEnd?: (forward: boolean) => boolean;
}

export function enhanceGallery(gallery: HTMLElement, { track, arrow, pastEnd }: GalleryParts): void {
  const count = track.children.length;
  if (count < 2) return;
  // While a smooth scroll is under way, the slide it is heading for counts as
  // current, so quick repeated presses each move one more photo.
  let target: number | null = null;
  let settle: ReturnType<typeof setTimeout> | undefined;
  const current = (): number => target ?? Math.round(track.scrollLeft / track.clientWidth);
  const show = (i: number): void => {
    target = (i + count) % count;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: target * track.clientWidth, behavior: still ? "auto" : "smooth" });
    clearTimeout(settle);
    settle = setTimeout(() => (target = null), 800); // where scrollend is missing
  };
  track.addEventListener("scrollend", () => {
    clearTimeout(settle);
    target = null;
  });

  gallery.addEventListener("click", (event) => {
    const link = (event.target as Element | null)?.closest(arrow);
    if (!link) return;
    event.preventDefault();
    show(current() + (link.classList.contains("next") ? 1 : -1));
  });

  // Arrow keys anywhere on the page, unless someone is typing or the gallery
  // is hidden (photopost hides it when a triptych is chosen).
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if ((event.target as Element | null)?.closest("input, textarea, select, [contenteditable]")) return;
    if (gallery.offsetParent === null) return;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = current() + step;
    if ((next < 0 || next >= count) && pastEnd?.(step > 0)) return;
    show(next);
  });
}
