<!--
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/07/21 16:57:59.658784
+ Revised: 	2027/01/02 18:37:40.657299
-->

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Added an "Open in browser" button to Renar's page, which opens the web version
  at `renar.app`, translated for every supported locale. Renar's portal tile
  names the browser beside Android and Windows too.

- Added a Deizar portal tile and a download page at `breren.com/deizar/`
  ([public/deizar/index.html](public/deizar/index.html)): Windows installer
  and portable buttons resolved to the latest release, notes on the app's
  languages, what it needs and the SmartScreen warning, source links, and
  light/dark screenshots of the board, the time converter and the search,
  translated for every supported locale.

- Added a Reixa portal tile and a page at `breren.com/reixa/`
  ([public/reixa/index.html](public/reixa/index.html)): what the app does,
  its animated logo, a light/dark screenshot, Windows installer and portable
  buttons resolved to the latest release, what it needs and the SmartScreen
  warning, and source links, translated for every supported locale.

- Added a Renar portal tile and a download page at `breren.com/renar/`
  ([public/renar/index.html](public/renar/index.html)): Android and Windows
  buttons resolved to the latest release, a pre-release note, what the app
  needs, the Play Protect and SmartScreen warnings, source links and four
  screenshots, translated for every supported locale.

- Added Bromar and Siltir portal tiles and download pages at
  `breren.com/bromar/` ([public/bromar/index.html](public/bromar/index.html))
  and `breren.com/siltir/` ([public/siltir/index.html](public/siltir/index.html)):
  Windows installer and portable buttons resolved to the latest release, how
  each game plays, the
  SmartScreen warning, source links and light/dark screenshots, translated for
  every supported locale.

- Added a "Get a licence key" button to the avalio lite and Reixa pages, in
  every supported locale: it opens the app's own page on Clavren, where a key
  is requested. The label and the address live once, in `common.js`.

- Added release-notes pages at `breren.com/<app>/releases/`, with
  `#vX.Y.Z` for one version, for timtapper, avalio lite, Burnwarden, Deizar,
  Reixa, Renar, Renar admin, Renar server, Bromar, Siltir, Clavren, Clavren
  Admin, Trebris, Bounty Board, Vitralis, metadata, mkm pocket, Kartres, Orin
  and Selkar. They read each app's public changelog when they open
  ([public/releases.js](public/releases.js)), so a
  new release shows by itself, and leave out empty headings; translated for every supported locale, except
  the notes themselves.

### Changed

- Changed Renar's pictures to the released app, version 0.35.0. They still showed
  the app before it was rewritten.

- Changed "All releases" on the timtapper, avalio lite, Burnwarden, Deizar,
  Reixa, Renar, Bromar and Siltir pages to lead to the app's own release-notes
  page instead of GitHub. There, every version has its own downloads: Windows
  installer and portable, Android, macOS and Linux, whichever it published.

- Changed the app pages to one shared look ([public/app.css](public/app.css)):
  every download on one line, the sources as logos beside the version, what
  the app does under the pictures, and the practical details small in the
  footer instead of in a box. "Open in browser" comes first on timtapper's.

- Changed the "Get a licence key" button to a small one with a key icon, on its
  own line under the downloads.

- Changed Renar's Windows button to download the installer, with the portable
  version on a button of its own.

- Changed the Bromar and Siltir pages to say that the game needs a licence
  key, with the button to get one, now that their released versions ask for it.

- Changed the addresses of the shared scripts and styles to carry a version
  number, so an update isn't held back for hours by caches.

### Fixed

- Fixed Renar's Windows button, which led to the list of releases instead of
  the file, because Renar's portable zip has a new name.

- Fixed download buttons that led to GitHub's list of releases when GitHub
  refused a visitor's request: the list of files then comes from GitLab.

- Fixed the Renar icon, which showed the bare spiral on the tile's green tint:
  it now has the app icon's own ground, near-black in dark and white in light.

