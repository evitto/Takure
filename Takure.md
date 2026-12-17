# Takure — project handoff (shared notes)

Notes are split so a chat loads only what it needs. **Always import this file**, plus the files of the app being worked on:

| Working on | Import |
|---|---|
| Takure Animate (scene app) | `Takure.md`, `Takure-Animate.md`, `takure-animate.html` (+ `takure-core.js` / `takure-core.css` only if the change is in shared code) |
| Takure Movie Maker (movie app) | `Takure.md`, `Takure-MovieMaker.md`, `takure-movie-maker.html` (+ core files only if the change is in shared code) |
| Shared code, shortcuts, settings, storage | `Takure.md`, `takure-core.js`, `takure-core.css`, and the app file(s) that call it |

Keep notes up to date: when a feature, shortcut default or convention changes, update the matching notes file in the same turn and give back every file that changed. Ask for exact-string patches, not whole files: the code is dense and compact.

## Apps and files (in one folder; only `brushes/`, `icons/` and `tools/` are subfolders)

| File | What it is |
|---|---|
| `index.html` | Launcher only: Takure logo and two tiles. No project code. Follows the saved theme (`takure.theme`). |
| `takure-animate.html` | **Takure Animate**: the scene app. Its inline script holds the scene-only code: timeline UI, toolbars, brush engine, selection / transform / fill, paste and drop, zoom tool, the New scene dialog `#dn`. |
| `takure-movie-maker.html` | **Takure Movie Maker**: the movie app. Its inline script holds the movie editor (`mv*` functions, `MV` state, `#mv` markup, New movie dialog `#dmv`). |
| `takure-core.js` | Code both apps need: util + icons, Storage, project model, state, clip model, cycles, renderer, history, frame / layer managers, audio + video layers, palette, settings, playback, transform geometry + video transform panel, keyboard shortcut system, project manager (home), export, home helpers. It also injects the shared HTML (home, `#ws`, dialogs). |
| `takure-core.css` | All styles (one stylesheet for both apps). |
| `manifest.webmanifest`, `pwa.js`, `sw.js`, `icons/` | Installable app (PWA). `pwa.js` registers `sw.js` over http(s) only; `sw.js` is network first with an offline copy. Add a new app file to its `FILES` list. |

- Load order in each app page: `const APP='scene'|'movie'` (inline) → `takure-core.js` → the app's inline script. The core runs first, so **core code may only call app code at event / call time, never while it loads** (a top-level call to a function that lives in an app file fails).
- The movie editor draws scenes with the scene renderer, so scene-editing code that the renderer touches stays in the core. Movie Maker therefore carries the scene editor code it does not use; that is by design, so shared code exists once.
- `MV` and `MVS` are created in the core as stubs (`{on:0,play:0,d:null}`) so shared code can test `MV.on`; the movie script fills them in with `Object.assign(MV,{...})`. Core code must stay null-safe for elements that exist in one app only (`#mv`, `#mvs`, `#mvtl`, `#dn`).
- **Differences between the apps, all keyed on `APP`** (search for it): window / home title; the home logo links to `index.html`; the home `+` button creates the app's own type; `list()` shows only that type; `open(id)` refuses the other type with a notice; Settings > Shortcuts lists only the actions of that app (Movie Maker: ids present in `MVK`; Animate: everything except `lsc`); Movie Maker hides the Cursor and Onion skin settings tabs.
- **Shared storage**: both apps use the same `takure-fs` IndexedDB registry and the same `localStorage` keys (`takure.*`), so a scene saved in Animate appears in the Movie Maker scene library, and settings, shortcuts, theme and card order are common. Browsers without the File System Access API keep projects in memory per page: there a scene must be opened with Open file inside Movie Maker to appear in its library.
- Scenes and movies share the `.takure` format (`kind:'movie'` for movies).
- **Checking a change**: every change to the core must be tested in both apps. A static check for names that are not defined (ESLint `no-undef` over `core + app script`) catches calls into the wrong file; names reported only for scene-editing paths in Movie Maker (and `mv*` names in Animate) are expected and unreachable.

## Navigation rule (the scene app is the reference)

Basic navigation in Takure Animate is the reference for Takure Movie Maker. When a navigation feature is added or changed in one, check and mirror it in the other. Current set, same in both:
- Preview / canvas: middle-mouse drag pans, Space + drag pans, wheel zooms around the pointer (Ctrl+wheel finer), zoom tool (click in, Alt+click out, drag sideways), Ctrl+= / Ctrl+-, fit, actual pixels, mirror view.
- Timeline: wheel over the frames / clips zooms around the pointer, Shift+wheel or sideways wheel scrolls, wheel over the layer column scrolls up / down, middle-mouse drag pans both ways, Space + drag pans (`TSP`, core), touch drags scroll, edge auto-scroll while dragging, layer column edge is draggable. The timelines have no horizontal scrollbar, and Left / Right only step frames (they never scroll the view; a timeline slider drops focus after a press so they keep working).
- Playback tools (same order in `#tb` and `#mvb`): First frame, Go to selection start, Play, Go to selection end, **Last frame**, Loop. Last frame is the last frame of the play range (`last` shortcut id, no default key; scene `go(S.doc.end)`, movie `mvSeek(range end - 1 frame)`).

