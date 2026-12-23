<!--
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/07/21 16:57:59.586825
+ Revised: 	2026/12/23 21:50:20.721383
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
[public/](public/) — `index.html`, `about/`, `licenses/`, `vitralis/`, `timtapper/`, `avalio-lite/`, `burnwarden/`, `deizar/`, `reixa/`,
`common.css`/`common.js`, `icons/`. Repo-only files (this README,
`CHANGELOG.md`, `docs/`, the license text, ...) stay at the top level.
Pushes to `main` publish `public/` on GitHub and GitLab:
[.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)
deploys GitHub Pages (breren.com; GitHub Pages' classic "deploy from a
branch" source can't serve an arbitrary folder like `public/`) when
`public/` changed, and [.gitlab-ci.yml](.gitlab-ci.yml) deploys GitLab
Pages on every push. Codeberg has no CI for this repo (its hosted runners
never took its jobs), so each push that changes `public/` also runs
[tools/publish-codeberg-pages.sh](tools/publish-codeberg-pages.sh), which
writes `public/` to Codeberg's `pages` branch as one signed commit. Links between the site's own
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
  (transliterated in ja and ko); timtapper, avalio lite, Burnwarden, Deizar and
  Reixa keep their Latin names everywhere, as the apps do.

## Keeping an app's tile and page current

Icons and screenshots here are copies, so they go stale when the app
changes. After an app changes its logo, look or release files, compare
them with the app's repo:

| Here | Copied from |
|------|-------------|
| `icons/timtapper.svg` | timtapper `packaging/icons/logo.svg` |
| `icons/tyche.svg` | tyche `icon.svg` |
| `icons/vitralis.png` | vitralis `docs/assets/icon.png` |
| `icons/avalio-lite.svg` | avalio-lite `assets/logo.svg` |
| `icons/burnwarden.svg` | burnwarden `assets/icon/burnwarden.svg` |
| `icons/deizar.svg` | deizar `assets/logo.svg` |
| `icons/reixa.svg`, `icons/reixa-animated.svg` | reixa `assets/logo.svg`, `assets/logo-animated.svg` (the page shows the animated one) |
| `timtapper/screenshots/` | timtapper `tests/rendered_rust/baselines/android/`: same names, except that the `picker-*` pair comes from `picker-*-narrow.png` |
| `burnwarden/screenshots/` | burnwarden `crates/tools/ui-tests/baselines/`: `<name>-light-normal.png` and `<name>-dark-normal.png` as `<name>-light.png` and `<name>-dark.png` |
| `deizar/screenshots/` | not copied: taken from a debug build of deizar in its test mode, see below |
| `reixa/screenshots/` | reixa `target/pictures/light.png` and `dark.png`, which its tests draw, as `grids-light.png` and `grids-dark.png` |

Screenshots come in `-light`/`-dark` pairs. The download buttons find
their file by its ending in the app's latest GitHub release
(`resolveLatestRelease` in `common.js`), so the endings in each page's
script must match the names the app publishes (e.g.
`-windows-x86_64-setup.exe`); check them when an app renames its files.

Reixa has no release yet, so its page has a notice (`#status`) where the
download buttons go; [TODO.md](TODO.md) says how to swap them in.

Deizar's own baselines show a nearly empty board, so its three pairs were
taken from a debug `deizar.exe` whose window stays hidden:
`DEIZAR_CONFIG_DIR` points at a folder with a prepared `settings.toml`
(English, 24-hour clock) and
`DEIZAR_TEST_DRIVER="now=2026-05-14T18:45:00Z;zone=Europe/Madrid;region=ES"`
fixes the clock. The window is captured with `PrintWindow`: `board` at
960×348 with 18 places, `convert` (converter at 09:30, 12 places) and `search`
("new" typed) at 860×400; the converter's bar needs that width.

## Page conventions

- Every page but the portal starts with `<a class="brand-home"
  id="brand-home" href="../"></a>`; `common.js` puts Breren's mark and
  name in it. Tyche, Life Path, Vitralis and the PBL page draw the same
  mark themselves: change them together.
- A page with the toolbar starts from `BrerenCommon.createPage(STRINGS, hooks)`
  in `common.js`, which handles language, direction and theme. Load remote
  files with `fetchWithTimeout`, so a stalled request ends after 10 s.
- Text has a contrast of at least 4.5:1 (WCAG AA) in both themes.
- Under reduced motion the logos are plain pictures. Otherwise a click or
  the keyboard redraws them; the double-click spin is decoration and has no
  keyboard equivalent, on purpose.
- The SmartScreen note quotes Windows' own labels. Esperanto and Swahili
  keep them in English: Windows has no Esperanto interface, and the Swahili
  wording couldn't be confirmed.

## Docs

- [docs/naming.md](docs/naming.md) — the name's etymology and philosophy
  (Proto-Indo-European *bher-*, Proto-Celtic *brigā*)
- [docs/brand-facts.md](docs/brand-facts.md) — established facts: domain
  and subdomain scheme (e-mail addresses included), package namespace

## License

[PayBack License (PBL)](LICENSE)
