# Takure Paint — feature research (issue #124)

**Status: version 1 is built (issue #124).** `takure-paint.html` runs on the `takure-paint` branch; it is not merged to `main`. This file is both the app's notes (section 0) and the Procreate feature research it was built from (sections 1 to 5).

Goal from the issue: a painting app inspired by Procreate. **Takure Paint is a separate app.** It shares only the Takure look (section 2: icons, panels, theme) with Takure Animate and Takure Movie Maker. It takes no feature and no code from them (no brush engine, colour picker, selection or transform), so every feature below is specified from Procreate. **Procreate's animation features are left out.**

The "Procreate features" list comes from Procreate's own pages (sources at the end); the last paragraph of this file names the parts I did not read in detail and listed from the handbook's table of contents or from memory. "Browser notes" is my engineering judgement.

## 0. The app (notes for working on it)

Files (all in the repo root, none shared with the other apps; none uses `takure-core.*`):

| File | What it holds |
|---|---|
| `takure-paint.html`, `takure-paint.css` | Page shell (home / file management `#home` + `#grid`, workspace `#ws`, canvases `#cv` and `#ov`) and the stylesheet (Takure look: same theme variables, outline icons, rounded floating panels). |
| `takure-paint.js` | Utilities and icons, settings (`P.set`, `takure.paint.set`), IndexedDB storage (database `takure-paint`, store `art`), home (`gallery()`, `homeInit()`, `settingsDialog()`) and New canvas dialog, document model, compositing (`composeTo`, `layerImage`), view (pan / zoom / rotate, `s2d` / `d2s`), history (`hpush`, `hpx` for pixels, `sOp` for layer structure), layers panel and layer options, top bar, size / opacity sliders, pointer and touch gestures, keyboard. |
| `takure-paint-brush.js` | Colour maths and the five colour panels, palettes, brush library (17 starter brushes in `BUILT`), the stamp engine `Eng`, paint / smudge / erase tools (`mkPaintTool`), brush panel and Brush Studio (`SCHEMA`). |
| `takure-paint-tools.js` | Selection (`T.sel`), ColorDrop fill (`T.fill`, `fillAt`), eyedropper (`T.pick`), Transform (`T.xf`, `drawQuad`), drawing guides, symmetry and Drawing Assist (`drawGuide`, `symList`, `assistPt`), QuickShape (`quickShape`), text layers, reference window, crop / resize / flip canvas, the Actions and Adjustments menus. |
| `takure-paint-fx.js` | Adjustments and effects (`FX` table, `fxOpen`) and Liquify (`T.liq`). |
| `takure-paint-io.js` | Export (PNG, JPEG, PDF, PSD, `.tkpaint`) and import (images, `.tkpaint`, paste, drop). |
| `tools/paint.py` | Regression check, run like the other tools (`python3 tools/paint.py [screenshot folder]`). Covers strokes of all brushes, undo / redo, layers, mask and clipping, selection, transform, ColorDrop, eyedropper, QuickShape, every effect, Liquify, symmetry, text, canvas resize, five exports, save and reopen. |

Rules that matter when changing it:
- **Layers are full-size canvases** (`l.cv`, optional `l.mask`). Pixel edits go through `pixOp(fn)` or `hpx(target, beforeCopy, rect)` so they are undoable; layer list and property edits go through `sOp(fn)`. When one action makes two history entries, join them with `mergeTop(2)`.
- **Live edits** (a stroke, a transform, an effect preview) set `P.live={layer,onMask,direct,apply(ctx),modal?}`. `layerImage` draws the layer with `apply` on top, so the layer itself changes only on commit. While `P.live` is set, undo is handed to the tool (`T.x.undo`) and the tool switch is blocked for modal edits.
- **A stroke** is stamped by `Eng` into the doc-size buffer `P.sb`, shown through `P.live`, and committed once (opacity, erase, alpha lock, mask and selection clip are applied at commit). The end taper re-stamps the stroke when the pen lifts. Eraser uses the same engine with `destination-out`. Smudge edits the layer directly (`direct`).
- **Selections are immutable masks** (`P.sel={cv,ver}`); every change makes a new canvas, so history only stores references.
- **Canvas 2D only.** Blend modes are the 17 that `globalCompositeOperation` has. Colour is 8 bit per channel.
- The layer count is limited by memory: `maxLayers(doc)=floor(120e6 / (w*h))`, 2 to 100.
- Saved data: one record per artwork in IndexedDB (layers as PNG blobs, masks, saved selections, guide, thumbnail). Settings, brushes, palettes and colour history are in `localStorage` keys that start with `takure.paint.`; the theme is the shared `takure.theme`.

Built (from the Procreate list below): home page with the same file management as Takure Animate / Movie Maker (kettle logo linking to the launcher, `+` New canvas, Import, grid / list toggle, Settings; cards with a type badge `P`, name, date, size and layer count, a `⋯` menu with Rename, Duplicate, Show details, Export PNG, Export .tkpaint and Remove; click the name or double-click to rename; drag cards to reorder; list view shares `takure.hview`, the card order is `takure.paint.order`; Settings dialog with General, Pen & touch, Appearance and About); canvases up to 8192 px; pan, zoom, rotate, fit; two-finger tap undo, three-finger tap redo, pinch / twist; QuickShape; StreamLine; 17 brushes plus Brush Studio (spacing, scatter, count, StreamLine, start / end taper, shape, hardness, roundness, angle, follow stroke, grain with scale / depth / moving, flow, pressure to size and opacity, minimum size, jitters, colour jitter), smudge and eraser with their own brush; Disc, Classic, Harmony, Value and Palettes colour panels, palette from an image, colour history; layers with opacity, 17 blend modes, alpha lock, clipping mask, layer mask, reference layer, merge down, duplicate, flip, invert, reorder; automatic / freehand / rectangle / ellipse selection with add, remove, invert, feather, copy to layer, save and load, colour fill; Transform (freeform, uniform, distort, snapping, interpolation, flip, rotate 45, fit); ColorDrop with threshold and grow; eyedropper; 2D grid, isometric, one-point perspective and symmetry guides (vertical, horizontal, quadrant, radial) with Drawing Assist; text layers; reference window; crop and resize canvas, flip canvas; HSB, Color Balance, Curves, Gradient Map, Gaussian and Motion blur, Sharpen, Noise, Bloom, Halftone, Glitch, Chromatic Aberration, Liquify (push, twirl, pinch, expand, reconstruct); export PNG, JPEG, PDF, PSD (layers, blend modes, opacity, clipping flag; masks baked in), `.tkpaint`.

**Not built yet** (listed so nobody assumes it exists): layer groups and multi-select; Warp (mesh) transform and perspective-correct Distort (Distort is a bilinear quad); the other 9 Procreate blend modes (Linear burn, Darker color, Lighter color, Vivid light, Linear light, Pin light, Hard mix, Subtract, Divide); wet mix and dual brush; tilt, speed and barrel-roll dynamics; Clone and Recolor; 2 and 3-point perspective guides; EditShape; secondary colour; PSD and ASE / ACO import; Photoshop brush import; time-lapse; Page Assist; QuickMenu and customizable gestures and shortcuts; 64-bit colour; Liquify and Gradient Map ignore soft selections in places (Liquify only restores outside a selection after the stroke).

Open questions from section 5 were answered by building it in this repo on Canvas 2D with its own file and brush formats (`.tkpaint`, `.tkpbrush`). Moving it to its own repository later only needs the files in the table above plus `icons/`, `pwa.js` and the manifest.

## 1. Procreate features (the reference)

### Canvas and files
- Canvas up to 16k x 8k on the biggest iPads (the limit depends on the device's memory). Crop and resize canvas.
- Gallery of artworks: create, preview, organize into stacks, import and share.
- Continuous auto-save. 64-bit colour.
- Import: PSD, JPG, PNG, TIFF, PDF, fonts, brushes (including Photoshop brushes), ASE and ACO palettes.
- Export: `.procreate`, PSD, TIFF, transparent PNG, multi-page PDF, web JPEG, 3D models (OBJ, USDZ). (Procreate's animated GIF / PNG / MP4 export is left out with animation.)
- Time-lapse replay of the drawing process, exported as 4K video or a shorter 30-second clip.

### Gestures and interface
- Two-finger tap = undo (hold = rapid undo, up to 250 steps), three-finger tap = redo, three-finger scrub = clear layer, three-finger swipe down = Cut / Copy / Paste menu, four-finger tap = full screen.
- **Pen with a resting finger** erases (with the Eraser tool it draws with the brush instead; no wait; a finger cancelled by the system just before the pen lands still counts for 250 ms (`P.rc`); `touches.every` < 12 px or `.hold`; works with Draw with finger off, where the finger would be a one-finger pan: that gesture is cleared). Same setting turns it off (`erHold` 0). The finger is ignored until it lifts; lifting it mid-stroke keeps the stroke an erase stroke.
- **Hold a finger to erase** (`P.set.erHold` ms: Off / 150 default / 400 / 700 / 1000; Settings > Pen & touch): with Brush, Smudge or Erase, one finger rests still (< 12 px) for that long, then a second finger draws and erases until the first lifts (`ptr` entry `.hold`; the held finger's moves and release are ignored by the stroke; `he` in the pointerdown handler). The first finger's dot is cancelled. Needs Draw with finger on; a second finger that lands sooner is still the gesture (undo tap, pinch).
- Pinch = zoom, twist = rotate canvas, quick pinch = fit to screen (and back).
- Draw and hold = QuickShape. Slider dragged away from the sidebar = finer control.
- Apple Pencil hover: pinch to change brush size, slide to change opacity. Apple Pencil Pro: barrel roll, squeeze, haptics.
- Layers panel gestures: pinch two layers to merge, swipe right to select several, two-finger swipe right = Alpha Lock, two-finger hold = select the layer's contents.
- Customizable gesture controls, QuickMenu (user-set shortcut ring), keyboard shortcuts, left / right-handed layout, light / dark interface.
- Accessibility: single-touch gesture buttons, colour naming, VoiceOver, larger text, reduced motion.

### Brushes
- Brush libraries (sets), search, import / export, reset to default, rename.
- Brush Studio, 14 settings groups: **Stroke path** (spacing, jitter, fall off) · **Stabilization** (StreamLine, motion filtering) · **Taper** (pressure and touch) · **Shape** (source, scatter, count, roundness, rotation, flip, filtering) · **Grain** (source, moving or texturized, scale, depth, rotation, blend mode, filtering) · **Rendering** (glaze and blending modes, flow, wet edges, burnt edges) · **Wet mix** (dilution, charge, attack, pull, blur) · **Color dynamics** (hue / saturation / brightness jitter per stamp or per stroke, by pressure and tilt) · **Dynamics** (speed, jitter) · **Apple Pencil** (pressure and tilt graphs, cursor outline, hover) · **Properties** (min / max size and opacity, preview) · **Materials** (metallic, roughness, 3D only) · **Preview** · **About this brush**.
- Dual brush (two brushes combined), smudge and eraser each with their own brush, per-brush size / opacity limits.

### Colour
- Five panels: Disc, Classic, Harmony (complementary, split, analogous, triad, tetrad), Value, Palettes.
- Palettes: saved sets, import / export, create from a photo, default palette. Colour history, eyedropper (hold to sample, optionally the active layer only), secondary colour.
- ColorDrop (drag the colour onto a shape to fill it, threshold by holding), SwatchDrop, colour profile import.

### Layers
- Unlimited layers within memory (the layer count falls as the canvas grows), groups, multi-select, merge, duplicate, delete, rename, reorder, per-layer opacity, hide, solo.
- 26 blend modes: Multiply, Darken, Shade, Color Burn, Linear Burn, Darker Color, Lighten, Screen, Color Dodge, Add, Lighter Color, Overlay, Soft Light, Hard Light, Vivid Light, Linear Light, Pin Light, Hard Mix, Difference, Exclusion, Subtract, Divide, Hue, Saturation, Color, Luminosity (plus Normal).
- Layer options: **Alpha Lock**, **Clipping Mask**, **Mask** (non-destructive), **Reference** layer, **Drawing Assist** layer, invert, flip, fill layer, select, clear, copy.
- Background colour layer (hide it for transparent export). Layers can be exported as separate PNGs.

### Selections and transform
- Four selection modes: Automatic (tap, drag to set threshold), Freehand, Rectangle, Ellipse. Add / Remove, Invert, Copy & Paste to a new layer, **Feather**, **Save & Load** selections, Colour Fill, Clear. Paint, smudge, erase, fill and transform only touch the selection.
- Transform: Freeform, Uniform, Distort, Warp (mesh), Snapping (magnetics), Interpolation (nearest, bilinear, bicubic), flip, rotate 45°, fit to screen.

### Drawing aids
- **QuickShape** (line, circle, ellipse, rectangle, polygon, arc, with edit handles) and **EditShape**.
- **StreamLine** and stabilization, **Drawing Assist** (snaps strokes to the guide).
- Drawing Guides: 2D grid, Isometric, Perspective (1, 2, 3 point), Symmetry (vertical, horizontal, quadrant, radial; with rotational option).
- **Reference** companion (a picture or the canvas shown in a floating window; eyedropper can sample from it).
- Vector **text** with fonts, style, kerning, import your own fonts.

### Adjustments and effects
- Color: Hue / Saturation / Brightness, Color Balance, Curves, Gradient Map, Recolor.
- Blur: Gaussian, Motion, Perspective. Sharpen, Noise, Bloom, Glitch, Halftone, Chromatic Aberration.
- Liquify (Push, Twirl, Pinch, Expand, Crystals, Edge, Reconstruction), Clone.
- Applied on the layer or on a pencil-painted area ("Pencil" mode) and previewed live.

### Pages and 3D
- *Animation Assist (frame-by-frame animation) is not part of Takure Paint.*
- Page Assist: multi-page documents (comics, storyboards) with a page grid and PDF export.
- 3D painting and Lighting Studio on imported models.

## 2. Takure look to match (UI only)

Taken from `docs/Takure.md` and the launcher (`index.html`); this is the only thing Paint takes from the other apps:
- **Icons**: 24 x 24 outline icons, 1.6 stroke, round caps and joins, drawn in `currentColor` (the launcher tiles show the style).
- **Theme**: dark and light themes through CSS variables (`--bg --p --b --t --a --h`), following the shared `takure-theme.js` presets (Settings > Theme: preset, accent colour; Settings > Appearance: interface size; see Takure.md).
- **Panels and dialogs**: floating panels with rounded corners (the brush panel look), a floating tool options bar, small collapse chevrons, and notices that appear at the bottom centre of the canvas.
- **Launcher tile**: Takure Paint sits first on the welcome page, greyed with "Coming soon" until the app exists.
- Not taken: any tool, setting or behaviour of Animate or Movie Maker.

## 3. Browser notes (engineering judgement, not verified here)

- **Pen input** comes from Pointer Events: pressure, tilt and twist are available; hover is available on pens that support it; barrel roll / squeeze / haptics (Apple Pencil Pro) are not exposed to web pages. Procreate's 64-bit colour has no equivalent in 2D canvas (8 bits per channel; Display P3 is an option); a WebGL / float pipeline would be needed for more.
- **Canvas size**: browsers cap canvas size per device (often around 16k per side and a memory limit), so 16k x 8k with many layers is not a realistic target. Layer count would have to follow memory, as in Procreate.
- **Blend modes, wet mix, liquify, blur, curves, bloom** are per-pixel work; 2D canvas has `globalCompositeOperation` for about 16 modes, and the rest (and every filter) are better done in WebGL shaders.
- **Multi-touch gestures** (two-finger undo, pinch / twist) can be built on Pointer Events; they must not conflict with pen drawing.
- **PSD** import / export needs a library or custom writer. `.procreate` is a proprietary format and out of scope; a Takure Paint file needs its own format (layers, settings and brushes in one file), separate from `.takure`.

## 4. Candidate grouping (proposal only, issue says no milestones yet)

1. **Core painting**: canvas, pen input, brush engine (new, built from Brush Studio's model), eraser, smudge, layers with opacity and blend modes, undo / redo, zoom / rotate, PNG export, save to file.
2. **Colour**: Disc, Classic, Harmony, Value, Palettes, history, eyedropper (a dropper button at the end of the tab row arms `T.pick` for one pick, with `P.dropFrom` = the tool to go back to; the panel stays open), ColorDrop, secondary colour.
3. **Layer power**: groups, alpha lock, clipping mask, layer mask, reference layer, merge / multi-select.
4. **Selection and transform**: automatic selection, feather, save / load, invert, copy to new layer, uniform / distort / warp, snapping.
5. **Drawing aids**: QuickShape, StreamLine / stabilization, 2D / isometric / perspective / symmetry guides, Drawing Assist, reference window.
6. **Brush Studio**: the remaining settings groups (taper, shape, grain behaviors, rendering, wet mix, color dynamics, dynamics), dual brush, brush sets.
7. **Adjustments and effects**: HSB, curves, color balance, gradient map, blur, noise, sharpen, bloom, halftone, glitch, chromatic aberration, liquify, clone.
8. **Extras**: text, time-lapse replay, PSD / PDF export, Page Assist, accessibility options. Left out on purpose: animation (all of Procreate's animation features) and 3D painting.

## 5. Open decisions for the owner

- Separate repo or this one? (Issue #124 says either.) In this repo it would be its own page and script (not built on `takure-core.*`) plus a `sw.js` entry and the launcher tile; in its own repo it also gets its own launcher link, PWA and engine (likely WebGL).
- Which existing formats Paint should import and export besides its own: PSD, brush files, palettes? (Procreate's `.procreate` is out of scope.)
- Target devices: tablet with pen first, or desktop too? It decides how much of the gesture list is needed.
- Canvas 2D first (faster to ship, simpler) or WebGL first (blend modes, wet mix, filters, large canvases)?

## Sources

- Procreate on the App Store (feature list): https://apps.apple.com/gb/app/procreate/id425073498
- Procreate Handbook, Gestures (also its table of contents): https://help.procreate.com/procreate/handbook/interface-gestures/gestures
- Brush Studio Settings: https://help.procreate.com/procreate/handbook/brushes/brush-studio-settings
- Blend Modes: https://help.procreate.com/procreate/handbook/layers/layers-blend
- Layers interface: https://help.procreate.com/procreate/handbook/layers/layers-interface
- Selections interface and gestures: https://help.procreate.com/procreate/handbook/selections/selections-interface

Not read in detail (listed from the handbook's table of contents or from memory, so check before building on them): the Layer Options page (Alpha Lock, Clipping Mask, Mask, Reference), Drawing Assist and Drawing Guides, Transform, Adjustments (Liquify modes, Clone, Recolor), QuickShape / EditShape details, Page Assist, QuickMenu and the Gallery.
