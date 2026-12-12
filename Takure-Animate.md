# Takure Animate — notes (scene app)

Read `Takure.md` first (shared rules, file layout, navigation rule). This file holds what is specific to the scene app. Files: `takure-animate.html` (scene code + New scene dialog), shared `takure-core.js` / `takure-core.css`.

## What is in `takure-animate.html`
Sections of its inline script, in order: Timeline UI (layers, frames, clips, cycles UI, audio clip dragging, rectangle select, zoom, layer reorder, opacity widget), Workspace toolbars (`#top`, `#sub`, `#tb`, `tool(name)`, `act(name)`, `ui()`), Drawing + selection + input (brush engine and brush panel, brush export / import, fill, selection masks, Transform, stage pointer events, zoom tool, paste / drop images), then the New scene dialog wiring, the home `+` button and `Store.init()`.

- Toolbars: `#top` (main), `#sub` (tool options), `#tb` (timeline). Settings tabs: General, Canvas, Cursor, Timeline, Onion skin, Export, Shortcuts, Appearance, About.
- A scene editor change that the movie editor also needs (renderer, clip model, audio / video layers, shortcuts, settings) goes in `takure-core.js`, not here.

## Requirements the user has specified

Treat this as the spec. When touching one of these areas, check the code still matches it.

**Projects and files**
- Default tool when a project opens: brush (lasso stays the default selection mode).
- Overscan is set at creation or in project settings; default 300 px on all sides.
- "Off-canvas area color" is a General setting, default `#2d2d2d`, applied app-wide, so Settings must be reachable from the project management page.
- Project cards: thumbnail, then name and details below it, then a 3-dot menu with Rename, Duplicate, Export, Delete. Details: date · size · fps on the first line, then **frame count** (scenes) or **length m:ss** (movies) and **file size** on the second (`cardInfo`, `fmtSize`). The file name is not shown on the card (the name already is the file name). Size, frame count and length are kept in the file record's meta (`Store.meta(d,sz)`) so locked cards show them too.
- Export (also in Settings): project file (`.takure`), current frame PNG, animated GIF, video WebM.

**Canvas and view**
- Rotate canvas tool: shortcut `R`, `Esc` restores rotation; distinct from rotating the whole project. Shows a minimalist protractor at screen center (visible on white); holding Shift snaps to 15°.
- Mirror view is a toggle (highlighted when on) so the original orientation is clear. F2 mirrors across the canvas's own axis (the toggle). **Shift+F2** (`flipv`) mirrors the whole view across the screen's vertical axis through the view center, whatever the rotation: it toggles `S.flip`, negates `S.rot` and `S.px` in one step (so it is the same mirror image the screen shows, and pressing it twice returns). In the movie editor both keys do the same (no rotation there).
- Zoom: Ctrl+= / Ctrl+- . Canvas: keyboard zoom around view center, wheel around the mouse, middle-mouse pan. Timeline: keyboard zoom follows the "Zoom around" setting, wheel around the mouse, middle-mouse pan.
- Brush / eraser size on cursor: three modes, **Disabled**, **Hide cursor, show size**, **Keep cursor, show size** (`S.cs` 0 / 1 / 2, saved in `takure.cursize`, `curSet`, `curUpd`). Settings > Cursor has a dropdown, next to the cursor type (`S.ct`, saved in `takure.curtype`): **System cursor** (default, and always used on vector layers, without prediction; the ring is an SVG `cursor` image, `curImg`; rings over 125 px fall back to the predicted element), **Predicted** (element drawn ahead of the pointer, lead in ms in `takure.curlead`, `curPredict`) and **None** (no prediction: element at the last pointer position); the shortcut (Caps Lock, counts a press when the lock state changes, so it works on Windows and macOS) cycles the modes and shows a notification with the mode now active.
- Right-click on the canvas shows a quick-tools menu.

