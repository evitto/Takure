# TAKURE — OFFICIAL USER GUIDE

An interactive, offline-friendly guide to Takure Animate and Takure Movie Maker.
Open it online at https://evitto.github.io/Takure/manual/

## Run it
It is a static website with no build step and no dependencies.
- Open `index.html` in a browser, or
- serve the folder: `python3 -m http.server` and open http://localhost:8000/manual/ from the repository root.

## Host it
Upload the `manual/` folder to any static host. On GitHub Pages it is served together with the app. Links use `#/page/section`, so no server settings are needed.

## Folder structure
- `index.html` page shell
- `css/guide.css` styles, light and dark themes
- `js/app.js` router, navigation, table of contents; `js/search.js` search; `js/components.js` screenshots, tutorials, tooltips, shortcut table
- `content/nav.js` chapter order; `content/<chapter>.js` one file per chapter; `content/glossary.js` terms; `content/shortcuts.js` key list (from `SC_DEF` in `takure-core.js`); `content/shots.js` screenshot sizes and annotations
- `assets/screens/` real screenshots of the app (WebP)

## Edit it
Add a chapter: create `content/<id>.js` calling `page(id, summary, html)`, add it to `nav.js` and to the script list in `index.html`.
Markup helpers: `<div data-shot="name" data-cap="...">`, `data-marks`, `data-compare="a,b"`, `data-gallery`, `<dfn>term</dfn>`, `<kbd>`, `<ol class="tutorial">`.