## Working conventions (the user's stated preferences)

- **No backward compatibility required for new features**: when keeping old files, data or behavior working would hold a new feature back from being better, drop compatibility (change the file format, break old projects) rather than add a compatibility layer. Say so in the notes and in the reply when a change breaks old files.
- **Runs from disk**: every app opens by double-clicking the HTML file (`file://`), with no server, no build and no GitHub. So plain `<script>` files only, no ES modules.
- **The scene editor is the reference for the movie editor**: where a scene feature applies to movies, build the movie version the same way (same look, behavior, wording) and reuse the **same shortcut ids** (`SC_DEF` / `SCK`), never a separate movie-only key. Movie actions are mapped in `MVK` (keyed by shortcut id); Ctrl+D, Ctrl+V, Space, Shift+arrows, Home / End stay fixed.
- **File names**: `index.html` (launcher), `takure-animate.html`, `takure-movie-maker.html`, `takure-core.js`, `takure-core.css`, all in one folder with no subfolder (at most 3 HTML files); notes are `Takure.md`, `Takure-Animate.md`, `Takure-MovieMaker.md`. App names: **Takure Animate** (scene app), **Takure Movie Maker** (movie app).
- **One Takure mark**: the minimalist kettle icon lives once, as `<symbol id="tk-mark">` in the sprite at the top of `<body>` (and as the data-URI favicon in each HTML file). The home page logo, the scene toolbar home button and the movie toolbar home button all `<use>` it (`I.home`); never paste a second copy (a duplicated id inside a hidden panel once made the movie one render differently). It draws in `currentColor`, no mask.
- **Two fingers only move the view**: a pinch never changes what is drawn or selected. Whatever the first finger did before the second landed is taken back (`touchNav` `drop`, the app's `mark`), including the picked vector strokes and nodes, which are not part of history.
- **Pen and touch on the timelines**: `#tl` and `#mvtl` have `touch-action:none`, so a pen drag scrubs, rectangle-selects and moves clips instead of the browser panning the timeline (the canvas `#stage` already had it). **Hold Space and drag** (pen, mouse or finger) on either timeline pans it (`TSP`, capture-phase `pointerdown`, grab cursor via `body.tsp`); in the movie editor Space still plays / pauses, now on key release and only if no pan happened. Fingers scroll the timelines through a small handler placed before the `right-click quick tools` code; it ignores clips, handles, the ruler and number cells.
- **Zoom tool** (`Z`, shortcut id `zoom`, scene `S.tool=='zoom'` and movie `MV.zt`, button after Transform in `#top` / after Actual pixels in `#mvt`): click zooms in around the pointer, Alt + click zooms out, dragging sideways zooms continuously (`zoomDown`, `zoomApply`, movie block `mvZT`). Zooms the canvas / movie preview, not the timelines. Cursor classes `.zt` / `.zo`.
- **Actual pixels** button (`actual`) is in the scene toolbar `#top` right after Fit to screen, same icon as the movie's.
- **Space + drag pans the view** in the scene (`S.space`) and in the movie preview (`TSP.on` in the `#mvs` `pointerdown`), as well as the timelines.
- **Show canvas center** (Settings > Appearance, `CEN`, `takure.center`, off by default): a small crosshair (white line over a dark halo so it shows on any color) at the center of the canvas. Scene: drawn on the `#ovc` overlay in `overlay()`, follows pan / zoom / rotation. Movie: `#mvx` svg over the preview, positioned in `mvApply()`.
- **App FPS readout** (Settings > General, `takure.fps2`, on by default; `#fpsm`, `fpsSet`/`fpsLoop` in `takure-core.js`): counts the browser's own animation frames over 0.5 s windows, so it shows what the whole app is getting (not only playback). Chip at the bottom right of the canvas (`#stage` in Animate, `#mvs` in Movie Maker), green 50+, amber 30+, red below. While it is on, `body.fpson` lifts the pressed-keys chips (`#keyviz`) above it so they never overlap.
- **Show pressed keys** (Settings > Appearance, `takure.showkeys`, off by default; code next to the shortcut handlers in `takure-core.js`, `#keyviz`): the keys you press show as half transparent chips at the bottom right of the scene canvas, newest at the bottom, at most 6, each fading out after about 1.4 s. Mouse clicks on the canvas show too ("Left click", "Ctrl + Right click"; mouse only, not touch or pen). Held keys do not repeat, modifier-only presses and typing in fields are ignored, labels use the shortcut names (`scKey`/`scFmt`).
- Terminology: a drawing project is a **scene**, a timeline of scenes + audio is a **movie**. Use **overscan** (not "bleed") for drawing outside the canvas. The setting label is **"Off-canvas area color"**.
- Drawings in the overscan are washed with the off-canvas color in the editor (inset shadow on `#ovl`), and playback paints the frame only.
- **Tooltips** (scene and movie editors, every button): feature name plus its shortcut when it has one, nothing else. No instructions, no hints in parentheses (not "Add audio layer (drag onto the list...)"). Shortcuts come from `scTips` / `mvTips` so they follow Settings > Shortcuts.
- **Anything that exists in both editors must look the same** (selection outline, locked hatch, opacity box, menus). The movie's selected clips use the scene's outline: 2 px white box-shadow (black in light theme), also on colored layers.
- **Clean screen** (`F`): turning it on always shows a notice with the key(s) to go back (`cleanHint`: the Clean screen shortcut(s) + Esc). Esc leaves it in the scene editor too. The **Full screen** button in the tool panel (both editors, `fsEnter` in core) turns Clean screen on and asks the browser for its own full screen where there is one (not iPhone); a half-transparent Takure-mark button in the top-left corner (`#fsx`, `fsLeave`) leaves both, and leaving either one (F / Esc / the browser's full screen exit) leaves the other. `cleanScreen` and `mvClean` must keep calling `fsDrop()` when they turn off.
- **Project cards** show the type icon plus a letter label on its right: **S** = scene, **M** = movie (also in list view). The badge is a light chip (`#f1efe8`, black icon and letter) so it stays readable on dark thumbnails, in both themes.
- **Creator credit** is low-key, as `evitto`: "Created by evitto" under the launcher tiles, in Settings > About and at the foot of the README.
- **Typed boxes finish themselves**: Enter, or a press anywhere else (pen included, canvas included), applies the value and leaves the box. Handled once in core (`SC_BOX`); a new box needs nothing extra unless a rule here says otherwise.
- **Shift keeps a move on one axis** (`axisLock`) and **Alt + drag duplicates**, everywhere something is moved: selections, transforms, picked strokes, video clips in both views, and clips on both timelines. Alt + click on a sound or video clip (no drag) still splits it. A new movable thing does the same.
- **Damaged files still open** (`migrate`, `mvOpen`): size, FPS, frame count and clip lengths are pulled back into range, and a scene with no layer gets one.
- **Short screens** (max-height 500px, phone on its side): the timelines are shorter by default and the tool options scroll instead of covering them.
- **D deselects (canvas only), Esc resets the canvas rotation**. Deselecting never touches the rotation.
- **Vector paths and handles are solid lines**, never dashed (`overlay()` clears the line dash first).
- **The timeline selection bar always shows** for a selection, even of one frame or clip, with a type filter when it holds more than one kind.
- **Layers can be picked together** (Ctrl/Cmd or Shift + click, both editors): reorder, visibility, locks, onion skin, mute, boiling preview, opacity / volume, colour and delete apply to all of them (`layerClick`, `layerGroup`). A new layer control must do the same.
- **"Hide path & handles"** (boiling panel) is temporary: drawing, erasing, filling, the select / transform / node tools, copy, paste, delete and the timeline turn it off, with a notice. Copying and pasting boiling settings does not.
- **Both timelines fold away** (`tlFold` in core, class `tlc` on `#ws` / `#mv`): dragged too low or with the button on the ruler row, and a button at the bottom centre brings them back.
- **The layer column folds left** (both editors, one shared state `LYC` in core): the button left of the timeline fold button. Folded it shows only the two fold buttons, reorder handles, layer icons and the first letter of each name.
- **Timeline taps** (touch and pen): double tap = new frame / open cycle; tap, then tap and hold (or drag) = rectangle selection, over clips too, in both editors. One finger on an empty lane only scrolls.
- **Timeline pinch** (both editors, `tlPinch` in core): two fingers on the lanes zoom around their midpoint and pan with it. The first finger's gesture is called off with a synthetic `pointercancel`, so any new one-finger drag handler must end cleanly on `pointercancel` (and a cancel never counts as a tap). Safari / iPad rules it follows: zooming rebuilds the timeline, so the fingers are captured on the timeline itself (WebKit stops sending events to a removed element, which left the timeline dead), a fresh primary touch clears any stuck pinch state, zoom steps run at most once per frame, and the scene timeline zooms in whole pixels (fractional widths misalign the ruler cells and the lane grid in WebKit; the zoom slider is whole pixels too).
- **Start / end flags on touch** (`flagHold` in core): a finger must rest on the flag (long tap, about 0.4 s, it pops up and back and stays highlighted; since the finger hides the flag, `flagPing` also spreads a wide ring around it and shows a message) before dragging moves it; mouse and pen drag at once.
- **Small screens** (`max-width:820px` or `max-height:500px`): group related toolbar buttons behind one button (`tbGroups` in core), leave out insert / remove time, the timeline zoom slider and the frame rate box (pinch and the zoom buttons remain). The tool options bar (`#sub`) becomes one control per row and folds down to a single bar (`#subfold`, key `takure.subfold`).
- When the user states a rule like these, add it here in the same turn so they never have to repeat it.
- **Keep branches to a minimum** (for Claude): before creating a branch, run `git fetch` and list the existing ones (`git branch -a`). If one is related to the work (same feature or area, or an open branch the change can sit on), continue on it instead of making a new one. Create a new branch only when nothing fits, and say in the reply which branch was reused or why a new one was needed.
- **Every transform box is the same** (raster Transform, vector Transform, vector selection, video clips in the scene, video / scene clips in the movie, onion out-of-peg): same handles (`xfHandles` + `drawXf`), same hit areas (`xfHit`), same cursors (`xfCursor`: rotate icon in the ring outside a corner and on the top handle, pointer on corner / edge handles, move inside), and dragging inside the box moves. A new movable or scalable thing must use these four functions, never its own handles or cursor, and its cursor must be checked with every tool that can show the box.
- A tool's extra options live in a **floating panel**, not a full-width bar. Opening them must not move the canvas.
- Every floating panel, dialog (including Settings) and project card follows the **brush panel's look** (rounded corners). New panels must match.
- Dark and light themes both supported (Settings > Appearance).
- **Touch gestures** (`touchNav` in core, called once by each app): capture-phase pointer listeners on `window`, so they run before canvas handlers. Keys `takure.finger`, `takure.penseen`, `takure.lockzoom`, `takure.lockrot`.
- **Canvas lock buttons** (`#tn`) move above any panel at the bottom of the canvas that reaches them (`#selb`, `#cyb`, `#op`; `lift` in `touchNav`); a new panel there must be added to that list.
- **Two-finger quick menu** (`#qm`): an app passes `menu` (`[label, action, icon]` entries spread evenly round the circle and shown as icons: clear frame, copy, paste, cut, delete selection; the menu is half transparent, its size is set in Settings > Appearance, `takure.qmscale` 60-160%) to `touchNav`; two fingers held still for 450 ms open it, and only its close button (or leaving the project) closes it. The handle beside the close button drags it, and it stays inside the window, also when the window is resized. Only Animate passes one.
- Projects are saved as files on the computer. Only where there is no folder access (`Store.fs` false: Safari, Firefox, some phones) is the project kept in IndexedDB (`takure-fs`, key `d:`+id, via `Store.keep`); Save then also downloads a copy.
- Layer toggle icons (alpha lock, onion skin) show a **filled** icon when on, not just a highlighted background.
- **Video layers** are a layer type shared by scene and movie (see the Video layers section); a new clip-layer feature must work for audio **and** video layers (`isAL`).
- **Notifications** (`note(m,ms)` and `toast(m,ms)`, same path) all appear at the bottom of the canvas, centered, stacked above the onion skin panel so they never overlap it. They wrap when long. The stack (`#sd`) steps aside via `noteAt()` if the brush panel reaches the bottom of the canvas. Only on the project manager page (no canvas) a fixed bottom toast is used.


## Keyboard shortcut system

All rebindable keys are defined in one table, `SC_DEF` (id, label, group, default combos). Combos are text: modifiers in the order `Ctrl+Alt+Shift+` then the key (`Ctrl` also matches Cmd; `+`/`=` and `-`/`_` are the same key, so `Ctrl+=` zooms in).

Defaults:

| Group | Action | Default |
|---|---|---|
| Tools | Brush / Eraser / Fill / Color picker | B / E / G / I |
| Tools | **Select** | **S, M** |
| Tools | Transform / Rotate canvas | T / R |
| Tools | **Zoom tool** | **Z** |
| Tools | **Brush / eraser shape: Freehand** (`shfree`) | **1** |
| Tools | **Brush / eraser shape: Line** (`shline`) | **2** |
| Tools | **Brush / eraser shape: Rectangle** (`shrect`) | **3** |
| Tools | **Brush / eraser shape: Circle** (`shell`) | **4** |
| Tools | Smaller / larger brush | `[` / `]` |
| File | Save | Ctrl+S |
| Edit | Undo / Redo | Ctrl+Z / Ctrl+Y, Ctrl+Shift+Z |
| Edit | Cut / Copy selection | Ctrl+X / Ctrl+C |
| Edit | Transform selection / Select all | Ctrl+T / Ctrl+A |
| Edit | Delete selection / Apply and deselect | Delete, Backspace, X / **D** (canvas only) |
| View | **Reset canvas rotation** (also leaves Clean screen) | **Esc** |
| Timeline | Play/pause, previous/next frame | Enter, ← / → |
| Timeline | Hold longer / shorter | = / - |
| Tools | Size on cursor | Caps Lock |
| View | Mirror view | F2 |
| View | **Mirror view across the screen center** | **Shift+F2** |
| Timeline | **Slice audio at playhead** | **Shift+S** |
| Timeline | **Onion skin panel** | **O** |
| File | **Settings** | **K** |
| View | Clean screen / Fit to screen | F / Shift+F |
| View | Zoom in / out | Ctrl+= / Ctrl+- |

Many more actions are listed in Settings > Shortcuts with **no key by default** (selection shapes and modes, invert, transform flips/modes, layer add (raster / vector / audio / video) /above/below/alpha lock/lock layer/visibility/onion, import audio / video, frame and time actions, timeline zoom, loop, import audio, Projects, cycle frames, edit cycle, break cycle). Add them in `SC_DEF` + `SCF`.

Fixed (not rebindable): Shift-hold add and Alt-hold subtract in the select tool, Space-drag pan, Ctrl+V and Ctrl+Shift+V (the browser's own paste event; the code only reads the Shift flag), mouse wheel and middle-drag behavior. Ctrl+C/V on timeline frames is handled by a separate early handler.

How it works:
- `scKey(e)` turns a key event into a combo string. One capture-phase `keydown` listener finds the action in `SCK` (current bindings) and runs `SCF[id](e)`.
- `SCX` marks actions that also work in text fields and dialogs (save, zoom). Everything else is ignored while an input is focused or Settings is open.
- Escape always reaches the menus, so they still close on it; with a dialog open the rotation reset leaves it to the dialog.
- Settings UI: `scRender`, `scTry` (clash check), `scAssign`, `scTips` (updates toolbar tooltips). A clash shows a banner with "Use it for X" / "Keep Y" / "Keep for both"; reserved keys are refused (`SC_FIX`). `scRun` runs each action bound to the pressed key.
- A shortcut can be limited to the canvas or timeline (`SCS`, `takure.keyscope`, `scPick`); a limited one wins over an unlimited one on the same key while hovering its panel.
- Saved in `localStorage` key `takure.keys`; only actions that differ from the defaults are stored, so changing a default here reaches everyone who hasn't customized that action.
- To add a shortcut: add a row to `SC_DEF`, a function to `SCF`, and (if it has a toolbar button) a line in `scTips`.


## Video layers (scene and movie)

A video layer is a picture + sound reference that follows the timeline. It cannot be drawn on (brush, eraser, fill and the others say so), so it works as a rotoscoping / reference layer, and in a movie as a normal clip layer.

- **Scene**: layer `type:'video'` (icon `vid`, row built by `audRow`, lane classes `lane aud vid`, clips `.aclip.vc`). `isAL(l)` is true for audio **and** video layers and is used wherever clips (not frames) are handled: the video layer keeps its clips in `layer.aclips` (`{id,src,t,o,d}`, seconds, same as audio), so select, drag (only between layers of the **same type**), trim, slice (Shift+S slices audio and video clips), copy / paste (clips remember their layer type, `ty`), delete, duplicate layer, lock, rectangle select and drop all share the audio code. Row: reorder grip, type icon, name, **opacity** box (not volume), visibility, mute, lock, options. No onion skin, no alpha lock.
- **Sources** live in `doc.aud[id] = {url (data URL), dur, name, v:1, w, h, th (jpeg poster)}`, beside the sounds (so `docJSON`, undo and `restore` keep them with no extra code). The sound is decoded from the same file with `decodeAudioData` into `AUDIO.buf` (plays through `audioGo` / `mvAudio`, waveform on the clip); a video without sound (or one the browser cannot decode) goes into `AUDIO.no` and is silent. Layer `vol` stays 1; mute is the only sound control.
- **Picture**: one hidden `<video>` per layer + source (`VID`, `vidEl(key,id,a)`, blob URLs in `VBU`, made from the data URL with `fetch` on first use). `paint()` calls `vdraw` for video layers (fitted inside the canvas area, overscan excluded, layer opacity); `vidSync` parks the element on the frame when paused or lets it play (drift corrected) while `S.play` / `MV.play`; `vidRedraw` repaints when a seek finishes (not while playing or exporting). `audioStop()` also pauses every video.
- **Import**: `vidPick` / `vidImport` (button, double-click an empty video lane, drop files on the timeline; `vidFiles`). Max **150 MB** per file (`VMAX`), because the file is stored inside the project. The first import extends the scene's end marker if the video is longer, with a notice. Formats are whatever the browser plays (WebM, MP4 / H.264 and MOV usually).
- **Export (scene)**: PNG / GIF / WebM wait for the right video frame before drawing each frame (`xVid`); WebM includes the video's sound (`audStream`).
- **Movie**: track `type:'video'` (row = scene layer row: opacity, visibility, mute; icon `vid`; clip class `mc au vd`). Drawn by `mvFrame` through `mvVdraw` (fitted inside the movie frame, top track on top); `mvVsrc` handles looping (a clip stretched past the video repeats it). Import: `mvVidPick` / `mvVidImport` (button, drop on the timeline; goes to the selected video track, else the first, else a new one on top). Scenes placed in a movie also play their own video layers (`mvSf`, `mvVidPrep`).
- **Video transform panel** (`VX.mk`, `.vxp`; one instance in `#stage`, one in `#mvs`, identical look): appears at the top left of the view (moved down, not overlapped, below the floating tool options bar `#sub` and the brush panel `#bp` whenever those are visible, via `p.pos()`) while one or more video clips are selected (scene `S.asel`, movie `MV.sel`; locked layers ignored). Same height / padding / border / shadow as the tool options bar `#sub`. Fields: X / Y (pixels), Scale %, Rotate °, then icon buttons Flip H / Flip V (the Transform tool's `I.fh` / `I.fv`) and Reset (`I.vxr`, clears every transformation). With several clips selected a field shows `—` when values differ; typing sets it on all. Stored per clip as `px`,`py`,`rot` (deg),`sc` (1 = 100%),`fh`,`fv` (all optional, default none); drawn by `vxPaint` (about the picture centre) in `vdraw` / `mvVdraw`; movie scales px/py by W/d.w. One undo step per edit; copied with the clip. There is no Move tool button / shortcut any more. **On-canvas transform** (`vxDrag`, `VXE_S` scene / `VXE_M` movie, overlay drawn with the same `drawXf` / `xfHit` / `xfHandles` as the Transform tool; movie overlay canvas `#mvo`, `mvOv()`): selected videos that are under the playhead (scene: active layer must be the video layer) get the transform rectangle. Drag body = move, corners / edges = scale (single clip: free, Shift = proportional; stored as `sc` + `sy`, `sy` = extra vertical factor, default 1), ring outside a corner or top handle = rotate. Several clips: one bounding rectangle, proportional scale only, moves / rotates all. One undo step per drag. `xfHit` / `xfHandles` / `drawXf` take optional quad and zoom arguments.
- Shortcut ids (no key by default): `lvid` Add video layer, `impv` Import video, in `SC_DEF` / `SCF` / `act` / `MVK`; toolbar buttons `lvid` / `impv` (scene), `tvid` / `impv` (movie).
- Not done yet: volume per video layer / clip, playback speed, other fit modes (always contain), cropping, onion skin of a video, a video-only trim of the picture without the sound.


## Testing tip

Headless Chromium (Playwright) works. For `file://` testing of either app file, delete `showSaveFilePicker`, `showOpenFilePicker` and `showDirectoryPicker` in an init script so the app takes its non-file-system path; then click `#nw` (new project) and the dialog's `button[value=ok]`. Blur the focused element before sending keys.


## Storage keys
`localStorage` keys used for app settings: `takure.keys`, `takure.loopsel`, `takure.brushes`, `takure.brush`, `takure.brdel`, `takure.defs`, `takure.keyscope`, `takure.textures`, `takure.boilopen`, `takure.boiltab`, `takure.tlfold`, `takure.mvtlfold`, `takure.lyfold`, `takure.subfold`, `takure.cursize`, `takure.curtype`, `takure.curlead`, `takure.braa`, `takure.ctlw`, `takure.onion`, `takure.outside`, `takure.pixels`, `takure.selaa`, `takure.theme`, `takure.hview`, `takure.order`, `takure.mvlv`, `takure.mvlc`, `takure.mvtlh`, `takure.center`. Projects go through the Storage code (files in a folder via the File System Access API), never browser storage.

## Recent changes

- **Camera layer** (scene): keys on a `camera` layer (`layer.keys`, own slim key row, Linear / Ease with separate ease in / out + optional handles), camera view toggle (`S.cv`), key jump shortcuts, applied by `paintAll` in playback, export and the movie; see Takure-Animate.md > Camera layer. Core: `camOf`, `camItem`, `camEnsure`, `CAMZ`.
- Boiling lines on vector strokes (`stroke.boil`), with a panel at the right of the canvas.
- Security: project files are cleaned while parsing (`safeJSON`); use it for any new place that reads a `.takure` file.
- Brush textures; vector strokes are painted with their full brush; per-frame vector render cache; history shares stroke node lists (`cl`), so never edit a node list in place.
- Vector strokes: apply a brush and set thickness on picked strokes; scaling no longer changes thickness; strokes store raw pen pressure plus their brush (`br`).
- Split into a launcher + two apps + shared core (`takure-core.js`, `takure-core.css`); notes split per app.
- Saving: `docBlob(d)` (same bytes as `docJSON`) encodes big strings once (`BC`, `blobOf`) and reuses them, so an autosave only re-encodes changed drawings; `blobWarm()` does the first encode in small slices after opening. `render()` is now coalesced to one repaint per animation frame (`render.now()` paints at once; `renderNow` is the body).
- Vector layers: select tool picks / moves / scales / rotates / deletes / copies / recolors strokes, new Node tool (N) edits Bezier anchors and handles; see Takure-Animate.md.
- Vector layers: new Bezier stroke format (breaking, old strokes are skipped), smoothing on pen-up, pen pressure width, cutting eraser; see Takure-Animate.md.
- Idle pre-render (`IW` in `takure-core.js`): when the pointer and keys have been still for 0.9 s, the loop's frames are painted one drawing at a time into the vector render cache (`VFC`), so Play starts at once; it restarts when the scene signature changes, stops at 70% of `VFMAX`, and is off with a camera layer or video. `play()` waits for all frames up to 12 s (press Play again to cancel). Stamped brush strokes cost about 1-3 ms each to build, plain lines about 0.1 ms.
- Stamped brushes and boil (issue #85, `vHard`, `HB`, `hbFill`, `tools/brushes.py`): the ribbon fast path above only applies to antialiased plain round brushes, which is just 'Liner' among the built-in brushes; Basic (the default) and Ink are aliased (`aa:false`), the others have textures, scatter, soft edges or opacity-by-pressure and are stamped dab by dab. Measured with `python3 tools/brushes.py` (300 boiling strokes, one cold paint, 1280x720): Basic 184 -> 51 ms, Ink 143 -> 36 ms, Liner 24 ms, Marker 237, Soft round 510, Airbrush 390, Chalk 350, Wash 750, Sketch 760, Pencil 990 (these still stamp). The aliased plain brushes (`vHard`: no tip, texture, dual, scatter, opacity by pressure, soft edge, max opacity 100) collect the pixel rows of all dabs of a stroke (`HB`), merge them into a few spans per row and fill once (the raster cost was thousands of overlapping 1 px rects per stroke), and when the target canvas has a whole-pixel offset transform they fill straight into it with no scratch canvas. Opaque output is pixel-identical; see-through (`o<1`) differs by at most 2/255. Note `vDab` sets `globalAlpha` on every dab, so the stroke alpha must be set after the dabs. Lesson: test with the brushes the app really ships (`tools/brushes.py`), not only a hand-made brush. Not done: the textured, scattered, soft or pressure-opacity brushes.
- Shapes with a fill (issue #85): the fill is one cheap path fill (about 0.05 ms) that boils with the same `boilPts` as the outline, so it is not what lags; the outline is. Closed boiling outlines were stamped (300 shapes, 190 -> 40 ms cold) and a see-through path with both fill and outline (`o<1`) was composed on a scratch canvas the size of the whole canvas, one per path (300 shapes, 950 -> 100-175 ms); the scratch is now only the path's box (`vBox` through the current transform), pixel-identical output.
- Boiling playback speed (issue #85, `vPlainBoil` / `vRibbon` in `takure-core.js`): a boiling stroke was always stamped (hundreds of dabs plus a scratch-canvas pass per stroke), about 0.7 ms each, so every cold (frame, phase) paint of a drawing with many strokes took hundreds of ms, buffering took seconds, and loops too big for `VFMAX` stuttered on every cache miss. Every stroke drawn in the app carries a full brush (`brNorm`, stamp spacing `sp` 10 by default), so the fast-path test (`vPlain`) looks at what the brush does, not at whether it has a spacing: hard, round, no tip, texture, dual tip, scatter, jitter, opacity by pressure or max opacity below 100, and `sp` up to 25. Such a stroke that is a single open contour and has no blob thickness is painted as one filled ribbon along the boiled points, 5x quicker; the radius is widened by 0.2 px because stacked antialiased dabs came out that much bolder (mean coverage within a few % of the stamped result, edge pixels differ at antialiasing level). Closed outlines (`z`) use the same ribbon (a closed ring is the ribbon polygon with its two sides running opposite ways); compound contours, real stamped brushes and boils with blob thickness (its bulges come out rounder when stamped) still stamp. Non-boiling strokes are unchanged (cached once per drawing). `tools/boil.py [strokes] [frames] [W] [H] [PQ] [camera scale]` measures it with real brush data: 300 strokes x 24 frames, cold paint 266 -> 54 ms; 1500 x 24 buffering 22.6 -> 2.9 s; camera zoomed 2x 15 -> 47 fps; 300 x 48 at 1920x1080 (cache overflows) 28 -> 45 fps (60 at Playback quality 50%). Lesson: a benchmark scene must use strokes the app really produces (`vBr(...)` brush), the first version of this fix measured strokes with no brush and never applied to real ones. Not done: when the loop still exceeds `VFMAX` each miss costs one cold paint (about 50 ms for 300 strokes); textured or tipped brushes and blob boils are still stamped.
- Boil phases while paused (`BW`, `bwPhases` in `takure-core.js`): a vector layer whose boiling is playing (`boilStop` 0) while the animation is not follows the clock, through `n` phases per drawing (`boilPhase`), and each (drawing, phase) used to be painted when it first showed: 120-175 ms per phase for 1500 boiling strokes at 1280x720, so three stutters on every new frame. The idle timer now paints every phase of the current frame, then the frames next to it, outward over the whole range, into the render cache (a 1x1 canvas as target, only `vecFrame` is called), 25 ms at a time, once the pointer and keys have been still for 0.5 s; the phase list is worked out frame by frame so a long animation costs nothing up front, and it stops at 70% of `VFMAX`. It works with a camera layer (the editor view has no camera). Measured: first visit to a frame after 9 s idle 120 ms -> 0.8 ms per phase. The playback idle pre-render (`IW`) only caches the one phase playback shows per frame (the boil clock is the frame time) and is skipped with a camera or video layer, so it does not help the paused boil.
- Camera zoom, painting straight and culling (`vCull` in `takure-core.js`): under a camera zoomed in more than 2x (or while the zoomed caches of a loop do not fit, `ZOFF`) a vector drawing is painted straight, and now only the strokes whose box (`vBox`, which includes width and boil) can reach the canvas under the current transform are painted: deep camera zoom (3-7x, random pan and rotation, 1500 strokes per frame at 1920x1080) 17 -> 44 fps. Still slow: when the camera animates between 1x and 2x on a heavy drawing, the zoomed caches are whole-frame canvases at 1.25 / 1.5 / 2x, so a 24-frame 1080p loop needs more than `VFMAX` and drawings are painted cold on every loop (1500 strokes, rough camera: 10 fps at Full, 16 at 50%, 49 at 25%); the fix for that is Playback quality (the cache holds 1/PQ^2 times more), a cache cropped to the part in view would be the next step. The FPS readout shows the quality in use (`52 fps · 25%`) when it is below 100%.
- Playback quality (Settings > Timeline, Takure Animate only, saved in `localStorage` `takure.pq`: Full / 75% / 50% / 25%; `PQ`, `RS`, `rsApply`, `rsOf`, `vScale` in `takure-core.js`): while playing, the picture is rendered into a canvas bitmap `PQ` times the project size, shown at full size through the canvas's CSS size, so the pointer mapping and layout do not change. `RS` is the scale in use (`PQ` while `S.play`, else 1): `paintAll` sets the base transform to it for the shown canvas and the buffering canvas `WS`, and vector drawings are cached at that scale (`vecDraw` takes the `vecZ` path while `RS<1`; `vScale` = camera zoom x `RS`, in 1/8 steps up to 1, then 1.25 / 1.5 / 2, else painted straight), so the render cache (`VFMAX` counts real pixels) holds about 1/PQ^2 times more drawings. The idle pre-render builds its caches at `PQ` as well. Editing, a paused camera view and export always use scale 1; `play()` calls `rsApply()` on start and stop (resizing the bitmap clears it, so start repaints at once). `tools/boil.py [strokes] [frames] [W] [H] [PQ] [camera scale]` benchmarks it: 300 strokes x 24 frames with the camera zoomed 2x: 50 fps (p95 33 ms) at Full, 60 fps at 75% / 50% / 25%; 300 x 48 at 1920x1080 (cache overflows at Full): 50 -> 60 fps at 50%, cache 48 -> 27 Mpx with all 49 drawings kept. Raster layers are drawn scaled down from their full-size images (no mip cache yet).
- Playback buffering: `play()` decodes about half a second of frames ahead of the playhead (`pending(t)`, `ahead`, wraps when looping) and starts frames + sound once the first 3 frames are loaded (1.5 s at most); `img()` calls `decode()` when it creates an image. Headless tests showed 0-1 blank frames either way, so the gain on real hardware is unmeasured.
- Added the Last frame button and shortcut; Movie Maker timeline now pans with the middle mouse button and its wheel over the layer column scrolls (as in Animate).

## Performance and architecture notes

- **History** (`snap` / `restore`, `cl`, `sj`): a snapshot is a structural copy of the scene in which strings (frame images, `f.img`) are shared by reference, so it costs the size of the structure, not of the pixels. Never go back to `JSON.stringify` for history. Movie history (`mvJ`) is separate and small.
- **Autosave** (`save`): waits 3x the last save time (600 ms to 8 s). `Store.put` writes `docBlob(d)`: JSON text plus cached Blobs of the big strings (key = length + 32 chars from the middle, checked with `===`; unused entries are dropped after each build). File format unchanged. Still in memory: every drawing is a data-URL string in the heap (the Blobs add a copy the browser may keep off-heap); the per-frame format below removes that.
- **Image cache** (`IC`, `img`): LRU, drops the 100 oldest entries over 400 instead of clearing all.
- **Benchmark baseline** (`tools/bench.py`, 4 layers x 60 full-HD frames, 282 MB scene): snapshot 842 ms -> 2 ms, undo 1129 ms -> 64 ms, memory 2.3 GB -> 0.57 GB. After `docBlob`: first save 900 ms (once, spread out by `blobWarm`), next saves ~15 ms, one changed frame ~17 ms; render ~8 ms per frame. `bench.py` also checks `docBlob` equals `docJSON` byte for byte.
- **Dev tools** (`tools/`, not part of the app, need Python + Playwright): `bench.py` timings, `func.py` draw / undo / redo test. Run after any core change.

## Status and next steps (handoff)

**State**: Takure is a static web app (no build, no dependencies): `index.html` launcher, Takure Animate (scene app), Takure Movie Maker (movie app), shared `takure-core.js` / `takure-core.css`. Both apps are tested to load without console errors and to draw / undo / redo correctly (`tools/func.py`).

**Done in the performance pass**: structural history snapshots, adaptive autosave, LRU image cache (see above).

**Known slow spots** (measure with `tools/bench.py` before and after any change):
1. ~~Saving re-serialized every frame~~ done (`docBlob`). Left: the file is still rewritten whole on each save (disk write of the full size) and the first encode of a huge scene.
2. Frames live as data-URL strings; the image cache is keyed by the full string and decodes asynchronously, so playback can stall when the cache is cold.
3. Render repaints every layer each call (about 8 ms per frame on 4 HD layers); calls are coalesced to one per animation frame, but non-active layers are not cached while drawing.
4. The timeline is rebuilt with `innerHTML` on every change (`tl()`).
5. Architecture: core is 740 dense lines with global mutable state (`S`, `MV`); no modules, no unit tests.

**Next steps, in order**
1. Per-frame storage: frames as `Blob` / `ImageBitmap` keyed by frame id, PNG encoded only when saving and only when changed; file format version field (old files need not stay readable, see the compatibility rule). Touches `Store.put`, `open`, `docJSON`, `img`, `xPreload`, export and the movie's scene loading (`MVS`).
2. ~~Render coalescing~~ and ~~playback pre-decode~~ done. Left: cache of non-active layers while drawing.
3. Timeline DOM diffing instead of `innerHTML`.
4. Prettier reformat, then split the core into ES modules (state, model, history, renderer, storage, shortcuts, export, UI), loadable without a bundler.
5. Unit tests for the pure logic (clip and cycle math, timing, history) and a browser smoke test for open / draw / save / export.

**Branches**: keep the count low. If an update, feature or bug fix relates to an existing branch (see `git branch -a` and the open pull requests), commit to that branch and update its pull request instead of opening a new one; only unrelated work gets a new branch (see `CLAUDE.md`).

**Working rules for a new chat**: import `Takure.md`, the notes file of the app being changed and its HTML file (plus the core files for shared changes). Run `tools/func.py` and `tools/bench.py` after any core change. Update the matching notes file in the same turn.