- Fixed the Reixa page's dark screenshot, which showed a few buttons in the
  light look because the picture was drawn mid-fade.

- Fixed site deploys that failed when GitHub hadn't listed the uploaded
  files yet: the workflow now tries again after 10 and 60 seconds
  ([deploy-pages.yml](.github/workflows/deploy-pages.yml)). Its actions
  moved to their current versions, off the deprecated Node.js 20.

### Removed

- Removed Codeberg: the app pages no longer link to it, and the site is no
  longer copied there (`tools/publish-codeberg-pages.sh`). The code and
  releases are on GitHub and GitLab.

- Removed the GitLab Pages copy of the site; GitHub Pages publishes it.

## [1.1.0] - 2026-12-22

### Added

- Burnwarden portal tile in [public/links.toml](public/links.toml), leading
  to a new download page at `breren.com/burnwarden/`
  ([public/burnwarden/index.html](public/burnwarden/index.html)): Windows
  installer and portable buttons resolved to the latest release, notes on
  the app's languages, what it needs (a Claude plan and Claude Code signed
  in), that it is independent of Anthropic and the SmartScreen warning,
  source links, and light/dark screenshots of its five screens. New icon
  ([public/icons/burnwarden.svg](public/icons/burnwarden.svg)) and
  translations for every supported locale.

- README: where each app's icon and screenshots are copied from, and the
  conventions pages follow. CONTRIBUTING: how to check a change and how to
  release.

### Changed

- The "← Back to Breren" links at the top and bottom of the app pages
  (about, timtapper, avalio lite, Burnwarden) became one way home, top
  left: Breren's mark with BREREN under it, as on Life Path. It grows a
  little and lights up on hover, and its label stays translated
  (`applyBrandHome` in `common.js`). The footers keep the licence link.

- The download buttons prefer release files named after the app's repo,
  so files a release still carries under an app's former name (such as
  Burnwarden's `claudemeter-…` copies) are never picked.

- Codeberg Pages is published from `tools/publish-codeberg-pages.sh` on
  each push that changes `public/`, instead of a Forgejo Actions workflow
  Codeberg never ran (every run since July waited and was cancelled, so
  the Codeberg copy of the site was stale); Codeberg Actions are off.

## [1.0.0] - 2026-12-21

### Added

- [TODO.md](TODO.md) backlog, linked from
  [CONTRIBUTING.md](CONTRIBUTING.md), starting with telling avalio lite
  visitors how to get a licence key once that route is decided.

- avalio lite portal tile in [public/links.toml](public/links.toml), leading
  to a new download page at `breren.com/avalio-lite/`
  ([public/avalio-lite/index.html](public/avalio-lite/index.html)): a
  Windows installer button and a secondary portable-version button, both
  resolved to the latest GitHub release's `-windows-x86_64-setup.exe`/`-portable.exe`
  assets at load time (falling back to the releases page), a notes box on
  the app's languages, the licence key it needs and the SmartScreen
  warning, source
  links for GitHub/GitLab/Codeberg, and screenshots in the app's light and
  dark themes that follow the page's theme. New icon
  ([public/icons/avalio-lite.svg](public/icons/avalio-lite.svg)) and
  translations for every supported locale in the page and
  [public/translations.toml](public/translations.toml).

- timtapper portal tile in [public/links.toml](public/links.toml), leading
  to a new download page at `breren.com/timtapper/`
  ([public/timtapper/index.html](public/timtapper/index.html)): Android
  (universal APK) and Windows download buttons resolved to the latest
  GitHub release's assets at load time (falling back to the releases page),
  an "Open in browser" button to the web build that hands off the
  visitor's lang/theme via `?lang=&theme=` like the breren.com-family
  tiles, source links for GitHub/GitLab/Codeberg and app screenshots. New
  icon ([public/icons/timtapper.svg](public/icons/timtapper.svg)) and
  translations for every supported locale in the page and
  [public/translations.toml](public/translations.toml).

