page('troubleshooting','What to try when something does not behave as expected.',`
<h1>Troubleshooting</h1>
<p>Open the problem that matches what you see.</p>
<details class="faq" id="no-draw"><summary>I cannot draw on the canvas</summary><ul><li>Is the layer <a href="#/layers/lock">locked</a> or hidden?</li><li>Is it a video or audio layer? Pick a raster or vector layer.</li><li>Is something selected? Painting only works inside the selection. Press <kbd>D</kbd>.</li><li>Are you on a cycle? Double-click it to edit.</li></ul></details>
<details class="faq" id="finger"><summary>My finger moves the view instead of drawing</summary><p>Takure saw a pen. Set Settings, Canvas, Finger drawing to <strong>Always on</strong>.</p></details>
<details class="faq" id="keys"><summary>A keyboard shortcut does nothing</summary><p>Click outside any text box and close Settings. Check the key on the <a href="#/shortcuts">shortcuts page</a> and whether it is limited to the canvas or timeline.</p></details>
<details class="faq" id="leak"><summary>Fill color leaks everywhere</summary><p>Raise <strong>Gap</strong> or close the outline. If the line has a pale fringe, raise <strong>Expand</strong> or Tolerance.</p></details>
<details class="faq" id="missing"><summary>My project is gone</summary><p>In Chrome or Edge, press <strong>Open file</strong> and choose your <code>.takure</code> file. In browsers that keep projects inside, clearing browser data or using private browsing loses them; open a downloaded copy if you have one.</p></details>
<details class="faq" id="access"><summary>“Allow access to open this project”</summary><p>Chrome and Edge ask for permission to read your file. Open the project again and choose Allow.</p></details>
<details class="faq" id="library"><summary>A scene is not in the Movie Maker library</summary><p>Save the scene in Takure Animate first. In Safari or Firefox, download it and use <strong>Open file</strong> in Movie Maker.</p></details>
<details class="faq" id="onion"><summary>Onion skin shows nothing</summary><p>Turn on the onion skin button on the layer row, light up frames in the panel (<kbd>O</kbd>), and make sure neighbouring frames have drawings.</p></details>
<details class="faq" id="export-fail"><summary>WebM export does not work</summary><p>Your browser may not be able to record video. Try an up-to-date Chrome or Edge, and keep the tab in front while exporting.</p></details>
<details class="faq" id="media"><summary>A video or sound will not import</summary><p>The browser must be able to play the format. Try MP4, WebM, MP3 or WAV, and keep video under 150 MB.</p></details>
<details class="faq" id="slow"><summary>Takure feels slow</summary><p>Very large canvases, many layers and long videos use a lot of memory. Try a smaller size, or split long work into several scenes and join them in Movie Maker.</p></details>
<h2 id="report">Still stuck?</h2>
<p>Report it on <a href="https://github.com/evitto/Takure/issues">GitHub Issues</a>. Say which device and browser you use and what you did.</p>
`);
