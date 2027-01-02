<!--
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/07/21 16:57:59.586825
+ Revised: 	2027/01/02 18:37:40.781746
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
[public/](public/) — `index.html`, `about/`, `licenses/`, `vitralis/`, `timtapper/`, `avalio-lite/`, `burnwarden/`, `deizar/`, `reixa/`, `renar/`, `bromar/`, `siltir/`,
`releases.js`/`releases.css` and a folder with only `releases/` for each app without a page of its own,
`app.css`, `common.css`/`common.js`, `icons/`. Repo-only files (this README,
`CHANGELOG.md`, `docs/`, the license text, ...) stay at the top level.
Pushes to `main` publish `public/` on GitHub:
[.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)
deploys GitHub Pages (breren.com; GitHub Pages' classic "deploy from a
branch" source can't serve an arbitrary folder like `public/`) when
`public/` changed. GitLab holds a copy of the code and runs nothing. Links between
the site's own pages are relative; tiles in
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
  (transliterated in ja and ko); timtapper, avalio lite, Burnwarden, Deizar,
  Reixa, Renar, Bromar and Siltir keep their Latin names everywhere, as the apps do.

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
| `icons/renar.svg` | renar-frontend `assets/renar-mark.svg`, with the app icon's ground behind it (`#17191a` dark, `#ffffff` light, as in its `branding-tools/gen_logo.py`): the bare mark takes the tile's tint |
| `icons/bromar.png` | bromar `assets/brand/bromar-256.png` (its SVG is 280 KB, too heavy for the portal) |
| `icons/clavren.svg` | clavren `docs/img/clavren-logo.svg` (Clavren Admin has the same one) |
| `icons/trebris.svg` | trebris `media/logo/trebris_logo.svg` |
| `icons/bounty-board.png` | bounty_board `docs/logo.png` |
| `icons/mkm-pocket.svg` | mkm-pocket `assets/mkm-pocket-icon.svg` |
| `icons/renar-admin.svg` | renar-admin `assets/renar-admin-icon.svg` |
| `icons/kartres.svg` | kartres-app `packaging/icons/logo.svg` |
| `icons/selkar.svg` | selkar-frontend `packaging/icons/icon.svg` |
| `icons/orin.png` | orin `assets/branding/orin-mascot.png`, made smaller to 192 px |
| `icons/siltir.svg` | siltir `assets/brand/siltir.svg` |
| `timtapper/screenshots/` | timtapper `tests/rendered_rust/baselines/android/`: same names, except that the `picker-*` pair comes from `picker-*-narrow.png` |
| `burnwarden/screenshots/` | burnwarden `crates/tools/ui-tests/baselines/`: `<name>-light-normal.png` and `<name>-dark-normal.png` as `<name>-light.png` and `<name>-dark.png` |
| `deizar/screenshots/` | not copied: taken from a debug build of deizar in its test mode, see below |
| `reixa/screenshots/` | reixa `target/pictures/light.png` and `dark.png`, which its tests draw, as `grids-light.png` and `grids-dark.png` |
| `renar/screenshots/` | not copied: taken from the web version, see below |
| `bromar/screenshots/` | not copied: drawn by bromar's `bromar-look`, see below |
| `siltir/screenshots/` | not copied: drawn by siltir's `siltir-look`, see below |

Screenshots come in `-light`/`-dark` pairs, except Renar's: signed in it is
dark, and its light look is part of Renar Premium, so its page shows the dark
pictures in both themes. The download buttons find
their file by its ending in the app's latest GitHub release
(`resolveLatestRelease` in `common.js`), so the endings in each page's
script must match the names the app publishes (e.g.
`-windows-x86_64-setup.exe`); check them when an app renames its files.

Every app page has the same order: "Open in browser" where there is one, the
downloads on one line, the licence key if the app needs one, "All releases"
with the version and the sources as their logos, the pictures, what the app
does (`.features`), and the practical details small in the footer
(`.fine-print`). That look is in [public/app.css](public/app.css); a page's own
`<style>` holds only what no other page has. The buttons are in `common.css`,
because the release notes use them too.

Apps that need a licence key have a small "Get a licence key" button (`.btn-key`,
`id="get-key"`, with Clavren's product code in `data-product`), and a sentence in
the footer that says so (`id="needs-key"`). `common.js` fills in both and the
address, the product's page on `clavren.breren.com`. The presentation
of an app (logo, pictures, text) lives here only; Clavren's page stays small.

Deizar's own baselines show a nearly empty board, so its three pairs were
taken from a debug `deizar.exe` whose window stays hidden:
`DEIZAR_CONFIG_DIR` points at a folder with a prepared `settings.toml`
(English, 24-hour clock) and
`DEIZAR_TEST_DRIVER="now=2026-05-14T18:45:00Z;zone=Europe/Madrid;region=ES"`
fixes the clock. The window is captured with `PrintWindow`: `board` at
960×348 with 18 places, `convert` (converter at 09:30, 12 places) and `search`
("new" typed) at 860×400. They show 0.1.0; in later versions the converter
takes three rows below 940 px.

Renar's pictures show 0.35.0. They are the released web version (`renar.app`) in
Chromium at 412×860 points and twice the pixels, dark, in Roboto as on Android,
saved as WebP. Every request it makes to `api.renar.app` is answered by
renar-backend's `renar-contract-server` on the same computer, filled with the
made-up account of renar-frontend's `tests/integration/test_visual_readme.py`,
so no real account is involved.

Bromar's and Siltir's pictures come from the tools that draw each game without
a window (`cargo run --release -p bromar-look -- <folder>` and
`cargo run --release -p siltir-look -- <plan.json>`, in their own repos), made
smaller to 1440×810 WebP. They show 0.1.0 and 0.1.1.

- Bromar's tool has no scene in both themes, so a pair shows two moments:
  `painted` is `Later-Many--Painted-Light` and `Marching-Painted-Dark`, `atlas`
  is `Later-More--OldAtlas-Light` and `Marching-OldAtlas-Dark`, `war-room` is
  `Treaties-WarRoom-Light` and `Later-Many--WarRoom-Dark` (this one in Galician).
- Siltir's use seed 2026, `"from_behind": true`, `"language": "en"`, and
  `"light": true` for the light one: `view` (`hour` 16, `at` [60, 40], `turn`
  300, `tilt` -4), `house` (`hour` 10, `house`, `tilt` -10), `cartoon` (the same
  with `"look": "cartoon"`) and `field` (`hour` 9, `at` [-30, 0], `field`,
  `tilt` -18).

## Release notes

`breren.com/<app>/releases/` shows every released version of an app, and
`breren.com/<app>/releases/#vX.Y.Z` opens one of them. The apps link there from
their About and updater screens, so these addresses must keep working. Before
the `#`, `?lang=gl` and `?theme=dark` open the page in the app's own language
and theme.

The pages hold no notes: [public/releases.js](public/releases.js) reads the
`CHANGELOG.md` on the default branch of the app's public repository when the page
opens, from GitHub, or from GitLab if GitHub doesn't answer. A new release
shows within about five minutes, which is how long GitHub keeps the file
cached. `[Unreleased]` is left out, and the notes stay in the language of
the changelog (English).

"All releases" on an app's own page (`breren.com/<app>/`) leads here.

Each version also has its own downloads, read from the list of releases on GitHub's
API, or GitLab's. `describeFile` and `chooseDownloads` in `releases.js` tell what each file is
by words in its name (`setup`, `portable`, `windows`, `.apk`, ...), leaving out
checksums, signatures, web builds and developer packages: check the page when
an app renames its files. A version that published no files shows none. If
neither list answers, a link to GitHub appears under the notes.

`<app>` is the app's public name. It differs from the repository's for
Renar (renar-frontend), Renar server (`renar-server`, renar-backend), Kartres
(kartres-app), Selkar (selkar-frontend), Bounty Board (`bounty-board`,
bounty_board) and Clavren Admin (`clavren-admin`, clavren-admin-app).

To add an app, copy `public/reixa/releases/index.html` to
`public/<app>/releases/index.html` and change the title, the icon, the name,
the link to the app's own page, and `data-repo` and `data-app` in `<body>`.
Its repository must be public on both forges and its changelog must follow
Keep a Changelog. A private repository gets no page.

## Changing a shared script or style

Cloudflare and browsers keep `.js` and `.css` files for four hours, while the
pages themselves change at once. After changing `common.js`, `common.css`,
`app.css`, `releases.js` or `releases.css`, raise the number in its `?v=N` on every page that
loads it, or new pages run with the old file.

## Page conventions

- Every page but the portal starts with `<a class="brand-home"
  id="brand-home" href="../"></a>`; `common.js` puts Breren's mark and
  name in it. Tyche, Life Path, Vitralis and the PBL page draw the same
  mark themselves: change them together. On every one the mark sits top
  left and the language and theme buttons top right, both in the same
  960 px column as the content, 24 px from the top; the mark is 34 px with
  BREREN under it, and nothing else (no second app logo or name) sits
  beside it.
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