**Tools**
- Selection: Ctrl+X cut, Ctrl+C copy, Ctrl+V paste (center), Ctrl+Shift+V paste in the same place, Ctrl+T transform.
- Transform: scaling by a corner or edge handle is free by default; the Proportional toggle in the transform options keeps it on, and holding Shift turns it on temporarily while dragging (`S.xp||e.shiftKey` in the stage `pointermove`).
- Selection: a mode dropdown in the select tool's options (New / Add / Subtract). New: every click starts a fresh selection. Holding Shift adds, holding Alt subtracts, then it returns to the chosen mode on release (the button icon shows the mode in force). Select all icon is "A", Invert is "I".
- Selection is a pixel **mask** (`{m:'mask',c,x,y,w,h}`) after add/subtract, after moving, and after Transform. Select → Transform → Select keeps the (warped) mask. Moving a selection trims it to the pixels it holds (transparent parts dropped). The area outside the selection stays dimmed with any tool while a selection exists. The outline is animated marching ants (white line + crawling black dashes, `antLoop`). Brush, eraser and fill only change pixels inside the selection (`S.sc` clip from `selRuns`, `floodSel`).
- Fill: options for gap, expand, tolerance; affect current layer or all visible layers; continuous or not.
- Brush and eraser: **Shift + press** with a start point (`S.lp`, same layer and frame) at once draws a free-angle straight line from it to the pressed point (`shiftLine`). Releasing there is a Shift + click. Holding and dragging on continues as a horizontal / vertical stroke from the pressed point. With no start point, the press just begins there. A click (dot), a Shift line or a Shift-constrained stroke (`S.shu`) leaves a start point; a freehand stroke (`S.mvd`) clears it. Works for raster and vector layers.
- Undo: every brush / eraser press made during one continuous Shift hold is **one undo step** (`S.sg`, set in the stage `pointerdown`). Releasing Shift, losing window focus, or any other history change (including undo) ends the group.
- Brush and eraser: holding Shift while drawing snaps the stroke to a horizontal or vertical line **as seen on screen**, whatever the view rotation or mirroring (`snapShift`): the axis is picked after ~6 px of movement and held while Shift stays down; releasing Shift resumes free drawing.
- Brush and eraser have separate size and opacity controls. The eraser has two toggles: link to brush size, link to brush opacity. `[` and `]` change size.

**Layers and timeline**
- Per-layer alpha lock, button next to Visibility.
- Opacity fill UI in the layer row uses the layer's color.
- **Lock layer** (`layer.locked`, separate from alpha lock `layer.lock`): padlock button right after onion skin on every layer row (audio rows: before the options button). When locked, the row shows only the reorder handle, name and the unlock button (everything else hidden by `.ctl.lk`; the handle is always visible and reordering still works), and a thick diagonal hatch (`.lkh`) covers the whole lane. A locked layer cannot be drawn on, erased, filled, selected into, transformed, pasted into, cut or deleted from, its frames cannot be moved, held, duplicated, deleted or renamed, and the picker still works. Clicking its lane only moves the playhead. Insert/remove time still ripples through it. Shortcut `Lock layer` (no key by default). The alpha lock icon is now a checker square so it differs from the padlock.
- Layer color palette is project-specific, not global.
- Timeline frame/time numbers must not be text-selectable.

**Frame cycles**
- Make: select 2+ frames on one layer, right-click > **Cycle frames**. They must be next to each other (no gaps, no unselected frames between), otherwise a note explains. No cycles inside cycles.
- A cycle is one block on the timeline: hold longer / shorter (right edge, = / -, Set timing), move, copy, duplicate, delete like a frame. Longer repeats the frames in a loop; shorter cuts them off. A note appears when whole frames get cut off.
- **Break cycle** (right-click): the whole current stretch becomes ordinary frames, repeats as independent copies. Frames cut off by a shorter cycle are removed, with a note.
- **Edit cycle** (double-click the cycle, or right-click): other frames are dimmed, the cycle's frames show one by one, repeats are hatched and read-only, a blue line marks the cycle's length. Only the first run is editable: draw, hold, delete, duplicate, new frame, drag to reorder. The cycle's length never changes while editing; change it outside. Leave with Done (floating pill), Esc, or right-click > Done editing cycle. Play, paste, layer actions and insert / remove time also leave it.
- Outside Edit cycle, a cycle cannot be drawn on, erased, filled, transformed, pasted into or cut from.
- Data: `{id,d,f,cy:[{id,d,f}]}`; `f` is an empty stand-in, `cy` holds the real frames. Use `fa()` for the drawing at a time and `framesOf(l)` for all drawings, never `clip.f` alone. Edit state is `S.ce`.

