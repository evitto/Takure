page('drawing-tools','Brush, eraser, shapes and straight lines, fill, color picker and color.',`
<h1>Drawing Tools</h1>
<p>Pick a tool on the top toolbar. Its settings appear in a small floating bar at the top left of the canvas.</p>
<h2 id="brush">Brush and eraser</h2>
<p>The brush (<kbd>B</kbd>) paints and the eraser (<kbd>E</kbd>) removes. Each has its own size, hardness and opacity. <kbd>[</kbd> and <kbd>]</kbd> change the size. The eraser can link its size, hardness or opacity to the brush.</p>
<div data-compare="erase-before,erase-after" data-cap="Erasing across two shapes."></div>
<h2 id="shapes">Lines and shapes</h2>
<p>The first button in the tool bar changes the shape. Or use the keys: <kbd>1</kbd> freehand, <kbd>2</kbd> line, <kbd>3</kbd> rectangle, <kbd>4</kbd> circle. Drag on the canvas to draw it.</p>
<div data-shot="shapes" data-cap="A line, a rectangle and a circle."></div>
<h3 id="shift">Straight lines with Shift</h3>
<ul>
<li>Hold <strong>Shift</strong> while drawing to keep the stroke exactly horizontal or vertical on screen.</li>
<li>Click once, then <strong>Shift+click</strong> somewhere else to join the two points with a straight line.</li>
<li>All strokes made during one Shift hold undo in a single step.</li>
</ul>
<h2 id="fill">Fill</h2>
<p>The fill bucket (<kbd>G</kbd>) fills the area you click.</p>
<div data-compare="fill-before,fill-after" data-cap="One click inside the outline fills the ball."></div>
<table><thead><tr><th>Option</th><th>What it does</th></tr></thead><tbody>
<tr><td>Gap</td><td>Closes small openings in outlines, so color does not leak out.</td></tr>
<tr><td>Expand</td><td>Grows the filled area, to tuck it under the line.</td></tr>
<tr><td>Tolerance</td><td>How different a pixel's color may be and still be filled (raster layers).</td></tr>
<tr><td>Current layer / All visible layers</td><td>Which outlines the fill respects.</td></tr>
<tr><td>Continuous / Not continuous</td><td>Fill only the connected area, or matching areas everywhere.</td></tr>
</tbody></table>
<h2 id="color">Color and color picker</h2>
<p>The top toolbar has two overlapping color squares. The front one is the color you draw with, the back one is a second color, and the arrows button beside them swaps the two. Press either square to open the color panel and change it: a color field, hue slider, HEX and RGB boxes, opacity and swatches. Palette colors belong to the project. The color picker (<kbd>I</kbd>) takes a color from the canvas.</p>
<p>The color panel has a <strong>dropper</strong> button. Press it, then press or drag on the canvas: a magnifier shows the pixel you will get (above your finger on a touch screen). Let go to take the color; the panel stays open. Pressing outside the panel without the dropper closes it.</p>
<div data-shot="color-panel" data-cap="The color panel."></div>
<h2 id="cursor">Size on cursor</h2>
<p><kbd>Caps Lock</kbd> cycles how the brush size shows on the pointer: off, show size without the cursor, or both. Settings, Cursor has the same choice and the cursor type (system, predicted or none).</p>
<div class="note"><p>Video layers cannot be drawn on, and neither can a <a href="#/layers/lock">locked layer</a>.</p></div>
`);
