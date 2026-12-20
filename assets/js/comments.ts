// Load giscus only after the reader clicks "Show comments"
// (layouts/_partials/comments.html). Built by Hugo's js.Build.

for (const button of document.querySelectorAll<HTMLButtonElement>("button[data-giscus]")) {
  button.addEventListener(
    "click",
    () => {
      const d = button.dataset;
      const attrs: Record<string, string> = {
        src: "https://giscus.app/client.js",
        "data-repo": d.repo ?? "",
        "data-repo-id": d.repoId ?? "",
        "data-category": d.category ?? "",
        "data-category-id": d.categoryId ?? "",
        "data-mapping": "specific",
        "data-term": d.term ?? "",
        "data-strict": "1",
        "data-reactions-enabled": "1",
        "data-emit-metadata": "0",
        "data-input-position": "top",
        "data-theme": "light",
        "data-lang": "en",
        "data-loading": "lazy",
        crossorigin: "anonymous",
      };
      const script = document.createElement("script");
      for (const [k, v] of Object.entries(attrs)) script.setAttribute(k, v);
      script.async = true;
      const section = button.closest(".comments");
      section?.querySelector(".comments-note")?.remove();
      button.remove();
      section?.appendChild(script);
    },
    { once: true },
  );
}