**Onion skin editing (out of peg)**
- Right-click a visible (on) button in the onion skin panel (`#op`): **Edit out of peg** / **Reset** (Reset greyed when that onion skin is unedited). Acts on the current layer's frame at that offset (`onionAt`).
- Edit out of peg opens the same Transform handles (S.xf with `on:1`) on that drawing's ink box, but only changes how it shows as an onion skin: stored as `frame.oq={b:box,q:quad}` (saved with the project, copied with the frame), never the drawing. Works on raster and vector layers. No interpolation or antialiasing: the Antialiasing checkbox and interpolation select are hidden in this mode and the warp is always nearest-pixel (`ghost` forces `S.saa=0`). A **Done** button (`#oed`) sits at the right end of the transform options panel while editing. Finish with Done, Esc, or by switching tool, frame or layer; the previously used tool comes back (`S.oeT`) (`commitFloat` → `oeCommit`, one undo step). A quad equal to the box removes `oq`.
- A button at the left of the panel (`data-pg`, `S.on.pg`, default on, saved in `takure.onion`) shows / hides all out-of-peg transforms on onion skins (icon filled when on). Starting an edit turns it on.
- An edited onion skin shows a white dot at the centre of its panel button (`opDots`, class `ed`, refreshed in `render`).
- Limit: `oq.b` is the box taken when first edited; if the drawing later changes outside it, that part is cropped in the onion skin until Reset.

**Playback**
- Settings > Timeline > **Play selected frames only**, default **on** (`takure.loopsel`, `playRange()`): with 2+ frames, or a cycle, selected, play stays between the first and last selected frame. A single ordinary frame selected plays the normal start–end range. The Loop button decides whether it repeats.

