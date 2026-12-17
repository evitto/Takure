page('layers','Layer types and every control on a layer row.',`
<h1>Layers</h1>
<p>Put things that move separately on separate layers: a background on one, a character on another. Upper layers cover lower ones.</p>
<h2 id="types">Layer types</h2>
<table><thead><tr><th>Type</th><th>Use it for</th></tr></thead><tbody>
<tr><td><dfn>Raster</dfn></td><td>Painting with pixels</td></tr>
<tr><td><dfn>Vector</dfn></td><td>Editable lines, filled shapes and boiling</td></tr>
<tr><td>Audio</td><td>Music, dialogue, sound effects</td></tr>
<tr><td>Video</td><td>Reference footage, or a video in the picture</td></tr>
<tr><td><dfn>Camera</dfn></td><td>Pan, zoom and rotate the view over time (one per scene)</td></tr>
</tbody></table>
<div data-shot="media-layers" data-cap="Raster, audio and video layers in one scene."></div>
<h2 id="row">The layer row</h2>
<table><thead><tr><th>Control</th><th>What it does</th></tr></thead><tbody>
<tr><td>Grip (dots)</td><td>Drag to reorder</td></tr>
<tr><td>Opacity box</td><td>Drag up or down, or click and type</td></tr>
<tr><td>Eye</td><td>Show or hide</td></tr>
<tr><td><dfn>Alpha lock</dfn></td><td>Paint only where the layer already has color</td></tr>
<tr><td>Onion skin</td><td>Include this layer in onion skin</td></tr>
<tr><td>Padlock</td><td><dfn>Lock layer</dfn></td></tr>
<tr><td>Three dots</td><td>Color, Rename, Duplicate with content, Duplicate empty, Convert to raster (vector layers), Delete</td></tr>
</tbody></table>
<p>Audio layers have mute instead; video layers have visibility and mute. Vector layers also have a boiling preview button.</p>
<div data-shot="layer-menu" data-cap="The layer menu."></div>
<h2 id="camera">Camera</h2>
<p>Add a camera layer with its button next to the video layer button. Its timeline row is a slim <dfn>key row</dfn>: each marker is a key. A key stays on its frame when you change the frame rate, like your drawings, and can also be placed between two frames. The row is a plain line, not divided into frames, and while the camera layer is selected, dragging the playhead on the ruler or on that line moves it smoothly, not frame by frame. A key sticks to a frame line only when it is very close (hold Alt to never stick). While playing, the camera moves smoothly between frames. With the camera layer selected, a box shows the camera frame. Drag it to pan, drag a corner to zoom (a box half the size zooms in twice), turn it to rotate, or type X, Y, Scale and Rotate in the panel. Changing the box on a frame that is not a key makes that frame a key. Between two keys the camera moves smoothly from one pose to the next; before the first and after the last it holds. To keep it still for a while, add a key with the same pose. Double-click the key row (or press New frame) to add a key, click a key to go to it, drag it to move it in time, and press Delete frame to remove the selected keys.</p>
<p>When you add the camera you are asked for its size (the canvas size by default); change it later from the layer's three dots menu, <em>Camera size…</em>. A camera smaller than the canvas zooms in; a different shape leaves bars. While the camera layer is selected, a yellow line shows the path through the keys with a square anchor on each: click an anchor to go to that key, drag it to move the key, drag a round handle to bend the path. Right-click an anchor, or a key on the timeline, to choose <em>Ease</em> (curved path; round marker) or <em>Linear</em> (corner, constant speed; diamond marker). <em>Handles</em> switches the key's own handles on so you can drag them; switching it off goes back to the automatic curve. The first camera frame has a blue border and the last a red one.</p>
<p>Right-click a key for its interpolation: <em>Linear</em> (constant speed, a corner), <em>Ease</em> (curved path) and <em>Handles</em> (shape the path yourself). A new key has only <em>Ease</em> on. <em>Ease in</em>, <em>Ease out</em> and <em>Handles</em> start off and can be switched on separately: Ease out makes the camera leave that key gently, Ease in makes it arrive gently (switch it on at the key being arrived at). Press <kbd>Shift</kbd>+<kbd>←</kbd> / <kbd>→</kbd> to jump to the previous or next key.</p>
<p>The page is drawn flat while you work. The <dfn>Camera view</dfn> button in the top bar (or <kbd>V</kbd>) shows what the camera sees at the playhead, also while paused and while scrubbing the camera row; drawing is off until you turn it off. The camera also shows when you play, export, and in Movie Maker. The eye turns it off and the padlock locks it. Drawings outside the canvas (overscan) come into view when the camera moves over them. A camera zoomed in enlarges raster drawings, so they get soft; vector drawings are redrawn sharp.</p>
<h2 id="lock">Locked layers</h2>
<p>A locked layer is hatched and cannot be drawn on, erased, filled, transformed, cut, deleted from or retimed. The color picker still works.</p>
<h2 id="several">Change several layers at once</h2>
<p>Ctrl/Cmd-click or Shift-click layer rows. Reordering, visibility, locks, onion skin, mute, opacity, color and delete then apply to all of them.</p>
`);
