page('interface','A map of the drawing screen and the movie screen.',`
<h1>Interface Overview</h1>
<p>Both apps follow the same pattern: tools on top, your picture in the middle and time at the bottom. Press a number to highlight that area.</p>
<h2 id="animate-screen">Takure Animate</h2>
<div data-shot="workspace" data-marks data-cap="The drawing screen."></div>
<h3 id="top-toolbar">Top toolbar</h3>
<div data-shot="top-toolbar" data-cap="Projects, save, tools, color, undo and view buttons."></div>
<p>From left to right: Projects, Save, Brush, Eraser, Fill, Color picker, Select, Transform, Edit nodes, Zoom, Color, Undo, Redo, Mirror view, Rotate view, Zoom in, Zoom out, Fit to screen, Actual pixels, Full screen and Settings. Point at a button to see its name and shortcut.</p>
<h3 id="timeline-toolbar">Timeline toolbar</h3>
<div data-shot="timeline" data-cap="The timeline toolbar, the ruler and the layer rows."></div>
<p>Add raster, vector, audio and video layers; import audio and video; slice; new, duplicate and delete frame; insert and remove time; onion skin; playback; FPS; and timeline zoom.</p>
<h2 id="movie-screen">Takure Movie Maker</h2>
<div data-shot="movie-workspace" data-marks data-cap="The movie screen."></div>
<h2 id="folding">Making room</h2>
<ul>
<li>Drag the bar above the timeline to change its height. Drag it very low, or press the fold button on the ruler row, to hide it. A button at the bottom brings it back.</li>
<li>The other fold button on the ruler row shrinks the layer column to icons. You can also drag the column's right edge.</li>
<li><strong>Clean screen</strong> (<kbd>F</kbd>) hides the toolbars. Press <kbd>F</kbd> or <kbd>Esc</kbd> to come back.</li>
<li><strong>Full screen</strong> does the same and also asks the browser for full screen. The Takure button in the corner leaves it.</li>
</ul>
<h2 id="settings">Settings</h2>
<p>Press the gear button or <kbd>K</kbd>. The tabs are General, Canvas, Cursor, Pen, Timeline, Onion skin, Export, Shortcuts, Theme, Appearance and About. Movie Maker shows only the tabs that apply to movies.</p>
<div data-gallery="set-general|General: saving, storage and off-canvas color;set-canvas|Canvas: size, background, overscan, finger drawing;set-cursor|Cursor: cursor type and size on cursor;set-pen|Pen: fewer vertices for vector strokes;set-timeline|Timeline: FPS, loop and zoom;set-onion|Onion skin colors and opacity;set-appearance|Appearance: theme and floating menu size;set-shortcuts|Shortcuts: change, import and export keys"></div>
<h2 id="themes">Light and dark theme</h2>
<p>Open Settings, Theme. Pick a preset (Dark, Light, Dirty white, Midnight, Mocha or Black), drag the accent color slider (Reset goes back to blue).</p>
<p>Open Settings, Appearance to choose the interface size from the list (80% to 150%). On small windows the size is limited so the panels still fit. The size scales the toolbars, panels, menus, dialogs, the onion skin and frame selection bars and the timeline; only the canvas keeps its size. It applies to the home page, Takure Animate, Movie Maker and Takure Paint. The same tab has two tickboxes, <strong>Wrap top toolbar</strong> and <strong>Wrap timeline toolbar</strong>, for small screens: off, the toolbar scrolls sideways; on, its buttons continue on a new line. The page itself cannot be pinch-zoomed; only the canvas zooms.</p>
<div data-compare="workspace,light-theme" data-labels="Dark,Light" data-cap="The same screen in both themes."></div>
`);
