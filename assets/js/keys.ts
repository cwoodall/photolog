// The arrow keys follow the page's links marked data-key="ArrowLeft" or
// "ArrowRight": newer and older posts, or pages of the grid.

const typing = (el: EventTarget | null) =>
  (el as Element | null)?.closest?.("input, textarea, select, [contenteditable]") != null;

/** Go where the link for this key points; false if the page has none. */
export function follow(key: "ArrowLeft" | "ArrowRight"): boolean {
  const link = document.querySelector<HTMLAnchorElement>(`a[data-key="${key}"]`);
  if (!link) return false;
  location.assign(link.href);
  return true;
}

export function arrowKeys(): void {
  document.addEventListener("keydown", (event) => {
    // A gallery handles the keys first (it is set up first) and passes them on at its ends.
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (typing(event.target)) return;
    if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && follow(event.key)) event.preventDefault();
  });
}
