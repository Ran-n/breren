<!--
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/07/21 16:57:59.586825
+ Revised: 	2026/12/21 02:20:59.732634
-->

# Breren

**"A foundation that carries what matters forward."**

Breren builds digital tools around the preservation, creation, and
extension of human capability through software.

## Link dashboard

This repo is published as breren.com, a small link dashboard (in the
style of Heimdall/Homer). Edit [links.toml](public/links.toml) to add,
remove, or reorder tiles — `index.html` reads it at load time, so no
other file needs to change.

## Repo layout

Everything actually served at breren.com lives under
[public/](public/) — `index.html`, `about/`, `licenses/`, `vitralis/`, `timtapper/`, `avalio-lite/`,
`common.css`/`common.js`, `icons/`. Repo-only files (this README,
`CHANGELOG.md`, `docs/`, the license text, ...) stay at the top level.
Pushes to `main` publish `public/` on each forge (GitHub and Codeberg
only when `public/` changed, GitLab on every push):
[.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)
deploys GitHub Pages (breren.com; GitHub Pages' classic "deploy from a
branch" source can't serve an arbitrary folder like `public/`),
[.gitlab-ci.yml](.gitlab-ci.yml) deploys GitLab Pages, and
[.forgejo/workflows/deploy-pages.yml](.forgejo/workflows/deploy-pages.yml)
copies it to Codeberg's `pages` branch. Links between the site's own
pages are relative, so the mirrors' project-path URLs work too; tiles in
`links.toml` point at the canonical `https://` addresses.

- **Theme** — light/dark toggle in the top-right corner (Gruvbox
  palette); follows the system preference until you override it, then
  remembers your choice.
- **Language** — a flag + name dropdown covering the most-spoken
  languages worldwide, plus Galego (first/fallback default) and
  Esperanto. Detects the browser's language on first visit, falling back
  to Galego; the switcher remembers an explicit choice afterwards. RTL
  languages (Arabic, Urdu, Persian) flip the page direction
  automatically. The language list (`LANGUAGES`) and the strings every
  page shares (`COMMON_STRINGS`) live in
  [public/common.js](public/common.js); each page keeps its own `STRINGS`.
  To add a language, add it (with its flag SVG constant) to `LANGUAGES`,
  then to `COMMON_STRINGS`, every
  page's `STRINGS` and `public/translations.toml`.
- **Tile translations** — optional, per-language, in
  [public/translations.toml](public/translations.toml), kept separate so `links.toml`
  stays uncluttered. Give a category/item an `id` in `links.toml`, then
  add a matching `[id]` table in `translations.toml` with
  `name_<code>` / `description_<code>` fields (e.g. `name_es = "..."`).
  Missing translations fall back to the plain `name`/`description` in
  `links.toml`. There's no runtime translation — when adding a new tile,
  ask for it to be translated and the fields get filled in directly.
  Tyche, Vitralis and Life Path stay as they are in Latin-script
  languages. In other scripts Tyche and Vitralis are transliterated
  (`name_ru`, `name_zh`, ...) and Life Path is translated by meaning
  (transliterated in ja and ko); timtapper and avalio lite keep their
  Latin names everywhere, as the apps do.

## Docs

- [docs/naming.md](docs/naming.md) — the name's etymology and philosophy
  (Proto-Indo-European *bher-*, Proto-Celtic *brigā*)
- [docs/brand-facts.md](docs/brand-facts.md) — established facts: domain
  and subdomain scheme (e-mail addresses included), package namespace

## License

[PayBack License (PBL)](LICENSE)
