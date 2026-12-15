page('tutorials','Guided lessons: a bouncing ball, a looping cycle, a wobbly leaf and a short movie.',`
<h1>Tutorials</h1>
<p>Do the steps in Takure, then mark each one done here. Your progress stays in this browser.</p>
<div class="overview" data-overview></div>
<figure class="video"><video controls preload="metadata" poster="assets/video/bouncing-ball-poster.webp" width="1280" height="720" aria-describedby="vcap1"><source src="assets/video/bouncing-ball.mp4" type="video/mp4">Your browser cannot play this video. <a href="assets/video/bouncing-ball.mp4">Download it</a>.</video><figcaption id="vcap1">Video: Your first animation, a bouncing ball (1 min 40 s). Captions are on the screen. The steps below follow the video.</figcaption></figure>
<ol class="tutorial" data-id="bounce" data-title="1. Your first animation: a bouncing ball" data-meta="Beginner · Takure Animate · about 15 minutes">
<li data-title="Create the scene"><p>Press <strong>+</strong>, name it “Bouncing ball” and press <strong>Create</strong>. A size of 960 × 540 is plenty.</p><div data-shot="new-scene" data-cap="The New scene window."></div></li>
<li data-title="Draw the ground and ball"><p>Draw a ground line. Add a second raster layer for the ball. Pick the circle shape (<kbd>4</kbd>) and draw a ball near the top left.</p><div data-shot="fill-before" data-cap="Frame 1 before color."></div></li>
<li data-title="Color it"><p>Choose a color, pick Fill (<kbd>G</kbd>) and click inside the ball. Right-click the ground's block and set its timing to 6, so it stays for all six frames.</p><div data-shot="fill-after" data-cap="The ball filled."></div></li>
<li data-title="Add the other frames"><p>On the ball layer press <strong>New frame</strong> and draw the ball a bit lower and further right. Repeat until you have six: falling, squashed on the ground, then rising.</p></li>
<li data-title="Check with onion skin"><p>Turn on onion skin on the ball layer and press <kbd>O</kbd>. Space the balls so they make a smooth arc.</p><div data-shot="onion-on" data-cap="Neighbouring frames seen through onion skin."></div></li>
<li data-title="Play and adjust"><p>Drag the red flag to frame 6, turn on Loop and press <kbd>Enter</kbd>. Hold the top frames longer with <kbd>=</kbd> to make the ball float there.</p></li>
<li data-title="Export a GIF"><p>Open Settings, Export, choose <strong>Animated GIF</strong> and press Export.</p><div data-shot="export-dialog" data-cap="Export window."></div></li>
</ol>
<ol class="tutorial" data-id="cycle" data-title="2. Loop it with a cycle" data-meta="Beginner · Takure Animate · about 5 minutes">
<li data-title="Select the frames"><p>Drag a rectangle over all six ball frames.</p><div data-shot="frames-selected" data-cap="Six frames selected."></div></li>
<li data-title="Make the cycle"><p>Right-click and choose <strong>Cycle frames</strong>.</p></li>
<li data-title="Stretch it"><p>Drag the block's right edge to repeat the bounce. Move the red flag to the new end.</p><div data-shot="cycle" data-cap="The stretched cycle."></div></li>
<li data-title="Edit every bounce at once"><p>Double-click the cycle, change a drawing, then press <strong>Done</strong>. All repeats change.</p><div data-shot="cycle-edit" data-cap="Edit cycle."></div></li>
</ol>
<ol class="tutorial" data-id="boil" data-title="3. A wobbly leaf" data-meta="Intermediate · vector layers · about 10 minutes">
<li data-title="Add a vector layer"><p>In a new scene, press <strong>Add vector layer</strong> on the timeline toolbar.</p></li>
<li data-title="Draw the outline"><p>Draw a leaf shape and its veins with the brush.</p><div data-shot="vector-draw" data-cap="Outlines."></div></li>
<li data-title="Fill it"><p>Use the fill bucket inside the leaf. If color will not fill, raise Gap.</p><div data-shot="vector-fill" data-cap="Filled."></div></li>
<li data-title="Make it boil"><p>Pick all strokes with Select, open the Boiling tab and tick <strong>Enable</strong>. Press play and adjust Strength and Speed.</p><div data-shot="boiling" data-cap="Boiling settings."></div></li>
</ol>
<ol class="tutorial" data-id="movie" data-title="4. Put scenes into a movie with sound" data-meta="Beginner · Takure Movie Maker · about 10 minutes">
<li data-title="Make two or three scenes"><p>Draw and save them in Takure Animate.</p></li>
<li data-title="Create the movie"><p>Open Movie Maker, press <strong>+</strong> and <strong>Create</strong>.</p><div data-shot="movie-empty" data-cap="An empty movie."></div></li>
<li data-title="Add the scenes"><p>Move the playhead to where each scene should start and press <strong>+</strong> on it in the library. You can also drag it onto the scene layer.</p></li>
<li data-title="Add sound"><p>Press <strong>Import audio</strong> and choose a file. Drag the clip where you want it.</p><div data-shot="movie-workspace" data-cap="Scenes and sound."></div></li>
<li data-title="Cut what you do not need"><p>Select a clip, place the playhead, press <kbd>Shift+S</kbd>, then delete the extra piece.</p><div data-shot="slice-after" data-cap="A sliced audio clip."></div></li>
<li data-title="Export the video"><p>Press <strong>Export</strong>, choose <strong>Video (WebM)</strong> and wait for it to finish.</p></li>
</ol>
`);
