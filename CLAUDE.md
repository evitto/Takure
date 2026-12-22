# Takure: working rules

- Read `docs/Takure.md` first (architecture, performance notes, working rules); the notes file of the app being changed is `docs/Takure-Animate.md`, `docs/Takure-MovieMaker.md` or `docs/Takure-Paint.md` (Takure Paint is a separate app with its own scripts; run `tools/paint.py` after changing it).
- **Keep the number of branches low.** Before creating a branch, check `git branch -a` and the open pull requests. If the update, feature or bug fix relates to an already existing branch, commit to that branch and update its pull request (title and description) instead of creating a new branch. Only unrelated work gets a new branch.
- Run `tools/func.py` and `tools/bench.py` after any core change (and the other scripts in `tools/` that touch the code you changed); `tools/func.py` writes a screenshot to `draw.png`, which git ignores, so there is nothing to restore before committing.
- Update the matching notes file in the same change.
- Run `tools/layout.py` after any UI change and follow the UI layout rules below.

## UI layout rules (every change that adds or moves UI)

Nothing may overlap, be cropped, sit outside the window or be unreachable, on a phone, an iPad and a desktop (360x640, 390x844, 844x390, 768x1024, 1024x768, 1180x820, 1920x1080).

- **Anchor panels to the canvas area, like the Stroke & Fill / Boiling panel**: its corner (`#stage` rectangle plus 8px) at the real screen position, scaled with `transform` by the interface size (never `zoom`, never a position computed from the toolbar height). Divide max-width / max-height by the interface size (`UIZ()`).
- **Never hard-code positions that depend on another element's size.** A floating panel is placed from the real rectangle of what it floats under or beside (`getBoundingClientRect()` of the bar, like `subTop()`, `boilPos()`, `npPos()`), refreshed on `resize`, `visualViewport` resize and `ResizeObserver`; a fixed `top:48px` breaks as soon as the toolbar is taller (iPad zoom, text size).
- **Panels size to their content but never past the window**: `width:max-content` with `max-width:calc(100% - 16px)` and `max-height` with `overflow:auto`; a row of tool options never wraps or is cut off: if any tool panel would be cropped or does not fit the canvas area at the current interface size, **all** the tool panels use the compact (small screen) layout (`html.cmp`, `cmpUpd()`); a new panel is added to `cmpUpd()`'s list. No fixed pixel widths for rows of controls.
- **Floating panels must not cover each other or the bars they belong to.** Two panels open at once stack or move (`top = bottom of the one above + 8`); a panel never sits on the timeline or on a toolbar it needs.
- **Everything must stay reachable.** A bar wider than the window either wraps or scrolls with a visible cue; a tall column (sidebar, panel) scrolls or folds on a short window (landscape phone). Buttons need a touch target of about 36px or more on touch screens.
- **Test it, do not guess**: run `python3 tools/layout.py` (all apps, all sizes, and interface sizes 110 / 125 / 150) and also look at screenshots of the changed UI at a phone, an iPad and a desktop size, in light and dark. A change must not add a finding to `tools/layout.py`; known findings are listed in the notes file of the app until fixed.
- Add the new panel or state to the `CASES` list of `tools/layout.py` in the same change.