- Life Path portal tile in [public/links.toml](public/links.toml), linking
  to the already-live `life-path.breren.com` numerology calculator, with
  a new astrolabe-dial icon ([public/icons/life-path.svg](public/icons/life-path.svg))
  and translations for every supported locale in
  [public/translations.toml](public/translations.toml).

- [public/index.html](public/index.html): portal tiles linking to a
  breren.com-family subdomain (`life-path.breren.com`,
  `tyche.breren.com`, ...) now hand off the visitor's current
  language/theme via `?lang=&theme=` query params, since a plain
  top-level navigation to a different origin can't carry a
  postMessage the way the vitralis/licenses iframes do. Mirrors
  `BrerenCommon.applyIncomingPreset()`, which already reads those same
  params back on the way here. These tiles open in the current tab
  (no `target="_blank"`) despite being a different origin, since
  they're still part of the breren.com family rather than a truly
  external site.

- GitLab Pages deployment via [.gitlab-ci.yml](.gitlab-ci.yml) (`pages`
  job, publishes `public/` on `main`) and a Codeberg Pages `pages`
  branch (a Forgejo Actions job copies `public/` onto an orphan `pages`
  branch on every push to `main` that changes `public/`) — `public/` was previously only actually served live via
  GitHub Pages, with GitLab/Codeberg holding mirrored source only.

- `about/index.html` — the mark card shows the static mark at rest on
  both a fixed light and a fixed dark ground side by side, each larger
  (176px) and forced to that ground's colors regardless of the page's
  own theme toggle or the OS preference. Click either to replay the
  draw-in reveal; double-click to spin it once — `breren-logo-spin.svg`'s
  four independently-timed pieces (16s/8s/4s/8s) are forced to complete
  an integer number of their own revolutions in the same 16s window (LCM
  of their periods), so the whole composite mark lands back at its exact
  starting rotation and settles on the plain static mark instead of
  looping forever or stopping mid-turn. Each lockup renders into its own
  shadow root so the two copies' CSS classes and `@keyframes` (identical
  between the two, since they're fetches of the same source files) can't
  collide and steal each other's in-flight animation. Captions
  translated across all 25 supported languages.
- `about/index.html` — the full *bher-*/*brigā* naming story integrated
  directly into the "The name" card (etymology pairs for each root, the
  BRE-/-REN combination, and an aside on why an existing Celtic name
  like Lugus or Briga wasn't used) and an oral-to-digital contrast added
  to the philosophy card, translated across all 25 supported languages.
  Replaces the external link to `docs/naming.md` on GitHub.
- `about/index.html` — a "Palette" card between the mark and philosophy
  sections, with light/dark swatch pairs for the mark's own outer/
  middle/inner rampart and hut tones (the established values already
  in `icons/breren-logo.svg`, not the site's Gruvbox interface theme —
  a separate, fixed brand identity), translated across all 25
  supported languages.
- `about/index.html` — dedicated "About Breren" page at
  `breren.com/about`: the *bher-*/*brigā* naming story, a card on the
  castro mark's *brigā* symbolism, and a short philosophy statement,
  translated across all 25 supported languages. Linked from a
  plain-text "About Breren" line in the home page's footer.
- `common.css`, `common.js` — palette, page shell, and the language
  picker/theme toggle toolbar factored out of `index.html` so `about/`
  can share the same look and behavior instead of duplicating it.
- `licenses/index.html` — redirects `breren.com/licenses` to
  `breren.com/licenses/pbl` (meta-refresh + JS, with a plain link
  fallback), so the bare `/licenses` path resolves instead of 404ing.
- A footer with a link to the PayBack License (PBL) 2.0, shown at the
  bottom of the page.
- `licenses/pbl/index.html` — full-viewport iframe wrapper so
  `breren.com/licenses/pbl` shows the license version-history page
  (`ran-n.github.io/doc`) while keeping the `breren.com` URL and
  opening in the same tab, without needing a reverse proxy; hands off
  the visitor's current `breren-lang`/`breren-theme` to the iframe on
  load, matching the Vitralis tile's pattern.
