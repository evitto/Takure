# Takure: working rules

- Read `docs/Takure.md` first (architecture, performance notes, working rules); the notes file of the app being changed is `docs/Takure-Animate.md`, `docs/Takure-MovieMaker.md` or `docs/Takure-Paint.md` (Takure Paint is a separate app with its own scripts; run `tools/paint.py` after changing it).
- **Keep the number of branches low.** Before creating a branch, check `git branch -a` and the open pull requests. If the update, feature or bug fix relates to an already existing branch, commit to that branch and update its pull request (title and description) instead of creating a new branch. Only unrelated work gets a new branch.
- Run `tools/func.py` and `tools/bench.py` after any core change (and the other scripts in `tools/` that touch the code you changed); `tools/func.py` writes a screenshot to `draw.png`, which git ignores, so there is nothing to restore before committing.
- Update the matching notes file in the same change.
