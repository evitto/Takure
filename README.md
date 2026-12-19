# Takure

A free and open-source 2D animation software that runs in the browser on computers, tablets and phones, with mouse, pen or touch.

<a href="https://evitto.github.io/Takure/"><img src="assets/takure-button.svg" alt="Open Takure" width="156" height="44"></a>
<a href="https://evitto.github.io/Takure/manual/"><img src="assets/manual-button.svg" alt="Open the user manual" width="190" height="44"></a>
<a href="https://ko-fi.com/voidclaw_"><img src="assets/takure-donate.svg" alt="Donate on Ko-fi" width="112" height="44"></a>
<a href="https://paypal.me/EzraelVitto"><img src="assets/takure-paypal.svg" alt="Donate with PayPal" width="44" height="44"></a>

## Support Takure

Takure is free and open source. Donations will help fund:

- **Steam Release** – Preparing and publishing Takure on Steam, making it easier for users to discover, install, and access the software.
- **Official Platform Releases** – Bringing Takure to more platforms, including Windows, macOS, Linux, and eventually mobile platforms such as iOS and Android.
- **Continuous Development and Improvements** – Supporting ongoing development, bug fixes, performance optimizations, new features, and regular updates.
- **Long-Term Project Sustainability** – Helping cover development-related expenses and ensuring Takure remains free, accessible, and actively maintained.

**Thank you for supporting independent software development and helping Takure grow!**

## The apps

Takure is two apps that share one core:

- **Takure Paint** is a painting app: brushes, layers with blend modes, selections, colour panels, drawing guides, effects, export to PNG, JPEG, PDF and layered PSD.
- **Takure Animate** draws scenes frame by frame.
- **Takure Movie Maker** puts scenes, audio and video on a timeline.

There is no build step and no dependencies. It is plain HTML, CSS and JavaScript.

## Run it

Open `index.html` in a browser, or serve the folder with any static file server. It also works on GitHub Pages (deploy from the `main` branch).

A Chromium-based browser (Chrome, Edge) is recommended. There, projects are saved as files in a folder on your computer. Other browsers, including Safari on iPad and iPhone, keep projects inside the browser; use Save to download a `.takure` copy, because clearing the browser's data erases them. WebM video export needs `MediaRecorder` support.

## Touch screens

- **Pinch** with two fingers to zoom, move them to pan, and twist to rotate the canvas. The buttons at the bottom lock zoom or rotation.
- **Two-finger tap** undoes, **three-finger tap** redoes.
- **Hold two fingers** on the Animate canvas for a quick menu: clear frame, cut, copy, paste. Drag it by the move handle beside its close button.
- With a pen, fingers only move the view. Change this in Settings, Canvas, Finger drawing.

## Install as an app

Takure is a Progressive Web App. Open it from GitHub Pages (or any `https` address), then:

- **Chrome or Edge:** click the install icon in the address bar, or use the menu.
- **iPhone or iPad (Safari):** Share, then Add to Home Screen.

After the first visit it also opens without a connection. Installing does not change where projects are kept (see above).

## Features

**Takure Animate**
- Frame-by-frame drawing on raster and vector layers, with onion skin (including out-of-peg editing)
- Vector stroke and fill: a fill bucket, per-path stroke / fill / closed path / brush / opacity, and convert to raster
- Brush and eraser with custom brushes (import and export), straight and constrained lines, shapes
- Selection (lasso, rectangle, ellipse, add / subtract), transform, fill with gap, expand and tolerance
- Overscan: draw outside the canvas
- Frame cycles, layer lock and alpha lock, audio and video layers
- Camera layer: set its size, then pan, zoom and rotate the view over time with keyframes and a visible path, used by playback, export and Movie Maker
- Canvas rotate, mirror, zoom and pan; light and dark themes
- Customizable keyboard shortcuts (import and export)

**Takure Movie Maker**
- Timeline of scene, audio and video tracks, with a scene library
- Drag, trim, slice, loop and multi-select clips; start / end playback handles
- Same navigation, layer rows and shortcuts as the scene app

**Export**: project file (`.takure`), current frame (PNG), animated GIF (scenes), video (WebM, with audio).

## Files

| File | What it is |
|---|---|
| `index.html` | Launcher with the two apps |
| `takure-paint.html` (+ `takure-paint*.js`, `takure-paint.css`) | Takure Paint (painting app, separate from the other two) |
| `takure-animate.html` | Takure Animate (scene app) |
| `takure-movie-maker.html` | Takure Movie Maker (movie app) |
| `takure-core.js` / `takure-core.css` | Code and styles shared by both apps |
| `docs/Takure.md`, `docs/Takure-Animate.md`, `docs/Takure-MovieMaker.md`, `docs/Takure-Paint.md` | Developer notes: architecture, conventions, specs, plan |
| `assets/` | The button images used at the top of this README |
| `manual/` | The user manual, published at [evitto.github.io/Takure/manual](https://evitto.github.io/Takure/manual/) |
| `docs/Takure-features.csv` | List of every tool and feature, with where to find it and its shortcut |
| `tools/` | Dev-only benchmark and smoke tests (Python and Playwright) |

Project files are JSON with the `.takure` extension. Shortcut sets use `.takureks`, and brushes use `.tkbrush` / `.tkbundle`.

## Development

Start with `docs/Takure.md`. It describes how the apps are organized, the working conventions, and the current status and next steps.

After changing shared code, run the checks in `tools/`:

```bash
pip install playwright && playwright install chromium
python3 tools/func.py    # draw, undo and redo, and both apps load
python3 tools/bench.py   # timings on a large scene
```

---

<sub>Created by <a href="https://github.com/evitto">evitto</a> · <a href="LICENSE">MIT License</a></sub>
