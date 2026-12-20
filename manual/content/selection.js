page('selection','Select parts of a drawing, then move, scale, rotate, warp, copy and paste them.',`
<h1>Selection and Transformation</h1>
<h2 id="select">Select (raster layers)</h2>
<p>Press <kbd>S</kbd> or <kbd>M</kbd>, choose <strong>Lasso</strong>, <strong>Rectangle</strong> or <strong>Circle</strong> in the tool bar, and drag.</p>
<div data-shot="select" data-cap="A rectangle selection. Everything outside it is dimmed."></div>
<ul>
<li>While something is selected, the brush, eraser and fill only change pixels inside it.</li>
<li>Hold <strong>Shift</strong> to add, <strong>Alt</strong> to subtract. The mode menu also offers New, Add and Subtract.</li>
<li><strong>Select all</strong> (<kbd>Ctrl+A</kbd>) and <strong>Invert</strong> are in the tool bar.</li>
<li>Drag inside the selection to move it. Shift keeps one direction; Alt leaves a copy behind.</li>
<li>Press <kbd>D</kbd> to deselect, <kbd>Delete</kbd> to erase the selected pixels.</li>
</ul>
<h2 id="clipboard">Cut, copy and paste</h2>
<table><thead><tr><th>Action</th><th>Key</th></tr></thead><tbody>
<tr><td>Cut</td><td><kbd>Ctrl+X</kbd></td></tr><tr><td>Copy</td><td><kbd>Ctrl+C</kbd></td></tr><tr><td>Paste in the center</td><td><kbd>Ctrl+V</kbd></td></tr><tr><td>Paste in the same place</td><td><kbd>Ctrl+Shift+V</kbd></td></tr>
</tbody></table>
<h2 id="transform">Transform</h2>
<p>Press <kbd>T</kbd> or <kbd>Ctrl+T</kbd>. A box with handles appears around the selection or the drawing.</p>
<div data-compare="transform-before,transform-after" data-cap="The ball moved with the Transform tool."></div>
<ul>
<li>Drag inside the box to move.</li>
<li>Drag a corner or side to scale. Turn on <strong>Proportional</strong>, or hold Shift, to keep the shape. Hold Alt to scale from the center of the box instead of the opposite corner or side. Alt + Shift does both. The same works for vector strokes, video clips, the camera and clips in Movie Maker. On a tablet or phone, while you drag a corner or side, touch the canvas with one more finger to keep the shape (Shift), or with two more fingers to keep the shape and scale from the center (Shift + Alt).</li>
<li>Drag the round handle, or just outside a corner, to rotate. The box turns about its <strong>pivot</strong>, the small circle with a cross (the center by default). Drag the pivot to move it, even outside the box: it snaps to the corners, side middles and center. Double-click it to put it back in the center. Alt + scaling also scales about the pivot.</li>
<li>The tool bar also has Skew / perspective, Flip horizontal, Flip vertical, Relative flip, six align buttons (left edge, horizontal center, right edge, top edge, vertical center, bottom edge: they move the whole box against the canvas), interpolation and antialiasing.</li>
</ul>
<h2 id="vector">Selecting on vector layers</h2>
<p>On a <dfn>vector</dfn> layer the Select tool picks whole <dfn data-term="stroke">strokes</dfn>. Click one, or drag around several. Scaling moves the line without changing its thickness. The color panel recolors the picked strokes, and <kbd>[</kbd> <kbd>]</kbd> change their thickness.</p>
<div data-shot="vector-select" data-cap="All strokes of a leaf picked together."></div>
<p>To reshape a line, use <a href="#/advanced/nodes">Edit nodes</a>.</p>
`);
