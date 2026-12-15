# Unused and unnecessary files: audit

Audited 2026-12-15 on `main` at `349efd2` (29 tracked files). **Nothing has been deleted or changed**; this file is the only addition.

## Summary

- **Every file the apps load is in use.** There are no orphaned scripts, stylesheets or icons.
- **One file is safe to delete:** `draw.png`, a test screenshot that got committed.
- **Six dev scripts need your call.** They are undocumented and only run from a `/home/claude/t/` folder, but they work once the path is fixed.
- **Dead code is small:** an old storage object, one function, four icons, a few unreachable branches and two CSS selectors.
- **No unused dependencies or configs.** The project has no package manifest, build step or third-party code.

## Entry points

| Entry point | Loads |
|---|---|
| `index.html` | `manifest.webmanifest`, `pwa.js`, `icons/apple-touch-icon.png` |
| `takure-animate.html` | the above, `takure-core.css`, `brushes/brushes.js`, `takure-core.js`, its inline script |
| `takure-movie-maker.html` | the same as Animate, without `brushes/brushes.js` |
| `pwa.js` | registers `sw.js` (http and https only) |
| `sw.js` | pre-caches the list in `FILES` |
| `manifest.webmanifest` | `icons/icon-192.png`, `icon-512.png`, `maskable-512.png`, both app pages |
| `README.md` (on GitHub) | `takure-button.svg`, `takure-donate.svg`, `LICENSE` |

The only "routes" are these three pages.

## 1. Files

### Safe to delete

| File | Why it looks unused | Risks and dependencies |
|---|---|---|
| `draw.png` (63 KB) | `tools/func.py` writes this screenshot on every run. Nothing reads it, so each test run also dirties the working tree. | None. `func.py` recreates it, so also add `draw.png` to a `.gitignore` or have the script write to a temp folder. |

### Needs your decision

None of these are part of the app, and no app file refers to them. `README.md` and `Takure.md` document only `func.py` and `bench.py`. As committed, all six fail at once because they open `file:///home/claude/t/...`. With the path corrected in a scratch copy, all six ran without page errors.

| File | What it checks | Recommendation |
|---|---|---|
| `tools/vec.py` | Vector drawing, cutting eraser, shapes, file round trip | **Keep and fix the path.** The only test of these. |
| `tools/vsel.py` | Vector select, move, scale, rotate, copy, node tool | **Keep and fix the path.** The only test of these. |
| `tools/cur.py` | Cursor size setting. Prints state, asserts nothing. | Delete if you no longer work on that setting. |
| `tools/mv.py` | `docBlob` equals `docJSON`, in the movie app | Likely removable: `bench.py` checks the same function, though only in Animate. |
| `tools/play.py` | Playback buffering | Optional. It reads `tools/typ.py`, so keep or delete the two together. |
| `tools/typ.py` | Timeline, UI and render timings | Optional. Overlaps `bench.py`. `play.py` depends on it. |

### In use: keep

| File | Why it stays |
|---|---|
| `index.html`, `takure-animate.html`, `takure-movie-maker.html` | The three pages |
| `takure-core.js`, `takure-core.css` | Shared by both apps |
| `brushes/brushes.js` | Holds an empty list, so it looks removable. It is loaded by Animate, read and rewritten by the Brush folder feature, and listed in `sw.js`. |
| `manifest.webmanifest`, `pwa.js`, `sw.js` | Installable app and offline use |
| `icons/` (4 files) | Referenced by the manifest, the pages and `sw.js` |
| `takure-button.svg`, `takure-donate.svg` | Only `README.md` uses them |
| `LICENSE`, `README.md` | Licence and project page |
| `Takure.md`, `Takure-Animate.md`, `Takure-MovieMaker.md` | Developer notes, never loaded by the app |
| `tools/func.py`, `tools/bench.py` | Documented checks, both run clean |

**If you ever delete or rename a file listed in `sw.js`, update `FILES` and change `CACHE`.** One missing entry makes the whole offline install fail.

## 2. Unused code inside files

All of these are safe to remove. I removed them in a throwaway copy: `func.py`, `vec.py` and `vsel.py` passed, and screenshots of both apps in both themes were identical before and after.

| Where | Item | Why it is unused | Risk |
|---|---|---|---|
| `takure-core.js:43` | `const Old={...}` (IndexedDB `callipeg`) | Declared, never called | None. Removing it does not touch data in that database. |
| `takure-animate.html:634` | `function vdEnd` | Never called | None |
| `takure-core.js:26` | icon `xd` | No reference. `AUDIO.xd` is unrelated. | None |
| `takure-core.js:29` | icon `dup0` | No button draws it. The menu item `data-m="dup0"` is text only and **is live**. | Low: remove only the icon. |
| `takure-core.js:30` | icons `hup`, `hdn` | No button draws them | Low: the `hup` / `hdn` **shortcuts are live**. Remove only the icons. |
| `takure-animate.html:325` | `hup:` and `hdn:` in the button click map | No button has these actions. Shortcuts use their own handlers. | Low |
| `takure-animate.html:31` | `trash`, `copy`, `dup0` branches in the layer row click handler | Layer rows no longer have these buttons; the actions moved into Layer options | Low: keep `delLayer` and `dupLayer`, which the menu uses. |
| `takure-core.css:142, 235` | `.mh .l2` parts of two selectors | No element gets class `l2` | None, but edit the selectors; do not delete the whole rules. |
| `takure-core.css:177` | `#bcur.dot` rule | The class is no longer added | None |

Cosmetic only, not worth a change on their own: local variables that are assigned and never read (`takure-core.js` lines 447, 868, 1006, 1051, 1060, 1070; `takure-animate.html` lines 123, 329), and a ternary in `btn()` whose two branches are identical.

## 3. Looks unused, but is not

Do not remove these:

- **Scene editing code in the movie app.** About 50 names in `takure-core.js` are never reached from Movie Maker because only Animate uses them. `Takure.md` says this is by design.
- **`MVS` in the core.** It looks unused in Animate but is a stub the movie app relies on.
- **Icon `boilhold`.** It is drawn through the `BOIL_BTN` list, not by name.
- **Icons in general.** They are looked up as `I[name]`, so searching for `I.name` misses most of them.
- **`apple-touch-icon.png`.** It is not in the manifest, but all three pages link it.

## 4. Noticed along the way (not unused files)

- `tools/bench.py` reports `histMB: NaN`: it reads a history field that no longer exists.
- `Takure.md` says the core is "740 dense lines"; it is now about 1,180.
- `Takure.md` says both "all in one folder with no subfolder" and that `brushes/`, `icons/` and `tools/` are subfolders.

## How this was checked, and limits

- Searched every tracked file name across the repository, and recorded what each page requests when it opens from disk.
- Checked for dynamic loading: injected scripts, `fetch`, the service worker list, the manifest and the brush folder's file access.
- Ran ESLint over each app's combined script, then traced which top-level names are reachable.
- Checked object keys, icons, CSS classes, ids, variables and keyframes, and matched the shortcut table against its handlers (no gaps).
- Ran all eight scripts in `tools/`.

Limits: tests ran in headless Chromium only, not on a real touch device, Safari, Firefox or an installed copy. The CSS check finds class names that are never applied, not rules whose combination of classes can never match. Branches inside live functions were not checked exhaustively, so there may be a few more small leftovers.
