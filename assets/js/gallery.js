// Gallery: one photo at a time. The markup already works without this file
// (a sideways-scrolling strip with links to each slide); this makes the
// arrows scroll the strip in place, without moving the page, and adds the
// left and right arrow keys.
for (const gallery of document.querySelectorAll("[data-gallery]")) {
  const track = gallery.querySelector(".gallery-track");
  const slides = [...track.children];
  // While a smooth scroll is under way, the slide it is heading for counts as
  // current, so quick repeated presses each move one more photo.
  let target = null;
  let settle;
  const current = () => target ?? Math.round(track.scrollLeft / track.clientWidth);
  const show = (i) => {
    const n = slides.length;
    target = (i + n) % n;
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
    const arrow = event.target.closest(".gallery-arrow");
    if (!arrow) return;
    event.preventDefault();
    show(current() + (arrow.classList.contains("next") ? 1 : -1));
  });

  // Arrow keys anywhere on the page, unless someone is typing.
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.target.closest("input, textarea, select, [contenteditable]")) return;
    if (event.key === "ArrowRight") show(current() + 1);
    else if (event.key === "ArrowLeft") show(current() - 1);
    else return;
    event.preventDefault();
  });
}
