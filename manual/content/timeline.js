page('timeline','Layers, clips, trimming, slicing, looping and the playback range.',`
<h1>Timeline and Scene Management</h1>
<div data-shot="movie-workspace" data-cap="Three scenes and one sound on the timeline."></div>
<h2 id="layers">Movie layers</h2>
<p>There are scene, audio and video layers. The top layer is drawn on top. The add buttons put a layer above the selected one, and you can drag them into the list. Double-click a name to rename it. The three dots offer color, rename, duplicate, move up or down, and delete.</p>
<h2 id="clips">Work with clips</h2>
<table><thead><tr><th>To</th><th>Do this</th></tr></thead><tbody>
<tr><td>Select</td><td>Click; Shift+click for more; drag on empty space for a box</td></tr>
<tr><td>Move</td><td>Drag. Clips snap to the playhead and other clip edges. Placing one over another pushes later clips forward.</td></tr>
<tr><td>Trim</td><td>Drag either edge</td></tr>
<tr><td>Loop</td><td>Drag the right edge past the end of the source; dashed lines mark each repeat</td></tr>
<tr><td>Slice</td><td>Select, put the playhead where you want the cut, press <kbd>Shift+S</kbd></td></tr>
<tr><td>Duplicate</td><td><kbd>Ctrl+D</kbd>, or Alt+drag</td></tr>
<tr><td>Copy and paste</td><td><kbd>Ctrl+C</kbd>, <kbd>Ctrl+V</kbd></td></tr>
<tr><td>Delete</td><td><kbd>Delete</kbd></td></tr>
</tbody></table>
<div data-shot="movie-selected" data-cap="A selected scene clip, with its transform boxes at the top of the preview."></div>
<div data-shot="movie-clip-menu" data-cap="Right-click menu on a clip."></div>
<p><strong>Restore original length</strong> undoes trimming and looping on a clip.</p>
<div data-compare="slice-before,slice-after" data-cap="Slicing the audio clip at the playhead."></div>
<h2 id="range">Playback range</h2>
<p>The blue and red handles on the ruler limit playback and export preview to part of the movie; double-click a handle to reset it. <strong>Loop</strong> repeats that part. With two or more clips selected, play stays on the selection.</p>
<h2 id="zoom">Timeline zoom and scrolling</h2>
<p>Use the mouse wheel to zoom, Shift+wheel to scroll, and the Zoom all and Zoom to selection buttons.</p>
<div class="note"><p>Not available yet: ripple delete, insert or remove time in movies, transitions and fades, and volume for a single clip.</p></div>
`);
