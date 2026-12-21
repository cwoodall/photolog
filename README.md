# Photos

A photo blog built with [Hugo](https://gohugo.io) and deployed to GitHub Pages by
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`.

Posts live in `content/photos/<date>-<slug>/` (an `index.md` plus no photo, one photo,
a triptych of three or a gallery of several) and are
normally added and removed by the photopost upload app rather than by hand.

- Feeds: `/index.xml` (everything) and `/tags/<tag>/index.xml` (one tag).
- Keys: ← goes to the newer post or page, → to the older one.
- Comments: giscus, off until `[params.giscus]` in `hugo.toml` is filled in.
- Local preview: `hugo server` (Hugo 0.158 or newer; CI uses 0.172.3).
- License: code MIT ([LICENSE](LICENSE)); photos and text CC BY-NC 4.0 ([LICENSE-CONTENT.md](LICENSE-CONTENT.md)); the self-hosted Inconsolata font SIL OFL 1.1 ([static/fonts/OFL.txt](static/fonts/OFL.txt)).