**Vector layers**
- Stroke format (old `{pts}` strokes are skipped and no longer drawn): `{c,o,s,br?,z?,k:[node]}`, node `[x,y,p,ix,iy,ox,oy]` = anchor, raw pen pressure `p`, in-handle, out-handle (absolute). `br={id,name,ps,pmin,pmax}` is a copy of the applied brush's size-pressure settings (`vBr`), so it travels with the file; put texture settings here later. Strokes saved without `br` use `p` as the width factor and look as before. Segment i to i+1 is the cubic (anchor i, out i, in i+1, anchor i+1); `z=1` closes it. Width at a point = `s*vf(stroke,p)`. Code in `takure-core.js` (`vFlat`, `vstroke`, `vec`, `vFit`, `bezSplit`, `bezSub`, `vecErase`), tools in `takure-animate.html` (`vW`, `vTol`, `shpNodes`, `seg`).
- Drawing: raw pen points go in `S.sraw` (not in the file) and are fitted to Bezier curves when the pen lifts (`vFit`, Schneider, tolerance `vTol()` in canvas px: about 1.2 screen px, larger with brush smoothing). Rectangle and circle shapes are exact nodes (circle = 4 nodes with handles). A constant width draws as one stroked path; a pressure width as one filled outline with round ends.
- The vector **eraser cuts** a stroke where it passes (`vecErase`: samples every 1.5 px, cuts at the first / last kept sample, closed strokes become open); slivers under one sample are dropped.
- **Select tool on a vector layer** picks whole strokes (`S.vs={fid,idx}`; `vsGet`, `vHit`, `vTouch`): click, or drag a marquee (lasso / rectangle / ellipse from the select options, New / Shift = Add / Alt = Subtract like raster; a stroke is picked when any part of it is inside). The bounding box has the usual Transform handles (`xfHit`, `drawXf`, `scaleC` / `scaleE`): drag inside to move, corners / edges to scale (**thickness does not change**, only the points move; Shift = proportional), the round handle to rotate (Shift snaps 15°). Delete, Ctrl+X / C (`S.vcb`), Ctrl+V (center) / Ctrl+Shift+V (same place), Ctrl+A, Esc. The color panel recolors the picked strokes and `[` `]` change their size (changes within 1.2 s are one undo step, `vApply`; recolor only fires when the color actually changes, because `ui()` calls `setColor` with the same color). Selection is cleared on undo / redo and when a drawing tool is picked. While strokes are picked (select or node tool), the tool options bar shows **Size** and the **brush button** (`vsPick`, `renderBP`): Size sets the thickness of all picked strokes, and picking a brush in the list applies it to them without changing the painting brush. The list has no editing buttons there (`#bp.pick`). `br` holds all the brush settings (`vBr`): a stroke with them is painted as dabs like the raster brush (`vStamp`: spacing, size / opacity pressure, max opacity, antialiasing, texture); smoothing only acts while drawing. Editing a brush does not change strokes already drawn; pick the brush on them again. Vector drawings are cached per frame (`vecFrame`, cropped to the ink, about 48 million pixels in total), so a layer's opacity now applies to the drawing as a whole, as on raster layers.
- **Brush textures** (like Photoshop): **Import** any image in the brush editor; it is turned to grayscale (max 512 px), black is cut out of the brush and white keeps it. **Invert**, Scale (10 to 400%), Depth, Brightness and Contrast (-100 to 100, applied after Invert, `texGet`); anchored to the canvas. Paper, Grain and Canvas are built in (`texTile`). Imported ones live in `takure.textures`, travel inside `.tkbrush` / `.tkbundle` files (`texture`) and inside the project file for the strokes that use them (`d.texs`, `texSave` / `texLoad` / `texMask` in core). Used by the raster brush (`textured`) and vector strokes, not the eraser.
- **Hardness** (0 to 100%, default 100) in the brush editor: below 100 the dab is solid out to that share of the radius and then fades (`softDab` in core), always antialiased. Works for raster and vector strokes; the eraser follows the selected brush, as it does for spacing and antialiasing.
- **Drawing speed**: a raster stroke is composited once per frame (`S.cmp`); the vector stroke being drawn only stamps its new dabs (`vLive`), and a finished one is added onto the drawing's cache.
- **Pen cursor**: while a pen touches the canvas the app draws its own cursor (`S.pd`), because the system hides it: a dot when Size on cursor is disabled, the size ring otherwise.
- **Stroke preview** at the top of the brush editor (`brPv`), painted by `vStamp` at 1:1 with the brush size capped at 40 px; smoothing is not shown.
- **Node tool** (`N`, toolbar icon, vector layers only): shows anchors (squares) and handles (circles) of the picked strokes. Click a stroke to pick it; drag an anchor (its handles follow) or a handle (a smooth node keeps its other handle opposite, Alt breaks that); Shift+click toggles nodes, a marquee picks nodes; double-click an anchor toggles smooth / corner; double-click a stroke adds a node (`vAddNode`, Bezier split); Delete removes the picked nodes (`vDelNodes`). A double click is two presses within 450 ms and 6 px (`vDbl`), because `pointerdown` has no click count.
- The vector select / node code is one block in `takure-animate.html` (`/* Vector selection and node editing */`) with a capture-phase `pointerdown` on the stage that stops the older handler on vector layers; hooks in the core: `vecOv` (overlay), `vecKey` (cut / copy / select all / delete / Esc / size), `vecApply` (color).
- Still to build, in order: rasterize frame / layer; closed-shape fill; opacity control for picked strokes.

**Shortcuts**
- Customizable in Settings > Shortcuts, with a notice when a new key overlaps an existing one: **Use it for X** / **Keep Y** / **Keep for both**. A shared key is shown in **red** on every action that has it, and pressing it runs all of them, in list order.
- A search filter finds a feature quickly.
- Settings > Shortcuts has **Import** and **Export**. Export shows a file-name input (default "Takure shortcuts"), then saves all bindings as `<name>.takureks` (`{takure:'shortcuts',name,keys}`, `scExport`). Import reads such a file (`.takureks`, or `.json`), replaces the bindings it lists and refuses other files (`#sc_f`).
- The remove control is joined to the shortcut button, not a separate floating ×.

## Brushes and hardness

- 10 starter brushes (`BR_DEF`, fixed `br-` ids). Brushes are global: kept in `localStorage` and in `brushes/brushes.js` (loaded by script tag so it works from `file://`; `brMerge`). Linking that folder from the brush panel (`brLink`) makes the app rewrite it on every change; commit it to keep the brushes in git.
- Hardness sits next to size and opacity (`S.hard`); it overrides the brush's value until another brush is picked, and the eraser keeps its own unless linked.
- Vector strokes paste with Ctrl+V (centre) or Ctrl+Shift+V (in place).