- Vitralis tile — persistent screen overlay for drawing annotations over
  a live desktop; linked to `breren.com/vitralis`, with translations
  across all 25 supported languages.
- `vitralis/index.html` — full-viewport iframe wrapper so
  `breren.com/vitralis` loads the Vitralis site while keeping the
  `breren.com` URL, without needing a reverse proxy; it also
  `postMessage`s the visitor's current `breren-lang`/`breren-theme` to
  the iframe once it loads, so Vitralis opens matching breren's
  language and light/dark mode.
- `icons/breren.ico` — multi-resolution favicon, wired up as an
  `alternate icon` alongside the existing SVG icon for browsers that
  don't support SVG favicons.
- `icons/breren-keepassxc.ico`, `icons/breren-keepassxc.png` — KeePassXC
  entry icon variants of the mark.
- `icons/breren-square.svg`, `icons/breren-square-simple.svg` — square
  crop variants of the mark for use where a square aspect is required.

- `icons/breren-logo-spin.svg` — standalone spinning variant of the
  breren mark for use as a loading indicator: the three ramparts
  rotate in place (alternating direction, doubling speed inward), the
  outer huts orbit the fixed center hut, with light-catching gradients
  and a scale/fade entrance (the drop shadow it first had was dropped).

- Tile icons can now be an image path (svg/png/jpg/webp/gif) instead of
  only an emoji glyph; the renderer swaps in an `<img>` when `icon`
  looks like an image file.

- Optional per-language tile/category translations, keyed by a new
  `id` field on categories/items and stored in `translations.toml`
  (`name_<code>` / `description_<code>`), falling back to the plain
  `name`/`description` in `links.toml` when a language isn't provided.
  Keeps `links.toml` itself free of translation clutter.
- Filled in the example tile's translations for all 25 supported
  languages.

- Light/dark theme toggle (Gruvbox palette), persisted per visitor.
- Localization expanded to 25 languages: the most-spoken languages
  worldwide plus Galego (fallback default) and Esperanto. Replaced the
  button row with a flag + name dropdown; browser-language detection;
  automatic RTL layout for Arabic/Urdu/Persian.
- `index.html` + `links.toml` — a static, GitHub Pages-published link
  dashboard (Heimdall-style tiles). Editing `links.toml` alone updates the
  page; `.nojekyll` added so GitHub Pages serves it as-is.

- Repository scaffold: LICENSE, CHANGELOG, CONTRIBUTING, README, CONTRIBUTORS.
- `docs/naming.md` — name etymology and philosophy.
- `docs/brand-facts.md` — established facts (domain/subdomain scheme,
  package namespace).

### Changed

