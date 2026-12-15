page('brushes','The ten starter brushes, the brush editor, textures, and sharing brushes.',`
<h1>Brushes and Brush Settings</h1>
<p>Press the brush name in the tool bar to open the list.</p>
<div data-shot="brush-list" data-cap="The brush list, with edit, duplicate and delete buttons on each brush."></div>
<h2 id="starters">Starter brushes</h2>
<table><thead><tr><th>Brush</th><th>Character</th></tr></thead><tbody>
<tr><td>Basic</td><td>Clean pixel line</td></tr><tr><td>Ink</td><td>Flat nib at 45°</td></tr><tr><td>Marker</td><td>Chisel tip, see-through, light paper grain</td></tr>
<tr><td>Pencil</td><td>Paper grain with a little jitter</td></tr><tr><td>Sketch</td><td>Rough, scattered graphite</td></tr><tr><td>Liner</td><td>Even width, strong smoothing</td></tr>
<tr><td>Soft round</td><td>Soft-edged round brush</td></tr><tr><td>Airbrush</td><td>Soft spray</td></tr><tr><td>Chalk</td><td>Grain and a second tip</td></tr><tr><td>Wash</td><td>Broad, see-through, paper texture</td></tr>
</tbody></table>
<p>Drag a brush by its handle to reorder. Brushes are shared by all your projects. Each project remembers which brush, size, hardness and opacity you were using.</p>
<h2 id="editor">The brush editor</h2>
<p>Press the pencil icon on a brush, or <strong>+ New</strong>. The preview at the top shows your changes. <strong>Save</strong> keeps them; <strong>Discard</strong> drops them. A dot marks a section that is changing the stroke.</p>
<div data-shot="brush-editor" data-cap="Editing the Pencil brush."></div>
<table><thead><tr><th>Section</th><th>Settings</th></tr></thead><tbody>
<tr><td>Stroke</td><td>Smoothing (steadies your line), Max opacity, Spacing between dabs</td></tr>
<tr><td>Nib</td><td>Shape, Hardness, Roundness, Angle, Antialiasing</td></tr>
<tr><td>Pen pressure</td><td>Let pressure change Size and Opacity, between a low and a high value</td></tr>
<tr><td>Randomness</td><td>Size jitter, Angle jitter, Scatter</td></tr>
<tr><td>Dual tip</td><td>A second tip that keeps or cuts out where they overlap</td></tr>
<tr><td>Texture</td><td>A paper-like pattern</td></tr>
</tbody></table>
<h3 id="shape">Make a tip from your own drawing</h3>
<p>Under Nib, press <strong>From drawing</strong> and drag a box around something on the canvas. It becomes the brush shape. <strong>Reset</strong> returns to a round tip.</p>
<h3 id="texture">Textures</h3>
<p>Paper, Grain and Canvas are built in. <strong>Import</strong> turns any picture into a texture: black is cut out of the brush and white is kept. You can invert it and set scale, depth, brightness and contrast. The eraser does not use textures.</p>
<h3 id="hardness">Hardness</h3>
<p>At 100% the edge is solid. Lower values fade the edge. The hardness slider in the tool bar overrides the brush until you pick another brush.</p>
<h2 id="share">Import and export brushes</h2>
<p>Use <strong>Import</strong> and <strong>Export</strong> under the list. Brushes are saved as <code>.tkbrush</code> files and sets as <code>.tkbundle</code> files; textures travel inside them.</p>
<p><strong>Brush folder</strong> is for developers: it links the <code>brushes</code> folder of a copy of Takure so changes are written there.</p>
<h2 id="pen">Pen settings</h2>
<p>Settings, Pen, <strong>Fewer vertices</strong> affects vector strokes drawn with a pen or stylus. It evens out hand wobble. Higher gives fewer points but softens small details; 0 follows the pen exactly.</p>
`);
