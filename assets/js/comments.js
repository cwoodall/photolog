// Load giscus only after the reader clicks "Show comments".
for (const button of document.querySelectorAll("button[data-giscus]")) {
  button.addEventListener("click", () => {
    const d = button.dataset;
    const script = document.createElement("script");
    const attrs = {
      src: "https://giscus.app/client.js",
      "data-repo": d.repo,
      "data-repo-id": d.repoId,
      "data-category": d.category,
      "data-category-id": d.categoryId,
      "data-mapping": "specific",
      "data-term": d.term,
      "data-strict": "1",
      "data-reactions-enabled": "1",
      "data-emit-metadata": "0",
      "data-input-position": "top",
      "data-theme": "preferred_color_scheme",
      "data-lang": "en",
      "data-loading": "lazy",
      crossorigin: "anonymous",
    };
    for (const [k, v] of Object.entries(attrs)) script.setAttribute(k, v);
    script.async = true;
    const section = button.closest(".comments");
    section.querySelector(".comments-note")?.remove();
    button.remove();
    section.appendChild(script);
  }, { once: true });
}
