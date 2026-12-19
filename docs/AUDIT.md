# Unused and unnecessary files: audit

Audited 2026-12-18 on `main` at `87228f0` (129 tracked files), for issue #86. This replaces the audit of 2026-12-15, which predated `manual/`, `docs/Takure-features.csv`, `assets/manual-button.svg`, `tools/boil.py` and `tools/brushes.py`. The cleanup it led to is on branch `cleanup-86`.

## Summary

- **Every file the apps and the manual load is in use.** There are no orphaned scripts, stylesheets, icons or screenshots.
- **One file was deleted:** `draw.png`, a test screenshot that `tools/func.py` writes on every run. It is now in `.gitignore`.
- **Small dead code was removed** (listed below).
- **Follow-up:** the notes, this file and `Takure-features.csv` were then moved to `docs/`, and the three button SVGs to `assets/`. The paths in this report use the new locations.
- **The six dev scripts that only ran from `/home/claude/t/` now run from any folder.**
- **Left for you to decide:** `docs/Takure-features.csv` (kept, nothing loads it) and this file.
- No package manifest, build step, third-party code or unused dependency exists.

## Entry points

| Entry point | Loads |
|---|---|
| `index.html` | `manifest.webmanifest`, `pwa.js`, `icons/apple-touch-icon.png` |
| `takure-animate.html` | the above, `takure-core.css`, `brushes/brushes.js`, `takure-core.js`, its inline script |
| `takure-movie-maker.html` | the same as Animate, without `brushes/brushes.js` |
| `pwa.js` | registers `sw.js` (http and https only) |
| `sw.js` | pre-caches the list in `FILES` |
| `manifest.webmanifest` | `icons/icon-192.png`, `icon-512.png`, `maskable-512.png`, both app pages |
| `manual/index.html` | `css/guide.css`, 24 scripts in `content/`, 3 in `js/`, `../icons/icon-192.png`; the screenshots and video in `assets/` are named in `content/` and `js/` |
| `README.md` (on GitHub) | `assets/takure-button.svg`, `assets/takure-donate.svg`, `assets/takure-paypal.svg`, `assets/manual-button.svg`, `LICENSE` |

