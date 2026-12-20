page('frames','Add frames, set timing, use onion skin, play back and make cycles.',`
<h1>Frames and Animation</h1>
<p>Each block on a layer row is a drawing. The white marker on the ruler is the <dfn>playhead</dfn>.</p>
<h2 id="add">Add and remove frames</h2>
<table><thead><tr><th>Button</th><th>What it does</th></tr></thead><tbody>
<tr><td>New frame</td><td>Adds an empty drawing</td></tr>
<tr><td>Duplicate frame</td><td>Copies the current drawing into a new frame</td></tr>
<tr><td>Delete frame</td><td>Removes the drawing</td></tr>
<tr><td>Insert time / Remove time</td><td>Adds or removes time and shifts what comes after</td></tr>
</tbody></table>
<p>Step through frames with <kbd>←</kbd> and <kbd>→</kbd>. On a touch screen, double tap the timeline for a new frame.</p>
<h2 id="timing">Timing: how long a drawing stays</h2>
<p>A drawing held longer looks slower. Drag the right edge of a block, press <kbd>=</kbd> or <kbd>-</kbd>, or right-click it and use <strong>Set timing</strong>.</p>
<div data-shot="frame-menu" data-cap="Right-click menu on a frame."></div>
<h2 id="selecting">Select several frames</h2>
<p>Shift or Ctrl-click frames, or drag a rectangle on the timeline. A bar appears with Copy, Paste, Hold and Delete. Drag blocks to move them; hold Alt while dragging to copy them.</p>
<p>To select what a raster frame contains, right-click it and choose <strong>Select content</strong>: everything drawn in it (and in any other frames you selected) becomes the selection. <strong>Add content to selection</strong> joins it to the selection you already have.</p>
<p>To play a stretch backwards, select two or more neighbouring frames, right-click and choose <strong>Reverse frames</strong>. It works on raster and vector frames, and each frame keeps its own hold. A selected cycle moves as one block and is not changed inside: double-click it to Edit cycle, select the frames inside and reverse them there.</p>
<h2 id="onion">Onion skin</h2>
<p><dfn>Onion skin</dfn> shows nearby frames faintly, so you can see where the movement came from and where it goes.</p>
<ol>
<li>Turn on the onion skin button (two overlapping circles) on the layer row.</li>
<li>Press <kbd>O</kbd> to open the panel, and light up the frames you want before and after.</li>
<li>Change the colors, opacity and fading in Settings, Onion skin.</li>
</ol>
<div data-compare="onion-off,onion-on" data-labels="Off,On" data-cap="Onion skin shows where the ball was and where it will be."></div>
<h3 id="out-of-peg">Out of peg</h3>
<p>Right-click a lit button in the onion panel and choose <strong>Edit out of peg</strong> to move, scale or rotate how that neighbour is shown. The real drawing does not change. Finish with <strong>Done</strong> or <kbd>Esc</kbd>. A white dot marks an edited one; <strong>Reset</strong> removes the change, and the button at the left of the panel hides or shows all of them.</p>
<h2 id="playback">Playback</h2>
<p>Press <kbd>Enter</kbd> to play or pause. The timeline toolbar has First frame, Go to selection start, Play, Go to selection end, Last frame and Loop.</p>
<ul>
<li>Drag the blue (start) and red (end) flags on the ruler to set the playback range.</li>
<li>With two or more frames selected, playback stays inside them. You can turn this off in Settings, Timeline.</li>
<li>Change <dfn>FPS</dfn> in the box next to the playback buttons.</li>
</ul>
<h2 id="cycles">Cycles</h2>
<p>A <dfn>cycle</dfn> turns frames into one looping block, ideal for walking, flames or waving flags.</p>
<ol>
<li>Select two or more neighbouring frames on one layer.</li>
<li>Right-click and choose <strong>Cycle frames</strong>.</li>
<li>Drag the block's right edge to repeat it for longer.</li>
</ol>
<div data-shot="cycle" data-cap="Six frames made into a cycle and held three times as long."></div>
<p>Double-click a cycle to <strong>edit</strong> it: only the first run can be changed and the repeats are hatched. Press <strong>Done</strong> or <kbd>Esc</kbd> to leave. <strong>Break cycle</strong> turns it back into ordinary frames. A cycle cannot contain another cycle, and you cannot draw on it outside Edit cycle.</p>
<div data-shot="cycle-edit" data-cap="Editing a cycle."></div>
`);
