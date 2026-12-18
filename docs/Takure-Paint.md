# Takure Paint — feature research (issue #124)

**Status: research only. No app code exists yet, no milestones are set.** This file lives on the `takure-paint` branch. Issue #124 says it might move to its own repo; if it does, move this file with it.

Goal from the issue: a painting app inspired by Procreate, a different app from Takure Animate and Takure Movie Maker. The "Procreate features" list comes from Procreate's own pages (sources at the end); the last paragraph of this file names the parts I did not read in detail and listed from the handbook's table of contents or from memory. Everything under "Takure today" and "Browser notes" is from this repo or is my engineering judgement, and is marked so.

## 1. Procreate features (the reference)

### Canvas and files
- Canvas up to 16k x 8k on the biggest iPads (the limit depends on the device's memory). Crop and resize canvas.
- Gallery of artworks: create, preview, organize into stacks, import and share.
- Continuous auto-save. 64-bit colour.
- Import: PSD, JPG, PNG, TIFF, PDF, fonts, brushes (including Photoshop brushes), ASE and ACO palettes.
- Export: `.procreate`, PSD, TIFF, transparent PNG, multi-page PDF, web JPEG, animated GIF / PNG / MP4, 3D models (OBJ, USDZ).
- Time-lapse replay of the drawing process, exported as 4K video or a shorter 30-second clip.

### Gestures and interface
- Two-finger tap = undo (hold = rapid undo, up to 250 steps), three-finger tap = redo, three-finger scrub = clear layer, three-finger swipe down = Cut / Copy / Paste menu, four-finger tap = full screen.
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

### Animation and comics
- Animation Assist: frame-by-frame with onion skin, per-frame hold, loop / ping-pong / one-shot, GIF / PNG / MP4 / HTML export. (Takure Animate already covers this ground, so Paint should not repeat it.)
- Page Assist: multi-page documents (comics, storyboards) with a page grid and PDF export.
- 3D painting and Lighting Studio on imported models.

## 2. Takure today (what Paint could reuse)

From `docs/Takure-Animate.md` and `docs/Takure.md`:
- **Brush engine**: raster dabs with spacing, size and opacity from pressure, max opacity, antialiasing, hardness, texture (paper, grain, canvas, imported) with scale, depth, brightness, contrast; smoothing; preview strip; brush import / export (`.tkbrush`, `.tkbundle`); 10 starter brushes; per-project tool settings.
- **Selection**: freehand lasso, rectangle, ellipse, add / subtract, mask selection, moving, marching ants, brush / eraser / fill clipped to it. **Transform** box with move, scale, rotate, flip. **Fill** (flood). **Colour picker.**
- Layers (raster, vector, video, camera) with opacity, history (undo / redo, tested by `tools/func.py`), zoom / pan / rotate / mirror view navigation, shortcut system, cursor options, PWA shell, storage (files in a folder through the File System Access API), PNG export.
- Not present: blend modes, layer groups, masks / clipping / alpha lock, guides and symmetry, QuickShape, filters and adjustments, liquify, colour palettes beyond one picker, text, canvas rotation by touch gesture, touch undo / redo gestures, PSD export.

## 3. Browser notes (engineering judgement, not verified here)

- **Pen input** comes from Pointer Events: pressure, tilt and twist are available; hover is available on pens that support it; barrel roll / squeeze / haptics (Apple Pencil Pro) are not exposed to web pages. Procreate's 64-bit colour has no equivalent in 2D canvas (8 bits per channel; Display P3 is an option); a WebGL / float pipeline would be needed for more.
- **Canvas size**: browsers cap canvas size per device (often around 16k per side and a memory limit), so 16k x 8k with many layers is not a realistic target. Layer count would have to follow memory, as in Procreate.
- **Blend modes, wet mix, liquify, blur, curves, bloom** are per-pixel work; 2D canvas has `globalCompositeOperation` for about 16 modes, and the rest (and every filter) are better done in WebGL shaders.
- **Multi-touch gestures** (two-finger undo, pinch / twist) can be built on Pointer Events; they must not conflict with pen drawing.
- **PSD** import / export needs a library or custom writer. `.procreate` is a proprietary format and out of scope; a Takure Paint file needs its own format (compatible with `.takure` ideas: layers, settings, brushes in one file).

## 4. Candidate grouping (proposal only, issue says no milestones yet)

1. **Core painting**: canvas, pen input, brush engine (reuse), eraser, smudge, layers with opacity and blend modes, undo / redo, zoom / rotate, PNG export, save to file.
2. **Colour**: Disc, Classic, Harmony, Value, Palettes, history, eyedropper, ColorDrop, secondary colour.
3. **Layer power**: groups, alpha lock, clipping mask, layer mask, reference layer, merge / multi-select.
4. **Selection and transform**: automatic selection, feather, save / load, invert, copy to new layer, uniform / distort / warp, snapping.
5. **Drawing aids**: QuickShape, StreamLine / stabilization, 2D / isometric / perspective / symmetry guides, Drawing Assist, reference window.
6. **Brush Studio**: the remaining settings groups (taper, shape, grain behaviors, rendering, wet mix, color dynamics, dynamics), dual brush, brush sets.
7. **Adjustments and effects**: HSB, curves, color balance, gradient map, blur, noise, sharpen, bloom, halftone, glitch, chromatic aberration, liquify, clone.
8. **Extras**: text, time-lapse replay, PSD / PDF export, Page Assist, accessibility options. Left out on purpose: animation (Takure Animate) and 3D painting.

## 5. Open decisions for the owner

- Separate repo or this one? (Issue #124 says either.) In this repo the app would join `takure-core.*`, the `sw.js` list and the launcher; in its own repo it can have its own engine (likely WebGL) with no constraint from the shared core.
- Share the `.takure` format and brush files with Animate, or a new format?
- Target devices: tablet with pen first, or desktop too? It decides how much of the gesture list is needed.
- Canvas 2D first (faster to ship, reuses the brush engine) or WebGL first (blend modes, wet mix, filters, large canvases)?

## Sources

- Procreate on the App Store (feature list): https://apps.apple.com/gb/app/procreate/id425073498
- Procreate Handbook, Gestures (also its table of contents): https://help.procreate.com/procreate/handbook/interface-gestures/gestures
- Brush Studio Settings: https://help.procreate.com/procreate/handbook/brushes/brush-studio-settings
- Blend Modes: https://help.procreate.com/procreate/handbook/layers/layers-blend
- Layers interface: https://help.procreate.com/procreate/handbook/layers/layers-interface
- Selections interface and gestures: https://help.procreate.com/procreate/handbook/selections/selections-interface

Not read in detail (listed from the handbook's table of contents or from memory, so check before building on them): the Layer Options page (Alpha Lock, Clipping Mask, Mask, Reference), Drawing Assist and Drawing Guides, Transform, Adjustments (Liquify modes, Clone, Recolor), QuickShape / EditShape details, Page Assist, QuickMenu and the Gallery.
