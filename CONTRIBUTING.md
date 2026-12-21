<!--
+ Authors: 	Ran# <ran.hash@proton.me>
+ Created: 	2026/07/21 16:57:59.741855
+ Revised: 	2026/12/21 12:01:56.550078
-->

Thank you for your interest in contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)
- [Submitting Changes](#submitting-changes)
- [Checking a Change](#checking-a-change)
- [Releasing](#releasing)
- [Backlog](#backlog)
- [Commit Style](#commit-style)
- [License](#license)

---

## Code of Conduct

Be respectful. No harassment, discrimination, or bad-faith participation
will be tolerated.

---

## Reporting Bugs

Open an issue with:

- A clear, descriptive title
- Steps to reproduce
- Expected vs. actual behavior
- Your environment (OS, versions, etc.)

---

## Suggesting Features

Open an issue with:

- The problem you're trying to solve
- Your proposed solution
- Any alternatives you considered

---

## Submitting Changes

1. Fork the repository
2. Branch from `main`
3. Make your change
4. Commit following the [Commit Style](#commit-style) below
5. Open a pull request against `main`
6. Describe why the change is needed, not just what it does

Keep one concern per pull request. In the same commit as the change:

- add a line to `CHANGELOG.md` under `[Unreleased]`;
- give every user-facing text a translation in all 25 languages (each
  page's `STRINGS`, `COMMON_STRINGS` in `public/common.js`, and
  `public/translations.toml` for tiles), so no language falls back.

---

## Checking a Change

There is no automated test suite. Serve `public/` with any static file
server (e.g. `python -m http.server -d public`) and look at each page you
touched, plus every page if you changed `common.js` or `common.css`:

- in light and dark, and in a right-to-left language (Arabic), at 390 px wide:
  no sideways scrolling, and `<html>` has the right `lang` and `dir`;
- with the browser console open: no errors or warnings;
- the language menu by keyboard (arrows, Home, End, Escape);
- with "reduce motion" turned on, if you touched a logo.

---

## Releasing

The site goes live on every push to `main`, so a release is a marked
version, not a deploy. There is no version file: the version is the newest
one in `CHANGELOG.md` and its `vX.Y.Z` git tag (the first is v1.0.0).

1. Move `[Unreleased]` in `CHANGELOG.md` under `## [X.Y.Z] - date`, commit,
   tag `vX.Y.Z` (annotated) and push both to GitHub, GitLab and Codeberg.
2. Build the asset and its BLAKE3 checksum:

   ```sh
   git archive --format=zip -o breren-X.Y.Z-site.zip vX.Y.Z:public
   b3sum breren-X.Y.Z-site.zip > breren-X.Y.Z-site.zip.b3
   ```

3. Create the release on all three forges with both files and that version's
   changelog section as the notes.
4. If `public/` changed, run `sh tools/publish-codeberg-pages.sh`.

There is no `.minisig` signature: the site has no updater to check one, and
no release signing key.

---

## Backlog

Planned work lives in [TODO.md](TODO.md): one self-contained item per change,
in priority order (the first item is the next one to do).

---

## Commit Style

Titles use a bracketed tag followed by a short imperative summary; bodies
follow [Conventional Commits](https://www.conventionalcommits.org/).

| Bracket | Meaning |
|---------|---------|
| `[A]`   | Add — new feature or file |
| `[R]`   | Remove |
| `[F]`   | Fix |
| `[U]`   | Update — change to existing behavior |
| `[D]`   | Docs |
| `[C]`   | Chore |

Rules:

- Title is lowercase and imperative (`add x`, not `added x` or `Added X`)
- Body explains why, not just what
- No `Co-Authored-By` trailers

---

## License

This project is licensed under the PayBack License (PBL):

- Free for personal and non-commercial use
- Commercial use requires a revenue share
- Contributing does not transfer copyright
- Non-trivial contributions may entitle a revenue share, pending a
  CONTRIBUTORS listing and quorum vote
