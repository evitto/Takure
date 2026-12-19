page('advanced','Vector lines, stroke and fill, node editing, boiling and convert to raster.',`
<h1>Advanced Animation Features</h1>
<p>These features work on <dfn>vector</dfn> layers. Add one with the curve button on the timeline toolbar.</p>
<h2 id="vector">Draw with vectors</h2>
<p>Draw with the brush as usual. When you lift the pen, the stroke is turned into a smooth, editable curve. The vector eraser cuts lines where it passes.</p>
<div data-compare="vector-draw,vector-fill" data-cap="Vector outlines, then filled with the fill bucket."></div>
<h2 id="stroke-fill">Stroke and Fill panel</h2>
<p>The panel at the right of the canvas changes <strong>Stroke</strong>, <strong>Fill</strong>, <strong>Closed path</strong>, <strong>Brush</strong>, <strong>Size</strong> and <strong>Opacity</strong> of the picked strokes, or of the ones you draw next. For the ones you draw next it also has <strong>Draw behind</strong> (new strokes go under the ones already there), <strong>Hardness</strong> and <strong>Show paths</strong>.</p>
<p>To change the draw order of picked strokes, right-click the canvas, choose <strong>Draw order</strong>, then <strong>Bring to front</strong>, <strong>Bring above</strong> (one step), <strong>Send under</strong> (one step) or <strong>Send to back</strong>. It works on one stroke or several.</p>
<p>The fill bucket on a vector layer makes a filled shape under the lines. Filling the same area again replaces it. To remove a fill, pick it with Select and press Delete.</p>
<h2 id="nodes">Edit nodes</h2>
<p>Press <kbd>N</kbd> and click a stroke to see its <dfn data-term="node">nodes</dfn>.</p>
<div data-shot="vector-nodes" data-cap="Nodes and handles on one stroke."></div>
<ul>
<li>Drag a node or a handle to reshape the line. Alt breaks a smooth handle pair.</li>
<li>Double-click a node to switch between smooth and corner.</li>
<li>Double-click the line to add a node. <kbd>Delete</kbd> removes picked nodes.</li>
<li>Shift-click or drag a box to pick several.</li>
</ul>
<h2 id="boiling">Boiling lines</h2>
<p><dfn>Boiling</dfn> makes lines wobble without any extra drawing. Pick strokes (or choose the brush on a vector layer), open the <strong>Boiling</strong> tab and tick <strong>Enable</strong>.</p>
<div data-shot="boiling" data-cap="Boiling settings."></div>
<table><thead><tr><th>Group</th><th>Settings</th></tr></thead><tbody>
<tr><td>Boiling</td><td>Strength, wave size, wave random, offset X and Y</td></tr>
<tr><td>Blob</td><td>Thickness changes: amount, spacing, spacing random, size random</td></tr>
<tr><td>Animation</td><td>Speed (redraws per second), number of drawings, stroke random</td></tr>
</tbody></table>
<p>Only the look wobbles; the nodes stay put. Exports always include boiling. Settings can be copied and pasted, and <strong>Hide path &amp; handles</strong> clears the view for a moment. The button on the layer row pauses the preview.</p>
<h2 id="raster">Convert to raster</h2>
<p>In the layer menu, <strong>Convert to raster</strong> turns a vector layer into pixel drawings; boiling becomes separate frames. Undo brings the vector layer back.</p>
`);