- timtapper brought up to date with its 2.4.0 release: the crowned-card
  champion logo replaces the old chart icon on the portal tile and the
  download page ([public/icons/timtapper.svg](public/icons/timtapper.svg),
  copied from the app's `packaging/icons/logo.svg`), the tile takes the
  app's blue `#1f7fd6`, "Open in browser" goes straight to
  `timtapper.breren.com`, the Windows button fetches the per-user installer
  (`-windows-x86_64-setup.exe`; the old `-windows-x64.zip` asset is gone),
  and the screenshots are the app's current ones, in light and dark,
  following the page's theme.
- timtapper's download page gains a portable Windows button
  (`-windows-x86_64-portable.exe`) next to the installer, like avalio lite's.
- Colours reach WCAG AA contrast: light-theme muted text `#665c54`
  (was `#7c6f64`, 3.6:1 on cards), light accent `#a63703` (was `#d65d0e`,
  3.4:1 under the download buttons' text), dark muted text `#bdae93`
  (was `#a89984`), timtapper's "Open in browser" blue `#1a70bf`; the
  selected language shows in bold body text with an accent bar instead of
  orange on a tinted background, and keyboard focus in the menu has an
  outline; avalio lite's button hints lost the transparency that dropped
  them under 4.5:1.
- The language picker follows the WAI-ARIA menu-button pattern: arrow
  keys, Home/End and Escape, focus moves into the menu when it opens, and
  it closes when focus leaves it.
- Shared page plumbing moved into `public/common.js`
  (`BrerenCommon.createPage`, `fetchWithTimeout`, `resolveLatestRelease`):
  every page had its own copy of the translator, language switching,
  back-button refresh and release lookup. The vitralis and licence wrapper
  pages reuse its language/theme detection instead of a copied list.
- Every fetch has a 10 s limit, body included, and checks the HTTP status; failures are
  logged instead of swallowed, and a failed logo fetch on the About page
  is tried again from the next click rather than cached.
- Links to the licence page are relative, so they also work on the
  GitLab and Codeberg Pages mirrors' project-path URLs.
- GitHub Pages workflow: actions pinned to commit hashes, and a new
  deploy waits for a running one instead of cancelling it.

- Enlarged the light/dark logo lockup frames on the About page
  (`public/about/index.html`) from 88px to 176px (140px as an
  intermediate step).

- Tiles pointing to a same-origin URL (e.g. the Vitralis tile, served
  from `breren.com/vitralis`) now open in the same tab instead of a
  new one (breren.com-family subdomains later joined them; other sites
  still open in a new tab).
- The home page's header mark now redraws its animation on click (inlined as SVG
  instead of an `<img>` so the animation can be restarted); it ignores
  further clicks until the redraw finishes.
- Tyche's tile now uses its actual app logo (`icons/tyche.svg`) instead
  of a placeholder dice emoji.
- Trimmed `docs/brand-facts.md` and `README.md` to keep the repo
  self-contained and product-agnostic: dropped implementation-level
  details and other-project references, keeping only facts about Breren
  itself.

### Removed

- The page footer ("Edit links.toml to change these tiles — no other
  file needs to change") — dropped its markup, styling, and all 25
  per-language strings.

### Fixed

- Codeberg Pages never updated: the deploy job's `mv public/* .` left
  `.nojekyll` behind, so `rmdir public` failed before the push.
- `<html lang>` now follows the chosen language on the home and About
  pages (it stayed `gl`), and the picker's label is right again after
  returning with the back button.
- The header logo follows the page's light/dark toggle instead of only
  the OS setting.
- Logo button labels ("Redraw the logo", "Go to the home page") are
  translated into all 25 languages instead of fixed English.
- avalio lite's download buttons fetch the `-windows-x86_64-` assets; the
  shorter suffixes also matched the old-named copies still in the release.
- The theme button's label follows a language change; the download pages'
  search description is translated; "protocelta" spelt right in gl/es.
- The language menu works with a mouse in Safari and macOS Firefox, where
  clicked buttons don't take focus.
- Reconstructed roots (*bher-*, *brigā*) show in italics on the About
  page, in italics with the leading asterisk kept, instead of plain text
  wrapped in asterisks.
- Tiles' `?theme=` hand-off follows a theme change made on the page;
  pages follow the OS light/dark setting live until a theme is picked, and
  scrollbars and form controls follow the picked theme.
- The About page's header logo is a real link home; the home page's logo
  only becomes a button once it has loaded; the spin does nothing (instead
  of blocking clicks for 16 s) under reduced motion.
- Translation slips: Korean particle spacing, German quotation marks and
  possessive, a Russian verb, Turkish vowel harmony, and an English full
  stop appended to every language's load-error message.
- Under reduced motion the logos are plain pictures, not buttons that do
  nothing; the About lockups are named by their ground ("Redraw the logo —
  Light"), and a slow double-click (up to 500 ms) spins instead of drawing.
- The language menu's trigger closes an open menu in Safari instead of
  reopening it.
- Galician and Korean wording slips on the About page.
- Closing the language menu from its button keeps keyboard focus on the
  button; the hand cursor only shows on logos that are working controls.
- Same-origin tiles (`breren.com/vitralis`) no longer get `?lang=&theme=`
  appended: they already share the visitor's settings.
- Docs: README's `translations.toml` link, where the language list lives,
  and which forges deploy; CONTRIBUTING names the changelog and
  translation rules.

- `public/about/index.html`: the header mark and the light/dark mark-card
  lockups each fetched the same three icon SVGs independently (once per
  lockup instance, plus once more for the header) — 7 network requests
  for 3 unique files, all issued with `cache: 'no-store'`, bypassing the
  browser's HTTP cache on every load. Added a memoized `fetchSvgText()`
  helper so each file is fetched once and shared, and dropped
  `no-store` from icon fetches in both `public/index.html` and
  `public/about/index.html` (the `links.toml`/`translations.toml`
  fetches keep it, since that content should always be fresh). Fixes
  slow first loads of the home and About pages.

- `public/about/index.html`: double-clicking either lockup to spin it
  replayed `breren-logo-spin.svg`'s `.enter` entrance animation (a 0.6s
  scale/fade-in meant for the mark's *first* reveal) from scratch every
  time, since the full SVG markup — including that class — gets
  re-inserted fresh on each spin. That read as a flick/pop before the
  rotation itself got going, on both the light and dark tile. The
  injected spin override now disables `.enter` and zeroes the
  rotations' matching 0.6s sync delay, so the spin starts immediately
  instead.

- `public/icons/breren-logo-spin.svg`: the drop shadow (`feDropShadow`)
  sat on the same group as the continuously-rotating pieces, which made
  the browser re-run the (largely software) filter pass every
  animation frame just to keep the shadow attached to the spin — that
  read as low-fps/janky. Chasing that through a static shadow duplicate
  and a hand-built shadow-only filter each fixed one artifact but
  surfaced another (a black smear where the duplicate wasn't covered by
  the animated foreground, a linearRGB color tint, an offset halo
  bleeding color into the gaps between ramparts) — removed the drop
  shadow entirely instead of continuing to chase filter edge cases.
  Each rampart's existing light-catching gradient already gives it
  depth without one, and with no filter anywhere in the file the spin
  is plain CSS transforms the whole way through, so it's
  GPU-composited and can't go janky either. Ramparts keep their
  original hand-drawn contour throughout.

- Moved everything actually served at breren.com (`index.html`,
  `about/`, `licenses/`, `vitralis/`, `common.css`/`common.js`,
  `icons/`, `links.toml`, `translations.toml`, `CNAME`, `.nojekyll`)
  under a new `public/` folder, leaving only repo-meta files (this
  changelog, `README.md`, `docs/`, the license text, ...) at the top
  level. GitHub Pages' classic branch-deploy source can only publish
  from `/` or `/docs`, not an arbitrary folder name, so
  `.github/workflows/deploy-pages.yml` now publishes `public/` on every
  push to `main` that changes it instead — the Pages source setting was switched from
  "deploy from a branch" to "GitHub Actions" to match. Public URLs
  (breren.com/about, breren.com/licenses/pbl, breren.com/vitralis)
  are unchanged.

- `icons/breren-logo-spin.svg` — reduced the drop-shadow's blur radius
  (`stdDeviation` 4 → 1.5) and filter region; at the mark's spinning
  size the wide, soft shadow read as smudging on the strokes, most
  visible on the dark-ground gradient variant where its already-narrow
  tonal range gave the blur little contrast to work against.
- `index.html`, `about/index.html` — the `color-scheme` meta tag alone
  didn't stop the white flash on navigation/reload, since it only
  helps once the browser has actually painted with an opinion about
  the page's theme; the real fix is an inline `<script>`+`<style>`
  pair at the very top of `<head>`, ahead of the external stylesheet,
  that reads `breren-theme`/`prefers-color-scheme` and paints the
  right background synchronously from the HTML itself — no network
  round-trip to `common.css` required before first paint.
- Language picker flags now render as inline SVGs instead of Unicode
  regional-indicator emoji, which several platforms/fonts (notably
  Windows) fail to compose into flag glyphs.