The only "routes" are these pages. Nothing is loaded dynamically except through the places in the table (no injected scripts; the only `fetch` is the service worker's).

## 1. Files

### Deleted

| File | Why |
|---|---|
| `draw.png` (63 KB) | `tools/func.py` writes it; nothing reads it. Tracking it made every test run change a tracked file. `CLAUDE.md` no longer tells you to restore it. |

### Kept, needs your decision

| File | Note |
|---|---|
| `docs/Takure-features.csv` | No file references it. It is a reference list of every tool and feature, so it is kept and now listed in `docs/Takure.md` and the README. Delete it if you do not use it. |
| `docs/AUDIT.md` | Report only. Delete it once you have read it, if you like. |

### In use: keep

| File | Why it stays |
|---|---|
| `index.html`, `takure-animate.html`, `takure-movie-maker.html` | The three app pages |
| `takure-core.js`, `takure-core.css` | Shared by both apps |
| `brushes/brushes.js` | Holds an empty list, so it looks removable. It is loaded by Animate, read and rewritten by the Brush folder feature, and listed in `sw.js`. |
| `manifest.webmanifest`, `pwa.js`, `sw.js` | Installable app and offline use |
| `icons/` (4 files) | Manifest, pages, `sw.js`, and `manual/index.html` (`icon-192.png`) |
| `manual/` (all 28 scripts and styles, 63 screenshots, the video and its poster) | Loaded by `manual/index.html` or named in its scripts. It is not in `sw.js` and does not need to be. |
| `assets/takure-button.svg`, `assets/takure-donate.svg`, `assets/takure-paypal.svg`, `assets/manual-button.svg` | Only `README.md` uses them |
| `LICENSE`, `README.md`, `CLAUDE.md` | Licence, project page, working rules |
| `docs/Takure.md`, `docs/Takure-Animate.md`, `docs/Takure-MovieMaker.md` | Developer notes, never loaded by the app |
| `tools/` (10 scripts) | Dev checks, all run clean; see section 3 |

**If you ever delete or rename a file listed in `sw.js`, update `FILES` and change `CACHE`.** One missing entry makes the whole offline install fail.

## 2. Unused code removed

| Where | Removed | Left in place on purpose |
|---|---|---|
| `takure-core.js` | `const Old={...}` (IndexedDB `callipeg`), never called | Data already in that database is not touched. |
| `takure-core.js` | Icons `xd`, `dup0`, `hup`, `hdn`, drawn by no button | The `hup` / `hdn` shortcuts and the "Duplicate empty" menu item (`data-m="dup0"`) are live. |
| `takure-animate.html` | `function vdEnd`, never called | |
| `takure-animate.html` | `hup:` and `hdn:` in the `act` map (no button has these actions) | Shortcuts use their own handlers in `takure-core.js`. |
| `takure-animate.html` | `trash`, `copy`, `dup0` branches in the layer row click handler (layer rows have no such buttons any more) | `delLayer` and `dupLayer`, which the Layer options menu uses. |
| `takure-core.css` | `.l2` in two selectors, and the `#bcur.dot` rule (class never added) | The rest of both selectors. |

Not changed, cosmetic only: local variables that are assigned and never read, and a ternary in `btn()` whose two branches are identical.

## 3. Dev scripts

- `cur.py`, `mv.py`, `play.py`, `typ.py`, `vec.py` and `vsel.py` opened `file:///home/claude/t/...` and failed from a clone. They now find the app files from their own location, like `func.py`.
- `play.py` reads the scene builder inside `typ.py`; keep the two together.
- `vec.py` and `vsel.py` are the only tests of vector drawing and the select / node tools.
- `cur.py` prints state and asserts nothing.
- `bench.py` printed `histMB: NaN` (history entries no longer hold a `j` string). It now prints `histN`, the number of history entries.

## 4. Looks unused, but is not

Do not remove these:

- **Scene editing code in the movie app.** About 50 names in `takure-core.js` are never reached from Movie Maker because only Animate uses them. `docs/Takure.md` says this is by design.
- **`MVS` in the core.** It looks unused in Animate but is a stub the movie app relies on.
- **Icon `boilhold`.** It is drawn through the `BOIL_BTN` list, not by name.
- **Icons in general.** They are looked up as `I[name]`, so searching for `I.name` misses most of them.
- **`apple-touch-icon.png`.** It is not in the manifest, but all three pages link it.

## 5. Notes that were out of date (fixed in `docs/Takure.md`)

- It said the core is "740 dense lines"; it is about 1,300.
- It said the app files have "no subfolder" and "at most 3 HTML files", and listed only `brushes/`, `icons/` and `tools/` as subfolders; `manual/` has its own `index.html`.
- `manual/`, `docs/Takure-features.csv` and `docs/AUDIT.md` were missing from the file table.

## How this was checked, and limits

- Searched every tracked file name across the repository, and followed every `<script>`, `<link>`, `<img>` and `<video>` reference in the three apps and the manual.
- Checked every `manual/` script, stylesheet, screenshot and video for a reference.
- Re-checked each dead-code item for callers (including the `act()` map and the shortcut table) before removing it.
- After the changes: `node --check` on every inline and external script, then `func.py`, `bench.py`, `vec.py`, `vsel.py`, `mv.py`, `cur.py`, `play.py` and `typ.py` ran clean (no page errors, undo and redo correct, `docBlob` equals `docJSON` in both apps).

Limits: the tests ran in headless Google Chrome, because Playwright's own Chromium could not be downloaded in the session, and not on a real touch device, Safari, Firefox or an installed copy. `boil.py` and `brushes.py` were not changed and not re-run. The CSS check finds class names that are never applied, not rules whose combination of classes can never match. Branches inside live functions were not checked exhaustively, so there may be a few more small leftovers.
