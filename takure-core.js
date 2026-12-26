"use strict";
const APPN=APP=='movie'?'Takure Movie Maker':'Takure Animate';
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><symbol id="tk-mark" viewBox="0 0 64 64"><path fill="currentColor" stroke="none" d="M19.92 26.43C18.9 26.47 17.87 26.57 16.87 26.69C15.87 26.83 14.87 26.97 13.92 27.2C12.97 27.44 12.02 27.7 11.2 28.12C10.38 28.55 9.58 29.07 8.97 29.74C8.36 30.42 7.84 31.27 7.52 32.16C7.2 33.05 7.04 34.1 7.05 35.06C7.06 36.03 7.24 37.06 7.55 37.96C7.86 38.85 8.33 39.72 8.88 40.45C9.43 41.19 10.12 41.83 10.84 42.38C11.56 42.95 12.39 43.39 13.23 43.81C14.06 44.22 14.96 44.55 15.84 44.88C16.73 45.21 17.65 45.5 18.56 45.79C19.47 46.07 20.39 46.34 21.31 46.6C22.25 46.87 23.17 47.13 24.11 47.37C25.05 47.61 25.99 47.87 26.95 48.06C27.92 48.25 28.89 48.45 29.89 48.55C30.88 48.66 31.9 48.71 32.9 48.67C33.89 48.63 34.91 48.51 35.85 48.29C36.8 48.05 37.76 47.74 38.58 47.28C39.4 46.81 40.19 46.23 40.78 45.53C41.37 44.82 41.85 43.94 42.12 43.04C42.38 42.14 42.44 41.1 42.38 40.13C42.32 39.17 42.04 38.17 41.72 37.27C41.39 36.38 40.93 35.52 40.43 34.73C39.94 33.95 39.36 33.22 38.73 32.55C38.1 31.89 37.4 31.27 36.66 30.73C35.91 30.18 35.11 29.68 34.27 29.27C33.43 28.85 32.53 28.52 31.63 28.23C30.73 27.93 29.79 27.71 28.84 27.49C27.89 27.27 26.92 27.07 25.94 26.9C24.96 26.73 23.96 26.58 22.96 26.5C21.96 26.42 20.93 26.4 19.92 26.43ZM28.42 15.29C27.94 15.3 27.47 15.32 26.99 15.34C26.52 15.36 26.04 15.4 25.58 15.44C25.11 15.48 24.66 15.54 24.2 15.61C23.76 15.67 23.31 15.75 22.87 15.85C22.43 15.94 21.96 16.02 21.54 16.17C21.12 16.32 20.67 16.49 20.34 16.75C20.01 17.01 19.72 17.36 19.58 17.73C19.45 18.11 19.44 18.59 19.51 19.01C19.59 19.42 19.81 19.87 20.03 20.24C20.26 20.61 20.57 20.94 20.89 21.24C21.21 21.52 21.56 21.77 21.94 21.97C22.33 22.17 22.74 22.33 23.17 22.44C23.61 22.56 24.07 22.61 24.53 22.64C24.99 22.68 25.48 22.67 25.96 22.69C26.43 22.71 26.91 22.72 27.38 22.73C27.86 22.75 28.33 22.78 28.8 22.8C29.28 22.82 29.76 22.83 30.23 22.83C30.71 22.83 31.2 22.82 31.68 22.8C32.15 22.78 32.63 22.76 33.09 22.71C33.55 22.66 34 22.6 34.43 22.49C34.86 22.37 35.29 22.24 35.68 22.04C36.06 21.84 36.45 21.6 36.75 21.3C37.06 20.99 37.33 20.62 37.49 20.23C37.65 19.83 37.73 19.36 37.69 18.94C37.65 18.53 37.48 18.08 37.27 17.71C37.06 17.36 36.72 17.04 36.38 16.78C36.05 16.53 35.64 16.34 35.24 16.17C34.85 16 34.42 15.87 33.98 15.76C33.55 15.66 33.1 15.57 32.64 15.5C32.2 15.44 31.73 15.39 31.26 15.35C30.79 15.32 30.31 15.3 29.84 15.29C29.36 15.29 28.89 15.29 28.42 15.29ZM54.58 30.28C54.25 30.27 53.9 30.32 53.56 30.34C53.23 30.36 52.89 30.37 52.56 30.39C52.22 30.41 51.88 30.42 51.56 30.45C51.24 30.49 50.92 30.55 50.61 30.63C50.29 30.69 49.99 30.8 49.68 30.88C49.38 30.96 49.07 31.04 48.76 31.1C48.45 31.17 48.11 31.2 47.81 31.29C47.51 31.37 47.19 31.47 46.96 31.64C46.72 31.81 46.52 32.05 46.39 32.32C46.27 32.58 46.21 32.93 46.18 33.25C46.17 33.57 46.21 33.92 46.25 34.24C46.3 34.56 46.39 34.86 46.46 35.17C46.54 35.48 46.61 35.79 46.7 36.09C46.78 36.39 46.83 36.72 46.96 37.01C47.08 37.29 47.21 37.59 47.41 37.81C47.61 38.04 47.89 38.26 48.18 38.38C48.45 38.5 48.79 38.56 49.1 38.55C49.4 38.54 49.71 38.41 50.02 38.31C50.31 38.2 50.61 38.05 50.89 37.91C51.18 37.78 51.45 37.66 51.71 37.51C51.98 37.36 52.23 37.18 52.47 37.01C52.72 36.83 52.97 36.64 53.21 36.45C53.45 36.27 53.7 36.09 53.94 35.9C54.18 35.72 54.4 35.53 54.64 35.33C54.88 35.13 55.1 34.93 55.33 34.73C55.56 34.53 55.78 34.33 55.99 34.11C56.2 33.89 56.41 33.66 56.56 33.39C56.71 33.13 56.86 32.83 56.91 32.53C56.96 32.22 56.96 31.87 56.87 31.58C56.78 31.29 56.6 30.99 56.38 30.79C56.16 30.58 55.86 30.44 55.56 30.36C55.26 30.27 54.92 30.28 54.58 30.28Z"/></symbol></defs></svg>
<div id="home"><header><a class="hl" href="index.html" title="All Takure apps"><svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#f1efe8"/><use href="#tk-mark" width="64" height="64" style="color:#000"/></svg></a><b>${APPN}</b><button id="nw" title="New ${APP=='movie'?'movie':'scene'}"></button><button id="hopen" class="tx">Open file</button><button id="hdir" class="tx" hidden></button><button id="hv"></button><input type="file" id="hfile" accept=".takure,.json" hidden><button id="hset" title="Settings"></button></header><div id="grid"></div></div>
<div id="ws" hidden><div id="top"></div><div id="sub" style="visibility:hidden"><button id="subfold" title="Collapse tool options" aria-label="Collapse tool options"><svg viewBox="0 0 16 16"><path d="M3.5 6 8 10.5 12.5 6"/></svg></button><span id="g1"></span><span id="g2"></span><span id="g4" hidden><label>Size<input type="range" id="bsz" min="0" max="1000"><input type="number" id="bszn" min="1" max="5000"><div class="bx" data-b="g_sz" role="button" aria-label="Size"><span></span></div></label><button id="lks" class="lk" title="Link to brush size" hidden></button><label>Hardness<input type="range" id="bhd" min="0" max="100"><input type="number" id="bhdn" min="0" max="100"><div class="bx" data-b="g_hd" role="button" aria-label="Hardness"><span></span></div></label><button id="lkh" class="lk" title="Link to brush hardness" hidden></button><label>Opacity<input type="range" id="bop" min="1" max="100"><input type="number" id="bopn" min="1" max="100"><div class="bx" data-b="g_op" role="button" aria-label="Opacity"><span></span></div></label><button id="lko" class="lk" title="Link to brush opacity" hidden></button><button class="tx" id="bsel" title="Brushes"></button></span></div><div id="bp" hidden><div id="bp_b"><div class="bh"><span>Brushes</span><button class="tx" id="bnew">+ New</button></div><div id="bl"></div><div class="r"><button class="tx" id="bimp">Import</button><button class="tx" id="bexp">Export</button><button class="tx" id="bdir">Brush folder</button></div><input type="file" id="bfile" accept=".tkbrush,.tkbundle,.json" multiple hidden></div><div id="bp_x" hidden></div><div id="bp_e" hidden></div></div><div id="stage"><canvas id="cv"></canvas></div><div id="hdl"></div><div id="tlw"><div id="tb"></div><div id="tl"></div></div></div>
<div id="cp" hidden><canvas id="sv" width="180" height="110"></canvas><input type="range" id="hue" min="0" max="359" title="Hue"><div class="r"><input id="hx" maxlength="7" title="HEX"><input id="cr" type="number" min="0" max="255" title="R"><input id="cg" type="number" min="0" max="255" title="G"><input id="cb" type="number" min="0" max="255" title="B"></div><input type="range" id="ca" min="0" max="1" step=".01" title="Alpha"><div class="sq" id="rc"></div><div class="sq" id="pal"></div></div>
<div id="lm" hidden><div class="cl"></div><button data-m="ren">Rename</button><button data-m="dup">Duplicate with content</button><button data-m="dup0">Duplicate empty</button><button data-m="camsz">Camera size…</button><button data-m="camedit">Edit camera…</button><button data-m="kfapply">Apply keyframes</button><button data-m="ras">Convert to raster</button><button data-m="del" class="d">Delete</button></div>
<div id="fm" hidden><button data-f="cyc">Cycle frames</button><button data-f="ecyc">Edit cycle</button><button data-f="bcyc">Break cycle</button><button data-f="rev">Reverse frames</button><button data-f="kadd">Add key</button><button data-f="ci_linear">Linear</button><button data-f="ci_ease">Ease</button><button data-f="ci_ein">Ease in</button><button data-f="ci_eout">Ease out</button><button data-f="ci_handles">Handles</button><button data-f="selc">Select content</button><button data-f="selca">Add content to selection</button><button data-f="del">Delete frame</button><button data-f="copy">Copy</button><button data-f="paste">Paste</button><div><span>Set timing</span><input id="fm_d" type="number" min="1" max="999" title="Length"><button data-f="time">Set</button></div></div>
<div id="cep" hidden role="dialog" aria-label="Edit camera"><div class="cph"><span>Edit camera</span><label class="cpv" title="Off: the page as it is. Camera: what the camera sees. Stage: the whole stage with the camera frame, layers at their depth">View<select id="cep_v"><option value="0">Off</option><option value="1">Camera</option><option value="2">Stage</option></select></label><button class="cpx" aria-label="Close" title="Close"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button></div><div class="cpb"><div class="cpf"><span>Depth scale FOV</span><input type="range" id="cep_fr" min="50" max="3000" step="10"><input type="number" id="cep_f" min="50" max="100000" step="10"></div><div class="cpt"><span>Layer</span><span>Depth</span><span>Keep size</span></div><div id="cep_l"></div></div></div>
<dialog id="dcs"><form method="dialog"><span id="dcs_t" style="grid-column:1/3;font-weight:600">Camera size</span><label>Size</label><span class="r" style="display:flex;gap:4px"><input id="dcs_w" type="number" min="16" max="8192"><input id="dcs_h" type="number" min="16" max="8192"></span><menu><button type="button" value="x">Cancel</button><button type="button" value="ok" id="dcs_ok">OK</button></menu></form></dialog>
<dialog id="dl"><form method="dialog"><span id="dl_t" style="grid-column:1/3"></span><menu><button type="button" value="x">Cancel</button><button type="button" value="kf" id="dl_kf" hidden>Delete layer only</button><button type="button" value="ok" id="dl_ok">Remove</button></menu></form></dialog>
<dialog id="di"><form method="dialog"><span style="grid-column:1/3;font-weight:600">Project details</span><div id="dib" style="grid-column:1/3;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:13px;user-select:text;word-break:break-all"></div><menu><button type="button" value="x">Close</button></menu></form></dialog><dialog id="dc"><form method="dialog"><span style="grid-column:1/3">Remove this project from the list?</span><menu><button type="button" value="x">Cancel</button><button type="button" value="ok">Delete</button></menu></form></dialog>
<div id="am" hidden><button data-o="del">Delete sound</button><button data-o="copy">Copy</button><button data-o="paste">Paste</button></div>
<div id="pm" hidden><button data-p="rename">Rename</button><button data-p="dup">Duplicate</button><button data-p="info">Show details</button><button data-p="exp">Export</button><button data-p="del">Remove</button></div>
<dialog id="dx"><form method="dialog"><span id="dx_t" style="grid-column:1/3"></span><div id="dx_b" class="xp" style="grid-column:1/3"></div><menu><button type="button" value="x">Close</button></menu></form></dialog>
<dialog id="ds"><header>Settings<button id="s_x">Close</button></header><div class="sb"><nav><button data-s="General">General</button><button data-s="Canvas">Canvas</button><button data-s="Cursor">Cursor</button><button data-s="Pen">Pen</button><button data-s="Timeline">Timeline</button><button data-s="Onion skin">Onion skin</button><button data-s="Export">Export</button><button data-s="Shortcuts">Shortcuts</button><button data-s="Theme">Theme</button><button data-s="Appearance">Appearance</button><button data-s="About">About</button></nav><section data-p="General"><label>Show app FPS<input type="checkbox" id="s_fpsm"></label><p><span>Autosave</span><span id="s_as"></span></p><p><span>Storage</span><span id="s_st"></span></p></section><section data-p="Canvas"><label>Finger drawing<select id="s_fd"><option value="auto">Off once a pen is used</option><option value="on">Always on</option><option value="off">Off</option></select></label><label>Hold a finger to erase<select id="s_eh"><option value="0">Off</option><option value="150">Instant (0.15 s)</option><option value="400">Short hold (0.4 s)</option><option value="700">Medium hold (0.7 s)</option><option value="1000">Long hold (1 s)</option></select></label><label>Size<span class="pvr"><input type="number" id="s_w" min="16" max="4096" title="Width (px)"> × <input type="number" id="s_h" min="16" max="4096" title="Height (px)"></span></label><label>Background<span><input type="checkbox" id="s_bgt" title="Background"> <input type="color" id="s_bgc" value="#ffffff" title="Background color"></span></label><label>Off-canvas area color<input type="color" id="s_out"></label><label>Overscan (px)<input type="number" id="s_bl" min="0" max="1000"></label></section><section data-p="Pen" hidden><label>Fewer vertices (vector)<span class="pvr"><input type="range" id="s_pv" min="0" max="100" step="5"><b id="s_pvn"></b></span></label></section><section data-p="Cursor"><label>Brush / eraser size on cursor<select id="s_cs"><option value="0">Disabled</option><option value="1">Hide cursor, show size</option><option value="2">Keep cursor, show size</option></select></label><label>Brush / eraser cursor<select id="s_ct"><option value="sys">System cursor</option><option value="pred">Predicted</option><option value="std">None</option></select></label><label><span>Prediction <span id="s_clv"></span></span><input type="range" id="s_cl" min="0" max="50" step="1"></label></section><section data-p="Timeline"><label>FPS<input type="number" id="s_fps" min="1" max="60"></label><label>Loop playback<input type="checkbox" id="s_loop"></label><label>Play selected frames only<input type="checkbox" id="s_lsel"></label><label>Playback quality<select id="s_pq"><option value="1">Full</option><option value="0.75">75%</option><option value="0.5">50%</option><option value="0.25">25%</option></select></label><label>Timeline label<select id="s_tlb"><option value="n">Frame number</option><option value="t">Time</option></select></label><label>Zoom around<select id="s_za"><option value="view">Center of view</option><option value="frame">Selection / current frame</option></select></label></section><section data-p="Onion skin"><label>Before / after color<span class="pvr"><input type="color" id="s_ocb" title="Before color"><input type="color" id="s_oca" title="After color"></span></label><label>Opacity<input type="range" id="s_oo" min=".1" max=".8" step=".05"></label><label>Fade with distance<input type="checkbox" id="s_ofd"></label></section><section data-p="Export"><div class="xp" id="s_xp"></div></section><section data-p="Shortcuts"><div id="sc_msg" class="scm" hidden></div><p><input type="search" id="sc_q" placeholder="Search shortcuts" autocomplete="off" style="flex:1"><button class="tx" id="sc_imp">Import</button><button class="tx" id="sc_exp">Export</button><button class="tx" id="sc_all">Reset all</button></p><p id="sc_xr" hidden><input type="text" id="sc_nm" value="Takure shortcuts" placeholder="File name" autocomplete="off" style="flex:1"><button class="tx" id="sc_sv">Save</button></p><input type="file" id="sc_f" accept=".takureks,.json" hidden><div id="sc_list"></div><h4>Fixed</h4><p><span>Paste (center)</span><kbd>Ctrl/⌘ + V</kbd></p><p><span>Paste in same place</span><kbd>Ctrl/⌘ + Shift + V</kbd></p><p><span>Add to selection</span><kbd>Hold Shift</kbd></p><p><span>Subtract from selection</span><kbd>Hold Alt / ⌥</kbd></p><p><span>Pan canvas</span><kbd>Space + drag, middle drag</kbd></p><p><span>Zoom canvas</span><kbd>Mouse wheel</kbd></p><p><span>Zoom timeline</span><kbd>Mouse wheel over timeline</kbd></p><p><span>Pan timeline</span><kbd>Middle drag</kbd></p><p><span>Scroll timeline sideways</span><kbd>Shift + mouse wheel</kbd></p></section><section data-p="Theme" id="s_thp"></section><section data-p="Appearance"><div id="s_uis"></div><label>Show actual pixels<input type="checkbox" id="s_px"></label><label>Show canvas center<input type="checkbox" id="s_cen"></label><label>Show pressed keys on the canvas<input type="checkbox" id="s_keys"></label><label>Floating menu size<span class="pvr"><input type="range" id="s_qm" min="60" max="160" step="10"><b id="s_qmn"></b></span></label></section><section data-p="About"><p><span>App</span><span>Takure</span></p><p>A frame-by-frame animation tool that runs in your browser on computers, tablets and phones, with mouse, pen or touch.</p><p><span>User manual</span><button type="button" class="tx" id="s_man">Open</button></p><p><span>Support Takure</span><button type="button" class="tx" id="s_don">Donate</button></p><p><span>Created by</span><span><a href="https://www.instagram.com/_voidclaw/" target="_blank" rel="noopener">_voidclaw</a></span></p></section></div></dialog>
<div id="toast" hidden></div>`);
const CTL_MIN=230;
/* folded layer column, shared by the scene and movie editors */
let LYC=0;const LYC_W=64;try{LYC=+localStorage.getItem('takure.lyfold')||0}catch(e){}
const lycBtn=()=>`<button class="tlfold lyfold" data-lyc title="${LYC?'Expand layers':'Collapse layers'}" aria-label="${LYC?'Expand layers':'Collapse layers'}"><svg viewBox="0 0 16 16"><path d="${LYC?'M6 3.5 10.5 8 6 12.5':'M10 3.5 5.5 8 10 12.5'}"/></svg></button>`;
const chOf=n=>(Array.from(n||'')[0]||'').replace(/</g,'&lt;');
const MV={on:0,play:0,d:null},MVS=new Map();
/* ---------- util + icons ---------- */
const $=(q,e=document)=>e.querySelector(q),$$=(q,e=document)=>[...e.querySelectorAll(q)],uid=()=>Math.random().toString(36).slice(2,10),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const I={save:'M5 3h12l4 4v14H5zM8 3v6h8V3M8 21v-7h8v7',rot:'M21 12a9 9 0 11-3-6.7M21 4v5h-5',zall:'M3 5v14M21 5v14M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3',zsel:'<rect x="3" y="5" width="18" height="14" stroke-dasharray="3 3"/><path d="M8 12h8M10 9l-3 3 3 3M14 9l3 3-3 3"/>',set:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',brush:'M9 12l8-8a3 3 0 014 4l-8 8M7 15c-2 0-3 1.5-3 3s-2 2-2 2 2 2 4 2 4-2 4-4a3 3 0 00-3-3z',eraser:'M20 20H9l-5-5a1.5 1.5 0 010-2l9-9a1.5 1.5 0 012 0l6 6a1.5 1.5 0 010 2L11 20M7 11l6 6',
fill:'M19 11l-8-8-8 8a2 2 0 000 3l5 5a2 2 0 003 0zM5 2l5 5M22 20a2 2 0 01-4 0c0-1 2-4 2-4s2 3 2 4z',pick:'M4 20l7-7M14 4l6 6-4 4-6-6zM17 3l4 4',select:'<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 3"/>',
sr:'<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 3"/>',se:'<ellipse cx="12" cy="12" rx="9" ry="7" stroke-dasharray="3 3"/>',sl:'M7 14C3 12 3 6 10 5s11 3 8 7-8 3-9 5 1 3 3 3',node:'<path d="M6 18C6 9 18 15 18 6"/><rect x="3.5" y="15.5" width="5" height="5"/><rect x="15.5" y="3.5" width="5" height="5"/>',xf:'<rect x="6" y="6" width="12" height="12"/><path d="M3 3h3v3H3zM18 3h3v3h-3zM3 18h3v3H3zM18 18h3v3h-3z"/>',pr:'<rect x="5" y="11" width="14" height="9"/><path d="M8 11V8a4 4 0 018 0v3"/>',sa:'<rect x="4" y="4" width="16" height="16"/><path d="M8.5 17l3.5-9 3.5 9M9.8 14h4.4"/>',si:'<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 3"/><path d="M10 8h4M12 8v8M10 16h4"/>',smn:'<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 3"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>',sma:'<rect x="3" y="3" width="13" height="13" stroke-dasharray="3 3"/><path d="M17 14v7M13.5 17.5h7"/>',sms:'<rect x="3" y="3" width="13" height="13" stroke-dasharray="3 3"/><path d="M13.5 17.5h7"/>',fh:'M12 3v18M8 7l-5 5 5 5zM16 7l5 5-5 5z',xal:'M4 3v18M8 7h12M8 14h7',xah:'M12 3v18M5 7h14M8 14h8',xar:'M20 3v18M4 7h12M9 14h7',xat:'M3 4h18M7 8v12M14 8v7',xav:'M3 12h18M7 5v14M14 8v8',xab:'M3 20h18M7 4v12M14 9v7',fv:'M3 12h18M7 8l5-5 5 5zM7 16l5 5 5-5z',xm:'M8 6h8l5 12H3z',fr:'<rect x="6" y="6" width="12" height="12" transform="rotate(30 12 12)"/><path d="M12 2v3M12 19v3"/>',nm:'<rect x="5" y="5" width="14" height="14"/>',skw:'M7 6h14l-4 12H3z',psp:'M8 6h8l5 12H3z',undo:'M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3',redo:'M15 14l5-5-5-5M20 9H10a6 6 0 000 12h3',flip:'M12 3v18M8 7l-5 5 5 5zM16 7l5 5-5 5z',
zin:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M11 8v6M8 11h6"/>',zout:'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5M8 11h6"/>',fit:'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
first:'M6 5v14M19 5L9 12l10 7z',last:'M18 5v14M5 5l10 7-10 7z',gss:'M8 4H4v16h4M20 12H9M13 8l-4 4 4 4',gse:'M16 4h4v16h-4M4 12h11M11 8l4 4-4 4',play:'<path d="M7 4l13 8-13 8z"/>',pause:'M8 5v14M16 5v14',boilhold:'M3 12q2.25-6 4.5 0t4.5 0 4.5 0 4.5 0',plus:'M12 5v14M5 12h14',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'M3 3l18 18M2 12s4-7 10-7M22 12s-4 7-10 7',copy:'M8 8h12v12H8zM4 16V4h12',
link:'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1',lock:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 12h8V4M12 20v-8h8"/>',llock:'<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 018 0v4"/>',lunlock:'<rect x="5" y="11" width="14" height="10" rx="1"/><path d="M8 11V7a4 4 0 017.5-2"/>',onion:'<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',home:'<use href="#tk-mark" x="-2.1" y="-2.1" width="28.2" height="28.2"/>',ras:'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',vec:'M4 20C4 8 20 16 20 4',loop:'M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3',fdel:'M4 4h16v16H4zM8 12h8',grip:'<g fill="currentColor" stroke="none"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></g>',more:'<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></g>',fadd:'M4 4h16v16H4zM12 8v8M8 12h8',tadd:'<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 2"/><path d="M12 9v6M9 12h6"/>',tdel:'<rect x="4" y="4" width="16" height="16" stroke-dasharray="3 2"/><path d="M9 12h6"/>'};
I.edit='M4 20h4L19 9l-4-4L4 16zM13 7l4 4';I.sm=I.smn;I.act='<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M7 10l2-1.2V16M14 11.2v.01M14 14.8v.01"/>';I.zoom='<circle cx="10" cy="10" r="6"/><path d="M21 21l-6-6"/>';
Object.assign(I,{aud:'M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4',vid:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9v6l5-3z"/>',cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',kf:'<path d="M12 3l8 9-8 9-8-9z"/><path d="M12 8l3.5 4-3.5 4-3.5-4z"/>',cview:'<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="3"/>',impi:'<rect x="3" y="4" width="18" height="12" rx="2"/><circle cx="8" cy="8.5" r="1.3"/><path d="M3.5 14l4.5-3.5 3.5 3 3-2.5 6 4"/><path d="M12 18v3M9.5 19.5L12 22l2.5-2.5"/>',impv:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M10 7v6l4.5-3z"/><path d="M12 18v3M9.5 19.5L12 22l2.5-2.5"/>',spk:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>',spkoff:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/>',impa:'<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',slice:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 18M8 16.5L20 6"/>'});
/* quick menu icons */
Object.assign(I,{qclear:I.trash,qdel:'<path d="M4 4h16v16H4zM9 9l6 6M15 9l-6 6"/>',qcopy:'M9 9h11v11H9zM5 15H4V4h11v1',qpaste:'<path d="M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6M9 16h6"/>',qcut:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8.2 7.3L20 17M8.2 16.7L20 7"/>',qmv:'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3',qx:'M6 6l12 12M18 6L6 18'});
Object.assign(I,{fbk0:'<rect x="3" y="3" width="12" height="12"/><rect x="9" y="9" width="12" height="12" fill="currentColor"/>',fbk1:'<rect x="3" y="3" width="12" height="12" fill="currentColor"/><rect x="9" y="9" width="12" height="12" fill="var(--p)"/>'});
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${I[n][0]=='<'?I[n]:`<path d="${I[n]}"/>`}</svg>`;
const lkBtn=l=>btn(l.locked?'llock':'lunlock',l.locked?'Unlock layer':'Lock layer',l.locked?'on':'').replace(/data-a="l(un)?lock"/,'data-a="llock"');
const btn=(a,t,c='')=>`<button data-a="${a}" title="${t}" class="${c}">${ic(a=='fadd'||a=='fdel'?a:a)}</button>`;
/* project files are untrusted: every string read from one is made safe to put into the page. Use as the JSON.parse reviver */
const okData=v=>/^data:[\w\/.+;=, -]{0,120};base64,/.test(v)&&!/["'<>()\\]/.test(v),noTag=v=>v.replace(/[<>"]/g,c=>c=='<'?'‹':c=='>'?'›':'”');
function safeJSON(k,v){if(typeof v=='string'){if(k=='thumb'||k=='th'||k=='img'||k=='url')return okData(v)?v:'';if(v.startsWith('data:')&&okData(v))return v;if(k=='color')return /^#[0-9a-f]{3,8}$/i.test(v)?v:'';return noTag(v)}
if(v&&typeof v=='object'&&!Array.isArray(v))for(const n of Object.keys(v))if(/[<>"]/.test(n)){v[noTag(n)]=v[n];delete v[n]}return v}
/* ---------- Storage Manager (IndexedDB) ---------- */
/* ---------- Storage: .takure files in a folder on this computer (File System Access API); other browsers use Open file / Save (download) ---------- */
const hdb=()=>new Promise((ok,no)=>{const r=indexedDB.open('takure-fs',1);r.onupgradeneeded=()=>r.result.createObjectStore('h');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const hio=async f=>{try{const d=await hdb();return await new Promise(ok=>{const t=d.transaction('h','readwrite');const r=f(t.objectStore('h'));t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>ok(null)})}catch(e){return null}};
const hput=(k,v)=>hio(s=>s.put(v,k)),hdel=k=>hio(s=>s.delete(k));
/* project contents, for browsers without folder access (key 'd:'+id). bput rejects when the write fails, for example when storage is full */
const bput=(k,v)=>hdb().then(d=>new Promise((ok,no)=>{const t=d.transaction('h','readwrite');t.objectStore('h').put(v,k);t.oncomplete=()=>ok();t.onabort=t.onerror=()=>no(t.error)}));
const bget=k=>hio(s=>s.get(k)),ball=()=>hio(s=>s.getAll(IDBKeyRange.bound('d:','d:\uffff')));
const docJSON=d=>{texSave(d);const used=new Set();for(const l of d.layers.concat(d.tracks||[]))if(l.type=='audio'||l.type=='video')for(const c of l.aclips||l.clips||[])used.add(c.src);return JSON.stringify(d,function(k,v){if(k=='aud'&&this===d){const o={};for(const id in v)if(used.has(id))o[id]=v[id];return o}return v})};
/* docBlob(d) = the same bytes as docJSON(d), as a Blob. Big strings (frame images, audio, video) are encoded once (BC) and reused by reference, so an autosave only re-encodes what changed */
const BC=new Map(),BIG=32768;
function blobOf(s){const m=s.length>>1,k=s.length+':'+s.slice(m,m+32);let e=BC.get(k);if(e&&e.s===s){e.u=1;return e.b}const b=new Blob([s]);BC.set(k,{s,b,u:1});return b}
function docBlob(d){texSave(d);const used=new Set(),big=[],tk='TKB'+Math.random().toString(36).slice(2)+':';for(const l of d.layers.concat(d.tracks||[]))if(l.type=='audio'||l.type=='video')for(const c of l.aclips||l.clips||[])used.add(c.src);
const j=JSON.stringify(d,function(k,v){if(k=='aud'&&this===d){const o={};for(const id in v)if(used.has(id))o[id]=v[id];return o}if(typeof v=='string'&&v.length>BIG){big.push(v);return tk+(big.length-1)}return v});
const parts=[],re=new RegExp('"'+tk+'(\\d+)"','g');let at=0,m;while(m=re.exec(j)){parts.push(j.slice(at,m.index),'"',blobOf(big[+m[1]]),'"');at=m.index+m[0].length}parts.push(j.slice(at));
for(const[k,e]of BC){if(e.u)e.u=0;else BC.delete(k)}return new Blob(parts,{type:'application/json'})}
/* encode the drawings of the open scene in small slices after opening, so the first autosave does not freeze the app */
function blobWarm(){const d=S.doc;if(!d)return;const q=[];for(const l of d.layers)if(l.type=='raster')for(const f of framesOf(l))if(f.img&&f.img.length>BIG)q.push(f.img);let i=0;const tick=()=>{if(S.doc!==d)return;const t=performance.now();while(i<q.length&&performance.now()-t<12)blobOf(q[i++]);if(i<q.length)setTimeout(tick,0)};setTimeout(tick,300)}
const safe=n=>String(n).replace(/[\\/:*?"<>|\x00-\x1f]/g,'_').trim().slice(0,80)||'Untitled';
const NTYPES=[{description:'Takure project',accept:{'application/json':['.takure']}}];
/* every project is its own file with its own path (a file handle kept in IndexedDB); new / open / save each remember their own last folder.
   Without folder access (Safari, Firefox, some phones) the project itself is kept in IndexedDB; `mem` holds only what is not written there yet (or could not be) */
const Store={mem:new Map(),reg:new Map(),q:Promise.resolve(),n:0,last:{},fs:!!window.showSaveFilePicker,
async init(){if(!this.fs)return;try{const d=await hdb();await new Promise(ok=>{const c=d.transaction('h').objectStore('h').openCursor();c.onsuccess=()=>{const x=c.result;if(!x)return ok();if(String(x.key).startsWith('p:')&&x.value&&x.value.fh)this.reg.set(x.key.slice(2),x.value);x.continue()};c.onerror=()=>ok()})}catch(e){}},
meta(d,sz){const mv=d.kind=='movie';return{id:d.id,name:d.name,thumb:d.thumb,mod:d.mod,w:d.w,h:d.h,fps:d.fps,kind:d.kind,sz,n:mv?0:Math.max(d.n||1,...d.layers.map(l=>l.clips?l.clips.reduce((a,c)=>a+c.d,0):0)),len:mv?Math.max(0,...(d.tracks||[]).flatMap(t=>t.clips.map(c=>c.t+c.d))):0}},
async perm(r,ask){try{const o={mode:'readwrite'};if(await r.fh.queryPermission(o)=='granted')return true;return !!ask&&await r.fh.requestPermission(o)=='granted'}catch(e){return false}},
async read(r){const f=await r.fh.getFile();r.sz=f.size;return JSON.parse(await f.text(),safeJSON)},
async parse(b){try{const d=JSON.parse(await b.text(),safeJSON);return d&&d.id&&d.layers?d:undefined}catch(e){}},
keep(d){this.mem.set(d.id,d);const n=this.last[d.id]=++this.n;return this.q=this.q.then(async()=>{try{await bput('d:'+d.id,docBlob(d));if(this.last[d.id]==n)this.mem.delete(d.id);if(this.n==n)S.dirty=0;if(!this.asked){this.asked=1;if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}}catch(e){S.dirty=1;toast("Couldn't save in this browser. Use Save to download a copy",4000)}})},
async all(){if(!this.fs){const m=new Map();for(const b of await ball()||[]){const d=await this.parse(b);if(d)m.set(d.id,d)}for(const[id,d]of this.mem)m.set(id,d);return[...m.values()]}const o=[];for(const[id,r]of this.reg){let d=null;if(await this.perm(r,false))try{d=await this.read(r);if(d&&d.id==id&&d.layers){r.m=this.meta(d,r.sz);hput('p:'+id,r)}else d=null}catch(e){}const m=JSON.parse(JSON.stringify(r.m),safeJSON);o.push(d?{...d,...m,fn:r.fh.name}:{...m,fn:r.fh.name,locked:1})}return o},
async get(id){if(!this.fs){if(this.mem.has(id))return this.mem.get(id);const b=await bget('d:'+id);return b?this.parse(b):undefined}const r=this.reg.get(id);if(!r)return;if(!await this.perm(r,true)){toast('Allow access to open this project');return}try{return await this.read(r)}catch(e){toast("Couldn't read the file (moved or deleted?)")}},
put(d){if(!this.fs)return this.keep(d);const r=this.reg.get(d.id);if(!r)return Promise.resolve();return this.q=this.q.then(async()=>{try{const w=await r.fh.createWritable();const j=docBlob(d);await w.write(j);await w.close();r.sz=j.size;await this.sync(r,d);r.m=this.meta(d,r.sz);await hput('p:'+d.id,r)}catch(e){toast("Couldn't save to "+r.fh.name)}})},
/* keep the file name equal to the project name */
async sync(r,d){const want=safe(d.name)+'.takure';if(r.fh.name==want||r.nomove)return;if(!r.fh.move){r.nomove=1;toast("This browser can't rename files, so the file name stays "+r.fh.name);return}try{await r.fh.move(want)}catch(e){r.nomove=1;toast("Couldn't rename the file to "+want+" (it may already exist)")}},
async attach(d,fh){const r={fh,m:this.meta(d)};this.reg.set(d.id,r);await hput('p:'+d.id,r);return this.put(d)},
/* new project: ask where this project's file goes */
async create(d,sug){if(!this.fs){await this.put(d);return true}let fh;try{fh=await showSaveFilePicker({id:'takure-new',suggestedName:safe(sug||d.name)+'.takure',types:NTYPES})}catch(e){return false}d.name=fh.name.replace(/\.takure$/i,'')||d.name;await this.attach(d,fh);return true},
/* open an existing .takure file; it keeps that file's path */
async openFile(){let fh;try{[fh]=await showOpenFilePicker({id:'takure-open',types:NTYPES})}catch(e){return null}return this.link(fh)},
async link(fh,dir){let d;try{d=JSON.parse(await(await fh.getFile()).text(),safeJSON);if(!d||!d.layers||!d.w||!d.h||!d.id)throw 0}catch(e){return null}
for(const[id,r]of this.reg)if(await r.fh.isSameEntry(fh).catch(()=>false)){await hput('p:'+id,r);return id}
if(this.reg.has(d.id)){d.id=uid()}this.reg.set(d.id,{fh,dir,m:this.meta(d)});await hput('p:'+d.id,this.reg.get(d.id));await this.put(d);return d.id},
/* add every .takure file of a folder (e.g. an old library folder) as separate projects */
async importDir(){let h;try{h=await showDirectoryPicker({id:'takure-import',mode:'readwrite'})}catch(e){return -1}let n=0;try{for await(const[nm,f]of h.entries())if(f.kind=='file'&&nm.endsWith('.takure')&&await this.link(f,h.name))n++}catch(e){toast("Couldn't read the folder")}return n},
path(id){const r=this.reg.get(id);return r?r.fh.name:''},
async del(id){this.mem.delete(id);delete this.last[id];this.reg.delete(id);await hdel('p:'+id);if(!this.fs)await(this.q=this.q.then(()=>hdel('d:'+id)))}};
/* short notice at the bottom of the canvas, for things the canvas won't let you do */
$('#stage').insertAdjacentHTML('beforeend','<div id="sd"><div id="selb" hidden><span></span><div class="sfl" hidden></div><button data-f="copy">Copy</button><button data-f="paste">Paste</button><label>Hold<input type="number" min="1" max="999"></label><button data-f="del">Delete</button><button data-f="x" title="Close">×</button></div><div id="cn" hidden></div><div id="cyb" hidden><span>Editing cycle</span><button class="tx">Done</button></div><div id="op" hidden></div></div>');$('#cyb button').onclick=()=>cyDone();for(const ev of ['pointerdown','wheel','contextmenu'])for(const id of ['#cyb','#selb'])$(id).addEventListener(ev,e=>e.stopPropagation());
for(const ev of ['pointerdown','wheel','contextmenu'])$('#op').addEventListener(ev,e=>e.stopPropagation());
function note(m,ms){if($('#ws').hidden)return toast(m,ms);const n=$('#cn');n.textContent=m;n.hidden=false;noteAt();clearTimeout(n._t);n._t=setTimeout(()=>n.hidden=true,ms||1800)}
/* notifications sit at the bottom of the canvas, above the onion panel; the stack steps aside for the brush panel */
function noteAt(){const sd=$('#sd'),st=$('#stage'),bp=$('#bp');if(!sd||!st||!bp)return;const s=st.getBoundingClientRect(),b=bp.hidden?null:bp.getBoundingClientRect();if(b&&b.width&&b.right>s.left&&b.top<s.bottom&&b.bottom>s.bottom-110){const l=Math.max(s.left,b.right+8),w=s.right-l;sd.style.left=(l-s.left+w/2)+'px';sd.style.maxWidth=Math.max(160,w-16)+'px'}else{sd.style.left='';sd.style.maxWidth=''}}
if(window.ResizeObserver){const ro=new ResizeObserver(noteAt);ro.observe($('#stage'));ro.observe($('#bp'))}addEventListener('resize',noteAt);
function toast(m,ms){if(!$('#ws').hidden)return note(m,ms||2400);const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(t._t);t._t=setTimeout(()=>t.hidden=true,ms||2400)}
function download(d){const a=document.createElement('a');a.href=URL.createObjectURL(docBlob(d));a.download=safe(d.name)+'.takure';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);S.dirty=0}
async function saveNow(){const d=S.doc;if(!d)return;commitFloat();clearTimeout(st);window.pfStore&&pfStore();d.lid=S.lid;d.cur=S.cur;d.thumb=thumbURL('image/png');await Store.put(d);if(Store.fs)toast('Saved to '+Store.path(d.id));else download(d)}
/* ---------- Project model (versioned, id-based) ---------- */
const mkLayer=(name,type)=>({id:uid(),name,type,vis:true,op:1,onion:false,clips:[],...(type=='audio'||type=='video'?{vol:1,mute:false,aclips:[]}:{})});
const newDoc=o=>({v:2,id:uid(),bl:o.bl,pal:PAL0.map(x=>x[1]),name:o.name,w:o.w,h:o.h,fps:o.fps,bg:o.bg,n:12,start:0,end:11,mod:Date.now(),thumb:'',layers:[mkLayer('Layer 1','raster')],aud:{}});
/* New-project dialogs: ratio and orientation buttons that fill the two Size boxes. Every preset is Full HD: its short side is 1080. Typing a size by hand still works and updates the highlight */
function sizeButtons(wi,hi){const W=$(wi),H=$(hi),lab=W.parentNode.previousElementSibling,R={'1:1':[1080,1080],'4:3':[1440,1080],'16:9':[1920,1080],A4:[1528,1080]};let port=false;
const row=(title,keys)=>{const l=document.createElement('label'),s=document.createElement('span');l.textContent=title;s.style.cssText='display:flex;gap:4px';s.innerHTML=keys.map(([k,n])=>`<button type="button" data-k="${k}">${n}</button>`).join('');lab.before(l,s);return[...s.children]};
const rs=row('Preset',Object.keys(R).map(k=>[k,k])),os=row('Orientation',[['l','Landscape'],['p','Portrait']]);
const sync=()=>{const w=+W.value,h=+H.value;if(w!=h)port=h>w;for(const b of rs){const[a,c]=R[b.dataset.k];b.classList.toggle('on',Math.max(w,h)==a&&Math.min(w,h)==c)}for(const b of os)b.classList.toggle('on',(b.dataset.k=='p')==port)};
const set=(a,b)=>{if(!a||!b)return;W.value=port?Math.min(a,b):Math.max(a,b);H.value=port?Math.max(a,b):Math.min(a,b)};
for(const b of rs)b.onclick=()=>{set(...R[b.dataset.k]);sync()};
for(const b of os)b.onclick=()=>{port=b.dataset.k=='p';set(+W.value,+H.value);sync()};
W.oninput=H.oninput=sync;sync()}
/* a damaged or hand-edited file must still open: keep its numbers in the range the app can draw, and give it a layer if it has none */
const inRange=(v,def,a,b)=>{v=Math.round(+v);return isFinite(v)?Math.min(b,Math.max(a,v)):def};
const MAXF=100000;
const migrate=d=>{texLoad(d);if(!d.aud)d.aud={};d.w=inRange(d.w||1920,1920,16,4096);d.h=inRange(d.h||1080,1080,16,4096);d.fps=inRange(d.fps||12,12,1,60);if(d.bl!=null)d.bl=inRange(d.bl,0,0,1000);d.n=inRange(d.n||1,1,1,MAXF);if(d.end!=null){d.start=inRange(d.start,0,0,MAXF-1);d.end=inRange(d.end,d.n-1,d.start,MAXF-1)}
if(!d.layers.length)d.layers.push(mkLayer('Layer 1','raster'));
/* camera keys were saved in seconds (k.t, 1 ms): make them frames of the saved fps, taking a value within that rounding as the whole frame */
for(const l of d.layers)for(const k of l.keys||[])if(k.f==null){const f=(+k.t||0)*d.fps,r=Math.round(f);k.f=Math.abs(f-r)<=d.fps*.0005+1e-6?r:Math.round(f*1000)/1000;delete k.t}
for(const l of d.layers)for(const c of l.clips||[])c.d=inRange(c.d||1,1,1,MAXF);for(const l of d.layers)if(!l.clips){l.clips=(l.frames||[]).map(f=>({id:uid(),d:1,f:f||null}));delete l.frames;norm(l)}d.n=Math.max(d.n||1,...d.layers.map(l=>lt(l)));d.v=2;if(d.end==null){d.start=0;d.end=d.n-1}return d};
/* ---------- State ---------- */
const S={doc:null,cur:0,lid:null,tool:'brush',color:'#111111',color2:'#ffffff',a:1,sizeB:8,sizeE:8,hardB:null,hardE:100,lkH:0,opB:1,opE:1,lkS:0,lkO:0,z:1,px:0,py:0,flip:0,play:0,loop:1,hist:[],redo:[],recent:[],on:onLoad(),wf:null,sel:null,fl:null,drawing:0,sm:'rect',sx:'new',xf:null,xp:0,fr:1,xo:'n',at:null,xg:null,hsv:[0,0,.07]};S.cw=22;S.csel=new Set();S.ksel=new Set();opRender();
/* right-click on a visible onion skin: edit it out of peg, or reset it. A dot at the centre of its button marks an edited one */
document.head.insertAdjacentHTML('beforeend','<style>#om{position:fixed;z-index:10;min-width:170px;background:var(--p);border:1px solid var(--b);border-radius:6px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 4px 14px #0008}#om button{width:100%;height:auto;padding:7px 12px;text-align:left}#om button:disabled{opacity:.4}#op button{position:relative}#op button[data-pg]{border-color:transparent;display:flex;align-items:center;justify-content:center;color:var(--t)}#op button[data-pg] svg{width:16px;height:16px}#op u{width:1px;height:16px;background:var(--b);margin:0 3px}#op button.ed::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:#fff;box-shadow:0 0 0 1px #0007}</style>');
const om=document.createElement('div');om.id='om';om.hidden=true;om.innerHTML='<button data-o="e">Edit out of peg</button><button data-o="r">Reset</button>';document.body.appendChild(om);
function onionAt(s,k){const l=S.doc&&L();if(!l||l.type=='audio'||!l.onion)return null;const q=nb(l,S.cur),x=(s=='b'?q.pv:q.nx).find(x=>x.k==k);return x&&x.f?{l,f:x.f}:null}
$('#op').addEventListener('click',e=>{if(!e.target.closest('button[data-pg]'))return;S.on.pg=S.on.pg?0:1;onSave();opRender();opDots();render()});
$('#op').addEventListener('contextmenu',e=>{const b=e.target.closest('button[data-s]');if(!b||!b.classList.contains('on'))return;e.preventDefault();const t=onionAt(b.dataset.s,+b.dataset.k);if(!t)return note('No onion skin here on the current layer');om._t=t;om.querySelector('[data-o=r]').disabled=!t.f.oq;om.hidden=false;const r=om.getBoundingClientRect();om.style.left=clamp(e.clientX,4,innerWidth-r.width-4)+'px';om.style.top=Math.max(4,e.clientY-r.height-6)+'px'});
om.addEventListener('click',e=>{const b=e.target.closest('button[data-o]');if(!b||b.disabled)return;om.hidden=true;const t=om._t;if(b.dataset.o=='e')oeStart(t.l,t.f);else{commitFloat();snap();delete t.f.oq;change();opDots();render()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#om'))om.hidden=true});addEventListener('keydown',e=>{if(e.key=='Escape')om.hidden=true});
function opDots(){const o=$('#op');if(!o||o.hidden)return;const l=S.doc&&L(),ed=new Set();if(l&&l.type!='audio'&&l.onion){const q=nb(l,S.cur);q.pv.forEach(x=>x.f&&x.f.oq&&ed.add('b'+x.k));q.nx.forEach(x=>x.f&&x.f.oq&&ed.add('a'+x.k))}o.querySelectorAll('button[data-s]').forEach(b=>b.classList.toggle('ed',ed.has(b.dataset.s+b.dataset.k)))}
const oeCorners=b=>[[b.x,b.y],[b.x+b.w,b.y],[b.x+b.w,b.y+b.h],[b.x,b.y+b.h]];
function oeStart(l,f){if(l.locked)return note('Layer is locked');commitFloat();if(!S.on.pg){S.on.pg=1;onSave();opRender()}let b=f.oq&&f.oq.b;if(!b){const a=document.createElement('canvas');a.width=CW();a.height=CH();still(()=>body(a.getContext('2d'),l,f,0));b=inkBox([a]);if(!b)return note('Nothing to edit on this frame')}
S.oeT=S.tool;S.xf={on:1,f,box:b,c:oeSrc(l,f,b),m:null,q:f.oq?f.oq.q.map(p=>[...p]):oeCorners(b)};S.tool='xf';ui();render()}
function oeCommit(){const x=S.xf;S.xf=S.xg=null;const c0=oeCorners(x.box),same=x.q.every((p,i)=>Math.abs(p[0]-c0[i][0])<1e-6&&Math.abs(p[1]-c0[i][1])<1e-6),nw=same?null:{b:x.box,q:x.q.map(p=>[...p])};if(JSON.stringify(nw)!=JSON.stringify(x.f.oq||null)){snap();if(nw)x.f.oq=nw;else delete x.f.oq;change()}S.tool=!S.oeT||S.oeT=='xf'?'brush':S.oeT;S.oeT=null;ui();render()}
$('#op').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;const a=S.on[b.dataset.s],k=+b.dataset.k;a[k]=a[k]?0:1;onSave();opRender();render()});
/* S.size / S.op always mean "the active tool's value": the eraser has its own unless it is linked to the brush */
Object.defineProperties(S,{size:{get(){return S.tool=='eraser'&&!S.lkS?S.sizeE:S.sizeB},set(v){if(S.tool=='eraser'&&!S.lkS)S.sizeE=v;else S.sizeB=v}},op:{get(){return S.tool=='eraser'&&!S.lkO?S.opE:S.opB},set(v){if(S.tool=='eraser'&&!S.lkO)S.opE=v;else S.opB=v}}});
S.fo={gap:0,exp:0,tol:16,all:0,cont:1,rb:0,vb:1};S.rot=0;const work=document.createElement('canvas'),tmp=document.createElement('canvas'),base=document.createElement('canvas'),tint=document.createElement('canvas'),cv=$('#cv'),stage=$('#stage'),cx=cv.getContext('2d');const bgb=document.createElement('div');bgb.id='cvbg';stage.insertBefore(bgb,cv);stage.insertAdjacentHTML('beforeend','<div id="ovl"></div><canvas id="ovc" style="position:absolute;left:0;top:0;pointer-events:none"></canvas>');
const L=()=>S.doc.layers.find(l=>l.id==S.lid),IC=new Map();
const BLD=300,BL=()=>S.doc&&S.doc.bl||0,CW=()=>S.doc.w+2*BL(),CH=()=>S.doc.h+2*BL();
/* drawings are bitmaps of canvas + bleed; a bitmap of any other size is drawn centred, so bleed changes and older projects line up */
const dr=(c,s)=>{const w=s.naturalWidth||s.width,h=s.naturalHeight||s.height;c.drawImage(s,Math.round((CW()-w)/2),Math.round((CH()-h)/2))};
let PXA=true;try{PXA=localStorage.getItem('takure.pixels')!='0'}catch(e){}
let CEN=false;try{CEN=localStorage.getItem('takure.center')=='1'}catch(e){}
let TH='dark',OUTSET='';try{TH=localStorage.getItem('takure.theme')=='light'?'light':'dark';OUTSET=localStorage.getItem('takure.outside')||''}catch(e){}
const outBg=()=>{stage.style.background=OUT;stage.style.setProperty('--out',OUT);const m=$('#mvs');if(m)m.style.background=OUT};const outDef=()=>TH=='light'?'#d4d4d8':'#2d2d2d';let OUT=OUTSET||outDef();
function applyTheme(){if(window.TKTheme)TH=TKTheme.presets[TKTheme.get().preset].b;document.documentElement.dataset.theme=TH;if(!OUTSET)OUT=outDef();outBg()}applyTheme();
const shiftVec=(d,k)=>{for(const l of d.layers)if(l.type!='raster')for(const f of framesOf(l))if(f.strokes)f.strokes.forEach(t=>{if(t.k)t.k=t.k.map(n=>vKeep([n[0]+k,n[1]+k,n[2],n[3]+k,n[4]+k,n[5]+k,n[6]+k],n))})};
function mig2(d){if(d.bl==null){d.bl=BLD;shiftVec(d,BLD)}if(!Array.isArray(d.pal))d.pal=legacyPal();return d}
/* playback quality (Settings > Timeline, Takure Animate): while playing, the picture is rendered into a bitmap PQ times the size of the project (PQ 1, .75, .5 or .25) that the browser scales up to the same size on screen. A heavy loop then paints, caches and composites fewer pixels (the vector render cache holds drawings at RS, so more of the loop fits in it). RS is the scale in use: PQ while playing, else 1, so editing, export and a paused view are always full size. The canvas keeps its size on screen through its CSS size; rsApply returns true when the bitmap was resized (which clears it) */
let PQ=1,RS=1;try{const v=+localStorage.getItem('takure.pq');if(v>=.25&&v<=1)PQ=v}catch(e){}
function rsApply(){if(!S.doc)return false;const W=CW(),H=CH();RS=APP=='scene'&&S.play&&PQ<1?PQ:1;const w=Math.max(1,Math.round(W*RS)),h=Math.max(1,Math.round(H*RS)),ch=cv.width!=w||cv.height!=h;if(ch){cv.width=w;cv.height=h}cv.style.width=W+'px';cv.style.height=H+'px';return ch}
function sizeCv(){const d=S.doc;if(!d)return;const W=CW(),H=CH();rsApply();cv.style.margin=`${-H/2}px 0 0 ${-W/2}px`;ovl();bgb.style.width=d.w+'px';bgb.style.height=d.h+'px';bgb.style.margin=`${-d.h/2}px 0 0 ${-d.w/2}px`;bgb.className=d.bg?'':'ck';bgb.style.background=d.bg||''}
let BGL='#ffffff';
/* clean screen: F hides the tool panel and the timeline so only the canvas is left */
const cleanHint=()=>toast('Clean screen is on. Press '+[...new Set([...SCK.clean.map(scFmt),'Esc'])].join(' or ')+' (or tap the Takure button) to go back',5000);
function cleanScreen(on){const w=$('#ws');w.classList.toggle('clean',on==null?!w.classList.contains('clean'):!!on);pp.hidden=true;$('#lm').hidden=true;overlay();view();if(w.classList.contains('clean'))cleanHint();else fsDrop()}
/* project background: a colour or transparent (checker). One undo step per edit */
function setBg(v,live){if(!S.doc&&MV.on)return mvBg(v);const d=S.doc;if(!d||v==(d.bg||''))return;if(!live||!S.bgs){commitFloat();snap();S.bgs=!!live}d.bg=v;if(v)BGL=v;sizeCv();change()}
function setBleed(v){const d=S.doc;v=clamp(Math.round(+v)||0,0,1000);if(!d||v==d.bl)return;commitFloat();snap();shiftVec(d,v-d.bl);d.bl=v;S.sel=null;syncWork();change()}
/* Settings > Canvas > Size (scenes). Like Photoshop's Canvas Size, centred: raster drawings are drawn centred (`dr`), so they stay put and are cropped or given room; vector strokes and out-of-peg onion boxes hold absolute canvas coordinates, so they move by the same half difference (rounded like `dr`). One undo step */
function setCanvasSize(w,h){const d=S.doc;w=clamp(Math.round(+w)||d.w,16,4096);h=clamp(Math.round(+h)||d.h,16,4096);if(!d||(w==d.w&&h==d.h))return;commitFloat();snap();const dx=Math.round((w-d.w)/2),dy=Math.round((h-d.h)/2);
for(const l of d.layers)for(const f of framesOf(l)){if(l.type!='raster'&&f.strokes)f.strokes.forEach(t=>{if(t.k)t.k=t.k.map(n=>vKeep([n[0]+dx,n[1]+dy,n[2],n[3]+dx,n[4]+dy,n[5]+dx,n[6]+dy],n))});if(f.oq){f.oq.b={...f.oq.b,x:f.oq.b.x+dx,y:f.oq.b.y+dy};f.oq.q=f.oq.q.map(p=>[p[0]+dx,p[1]+dy])}}
d.w=w;d.h=h;S.sel=null;S.vs=S.vn=null;syncWork();view();change();fit()}
/* ---------- Clip model: layer.clips = [{id,d,f}] laid end to end; f=null is a gap ---------- */
let CTLW=290;const mkClip=(f,d=1)=>({id:uid(),d,f}),lt=l=>l.clips.reduce((a,c)=>a+c.d,0);
function norm(l){const o=[];for(const c of l.clips){const p=o[o.length-1];if(!c.f&&p&&!p.f)p.d+=c.d;else o.push(c)}while(o.length&&!o[o.length-1].f)o.pop();l.clips=o}
function find(l,T){let s=0;for(let i=0;i<l.clips.length;i++){const e=s+l.clips[i].d;if(T<e)return{i,s};s=e}return{i:l.clips.length,s}}
const clipAt=(l,T)=>T<0?null:l.clips[find(l,T).i]||null,fa=(l,T)=>{if(T<0)return null;const e=ceInfo();if(e&&e.l===l&&T>=e.s&&T<e.s+e.n)return cySub(e.c,T-e.s).x.f;const q=find(l,T),c=l.clips[q.i];return c?c.cy?cySub(c,T-q.s).x.f:c.f:null};
function fixN(){let m=1;for(const l of S.doc.layers)m=Math.max(m,lt(l));S.doc.n=Math.max(S.doc.n,m)}
/* snap a drop time to a clip boundary unless it lands in a gap or inside a clip that is being moved */
function snapT(l,T,ig){let s=0;for(const c of l.clips){const e=s+c.d;if(T<e){if(!c.f||T===s||ig.has(c.id))return T;return T-s<e-T?s:e}s=e}return T}
/* make a clip boundary at T and return the index there (pads with a gap past the end) */
function splitAt(l,T){const f=l.clips;let s=0;for(let i=0;i<f.length;i++){const e=s+f[i].d;if(T===s)return i;if(T<e){if(!f[i].f){f.splice(i,1,mkClip(null,T-s),mkClip(null,e-T));return i+1}return T-s<e-T?i:i+1}s=e}if(T>s)f.push(mkClip(null,T-s));return f.length}
/* after inserting D frames of time, later gaps give the time back so only clips up to the next gap get pushed */
function absorb(l,j,D){const f=l.clips;while(D>0&&j<f.length){if(!f[j].f){const q=Math.min(D,f[j].d);f[j].d-=q;D-=q;if(f[j].d<=0){f.splice(j,1);continue}}j++}}
function insertAt(l,T,c){const i=splitAt(l,T);l.clips.splice(i,0,c);absorb(l,i+1,c.d)}
/* put a new 1-frame clip into the gap cell at T (no pushing) */
function makeAt(l,T,f){const i=splitAt(l,T),a=l.clips,nk=mkClip(f,1);if(i<a.length){const b=a[i];if(!b.f){if(b.d>1)b.d--;else a.splice(i,1)}a.splice(i,0,nk)}else a.push(nk);return nk}
/* change a hold: shrinking leaves a gap, growing pushes later clips (until a gap absorbs it) */
function setDur(l,c,nd){nd=Math.max(1,nd);const i=l.clips.indexOf(c),df=nd-c.d;if(df<0)l.clips.splice(i+1,0,mkClip(null,-df));c.d=nd;if(df>0)absorb(l,i+1,df);norm(l);if(c.cy&&df<0){const k=cyShown(c,nd),lost=c.cy.length-k;if(lost&&k<cyShown(c,nd-df))note(`${nFr(lost)} of the cycle ${lost>1?'are':'is'} cut off. Breaking the cycle will remove ${lost>1?'them':'it'}`,4000)}}
/* onion skin: the neighbouring drawings (clips with a frame), skipping gaps */
/* onion skin: 8 frames before and 8 after, each switched on or off on its own; colours, opacity and fade live in Settings */
function onLoad(){const d={b:[1,0,0,0,0,0,0,0],a:[1,0,0,0,0,0,0,0],o:.35,cb:'#e5484d',ca:'#30a46c',fade:1,pg:1};try{const v=JSON.parse(localStorage.getItem('takure.onion'));if(v&&typeof v=='object'){for(const k of ['b','a'])if(Array.isArray(v[k]))d[k]=d[k].map((_,i)=>v[k][i]?1:0);const o=parseFloat(v.o);if(isFinite(o))d.o=clamp(o,.1,.8);for(const k of ['cb','ca'])if(/^#[0-9a-f]{6}$/i.test(v[k]))d[k]=v[k];if(v.fade===0||v.fade===false)d.fade=0;if(v.pg===0||v.pg===false)d.pg=0}}catch(e){}return d}
const onSave=()=>{try{localStorage.setItem('takure.onion',JSON.stringify(S.on))}catch(e){}};
function opRender(){const O=S.on,o=$('#op'),bt=(s,k)=>`<button data-s="${s}" data-k="${k}" class="${O[s][k]?'on':''}" title="${k+1} frame${k?'s':''} ${s=='b'?'before':'after'}"></button>`;o.style.setProperty('--ob',O.cb);o.style.setProperty('--oa',O.ca);let h=`<button data-pg class="${O.pg?'on':''}" title="Out of peg"><svg viewBox="0 0 18 18"><rect x="2.5" y="2.5" width="8" height="8" fill="none" stroke="currentColor" stroke-dasharray="2 1.6"/><rect x="7.5" y="7.5" width="8" height="8" fill="${O.pg?'currentColor':'none'}" stroke="currentColor"/></svg></button><u></u>`;for(let k=7;k>=0;k--)h+=bt('b',k);h+='<i title="Current frame"></i>';for(let k=0;k<8;k++)h+=bt('a',k);o.innerHTML=h}
function nb(l,t){const pv=[],nx=[],a=runs(l,t),O=S.on;let i=a.findIndex(r=>r.s+r.d>t);if(i<0)i=a.length;const here=i<a.length&&a[i].s<=t;for(let j=i-1,k=0;j>=0&&k<8;j--,k++)if(O.b[k])pv.push({f:a[j].f,k});for(let j=here?i+1:i,k=0;j<a.length&&k<8;j++,k++)if(O.a[k])nx.push({f:a[j].f,k});return{pv,nx}}
/* ---------- Frame cycles ----------
   A cycle is one clip {id,d,f,cy}: cy = its own frames [{id,d,f}], looped to fill d. f is an empty stand-in so the clip counts as a drawing everywhere in the timeline.
   S.ce = {lid,cid} while "Edit cycle" is on; the frames in cy are then shown and edited one by one, and d stays as it is. */
const cyLen=c=>c.cy.reduce((a,x)=>a+x.d,0),cyId=()=>({id:uid(),img:null,strokes:[]});
/* the cycle frame showing "off" frames after the cycle starts: {x:sub clip,k:index,s:its start inside one run} */
function cySub(c,off){off%=cyLen(c);let s=0;for(let k=0;k<c.cy.length;k++){const x=c.cy[k];if(off<s+x.d)return{x,k,s};s+=x.d}}
/* the cycle being edited, or null (also ends edit mode if the cycle or its layer is gone or locked) */
function ceInfo(){if(!S.ce||!S.doc)return null;const l=S.doc.layers.find(l=>l.id==S.ce.lid);let s=0;if(l&&!l.locked)for(const c of l.clips){if(c.id==S.ce.cid&&c.cy){const p=cyLen(c);return{l,c,s,p,n:Math.max(c.d,p)}}s+=c.d}S.ce=null;return null}
const framesOf=l=>l.clips.flatMap(c=>c.cy?c.cy.map(x=>x.f):c.f?[c.f]:[]);
/* camera: the (single) layer of type 'camera' holds keys: the camera frame's centre offset from the canvas centre, its size relative to the frame (1 = the whole frame, .5 = zoomed in twice) and its rotation in degrees. Between two keys the pose eases from the first to the next (zoom by ratio); before the first and after the last key it holds. Only playback, export, thumbnails and the movie use it (paintAll); the editor shows the page flat */
let CAMZ=1,CAMT=null;const CAMGAP=30;/* CAMGAP: playback repaints the picture between two frames only so often (ms), see step() in play() */const PV=()=>S.play||S.cv;/* PV: the picture is shown as a viewer (playing, or looking through the camera while paused), not for editing *//* CAMT: while playing, the camera is read at this time (a frame plus the part of it that has passed), not only on whole frames, so it moves smoothly */
/* camera zoom while painting: above 1 the vector strokes are drawn straight to the canvas, since the cached bitmaps are made at project size and would be soft */
const CAM0={px:0,py:0,sc:1,rot:0},CAMNEW={ei:0,eo:0},/* a new key has Ease only: ease in, ease out and handles start off */camLayer=d=>d.layers.find(l=>l.type=='camera');
/* keyframe layer ('kf', issue #68): a folder with a pose over time. The layers right below it with p == its id (a nested keyframe layer brings its own members) are drawn moved, scaled, rotated and faded by its keys: the same keys as the camera (camOf(d,T,layer), editing and path code shared through isKL). A pose is px,py (project pixels), sc, rot (degrees) and op (0..1), about the centre of the frame; the layer's own opacity multiplies. Members always sit directly below their layer, so the timeline can fold them. Shown moved while playing, in camera view, in exports and while the keyframe layer itself is the current one; the editor shows the members flat otherwise, so tools never see a transform */
let KFOP=1;const isKL=l=>!!l&&(l.type=='camera'||l.type=='kf'),canKF=l=>!!l&&(l.type=='raster'||l.type=='vector'||l.type=='video'||l.type=='kf'),
isFold=l=>!!l&&(l.type=='kf'||l.type=='camera')/* a layer others can sit inside */,kfDesc=(d,l)=>{const o=[l];for(let i=0;i<o.length;i++)for(const x of d.layers)if(x.p==o[i].id&&!o.includes(x))o.push(x);return d.layers.filter(x=>o.includes(x))},/* the layer and everything inside it, in stack order */
kfRun=()=>!!S.doc&&S.doc.layers.some(l=>l.type=='kf'&&l.vis&&!l.off&&(l.keys||[]).length>1),
kfChain=(d,l)=>{const o=[];let g=l;for(let n=0;g&&g.p&&n<20;n++){const id=g.p;g=d.layers.find(x=>x.id==id);if(!g||g.type!='kf')break;if(!g.vis)return null;o.unshift(g)}return o},/* the keyframe layers a layer is inside, outermost first; null when one of them is hidden */
poseOf=(l,p)=>{const o={px:p.px,py:p.py,sc:p.sc,rot:p.rot};if(l.type=='kf'){o.op=p.op==null?1:p.op;for(const k of['sy','skx','sky'])if(p[k])o[k]=p[k]}return o};
/* run fn with the layer's keyframe poses applied to the canvas (and the opacity / zoom state the drawing code reads) */
/* the editor shows a keyframe layer's pose unless its own content is being edited (the current layer is inside it): brushes, selection and transform work on the flat layer. Selecting the keyframe layer itself or anything outside it keeps the pose */
function kfEditing(d,g){const c=S.doc===d?L():null;if(!c||c===g)return false;const ch=kfChain(d,c);return!!ch&&ch.includes(g)}
function kfWith(c,d,l,b,m,T,fn){const ch=kfChain(d,l);if(!ch)return;if(!ch.length)return fn();const z0=CAMZ,o0=KFOP;c.save();try{for(const g of ch){KFOP*=g.op;if(!(PV()||m=='c'||!kfEditing(d,g)))continue;const k=camOf(d,T,g);if(!k)continue;const X=b+d.w/2,Y=b+d.h/2,z=k.sc||1,zy=z*(k.sy||1);c.translate(X+k.px,Y+k.py);c.rotate(k.rot*Math.PI/180);if(k.skx||k.sky)c.transform(1,Math.tan((k.sky||0)*Math.PI/180),Math.tan((k.skx||0)*Math.PI/180),1,0,0);c.scale(z,zy);c.translate(-X,-Y);CAMZ*=Math.max(z,zy);KFOP*=k.op==null?1:k.op}fn()}finally{c.restore();CAMZ=z0;KFOP=o0}}
/* the matrix, opacity and scale the keyframe layers of chain ch (outermost first) put on a layer at time T (what kfWith draws with; apply keyframes bakes it) */
function kfMat(d,ch,T){const b=BL(),X=b+d.w/2,Y=b+d.h/2;let m=new DOMMatrix(),a=1,z=1;for(const g of ch){a*=g.op;const k=camOf(d,T,g);if(!k)continue;const q=k.sc||1;const qy=q*(k.sy||1);m=m.translate(X+k.px,Y+k.py).rotate(k.rot);if(k.skx)m=m.skewX(k.skx);if(k.sky)m=m.skewY(k.sky);m=m.scale(q,qy).translate(-X,-Y);a*=k.op==null?1:k.op;z*=Math.sqrt(q*qy)}return{m,a,z}}
/* parallax (issue #99): a layer inside the camera layer sits at depth z (0 = the focal plane, more = farther, less = nearer). The camera's pan reaches it scaled by k = F/(F+z), F being the camera's depth scale FOV (fov); its zoom is scaled the same way (as a power, so a ramp stays even) and the rotation reaches it in full. With keep (maintain size) the layer ignores the zoom but still pans by k. Layers outside the camera layer are at z 0. What is inside a keyframe layer that is inside the camera takes the depth of that keyframe layer */
const CAMFOV=500,camFov=c=>c&&c.fov>0?c.fov:CAMFOV;
function camDepth(d,l){let g=l;for(let n=0;g&&g.p&&n<20;n++){const p=d.layers.find(x=>x.id==g.p);if(!p)return null;if(p.type=='camera'){const F=camFov(p);return{k:F/(F+Math.max(-F*.9,g.z||0)),keep:!!g.keep}}g=p}return null}
/* members whose keyframe layer is gone (or is not one) are free again */
function kfFix(d){const k=new Set(d.layers.filter(isFold).map(l=>l.id));for(const l of d.layers)if(l.p&&!k.has(l.p))delete l.p}
/* put a layer (with what is inside it) right under keyframe layer k, as its member; kfOut takes it out again, above the layer it was in */
function kfPut(l,k){const d=S.doc;if(!canKF(l)||!isFold(k)||kfDesc(d,l).includes(k))return false;const blk=kfDesc(d,l);d.layers=d.layers.filter(x=>!blk.includes(x));d.layers.splice(d.layers.indexOf(k),0,...blk);l.p=k.id;return true}
/* the keyframe layer closest to l in the stack (above it first) that is not inside it, or null */
function kfNear(d,l){const i=d.layers.indexOf(l),own=kfDesc(d,l),ks=d.layers.filter(x=>isFold(x)&&!own.includes(x)&&x.id!=l.p);let b=null,bd=1e9;for(const k of ks){const q=d.layers.indexOf(k),dist=Math.abs(q-i)+(q<i?.5:0);if(dist<bd){bd=dist;b=k}}return b}
function kfOut(l){const d=S.doc,g=l.p&&d.layers.find(x=>x.id==l.p);if(!g)return false;const blk=kfDesc(d,l);d.layers=d.layers.filter(x=>!blk.includes(x));d.layers.splice(d.layers.indexOf(g)+1,0,...blk);if(g.p)l.p=g.p;else delete l.p;return true}
/* the playhead on a camera layer is not tied to frames: S.cf is its time in (fractional) frames; it only counts while it rounds to the current frame and the camera layer is the current one */
const camNow=()=>{const l=S.doc&&L();return S.cf!=null&&isKL(l)&&Math.round(S.cf)==S.cur?S.cf:S.cur};
/* the playhead and the keys on a camera / keyframe row can sit anywhere from the very start of the track (-0.5, the left edge of the first frame) */
function camGo(f){f=Math.max(-.5,f);cfKeep();S.cf=f;S.cur=Math.max(0,Math.round(f));syncWork();render();paintTL(1)}
let XCAM=true/* export: false leaves the camera out (Use camera unticked) */;const camAt=(l,T)=>{let o=null;const tol=Number.isInteger(T)?.5:5/S.cw;for(const k of l.keys||[])if(Math.abs(k.f-T)<tol&&(!o||Math.abs(k.f-T)<Math.abs(o.f-T)))o=k;return o},camRun=()=>{const l=S.doc&&camLayer(S.doc);return!!(l&&l.vis&&!l.off&&(l.keys||[]).length>1)};
const camSize=(d,l)=>[l.cw||d.w,l.ch||d.h],camKeys=l=>(l.keys||[]).slice().sort((a,b)=>a.f-b.f).map(k=>({s:k.f,cam:k.cam,c:k}));
/* handles of each key's path: [x,y] offsets, the out handle is +h and the in handle -h. An ease key has them from its neighbours (Catmull-Rom) unless it has its own cam.h (Handles switched on); a linear key is a corner without handles */
const camAuto=(ks,i)=>{const P=ks[i].cam,a=ks[i-1],b=ks[i+1];if(!a&&!b)return[0,0];const x=P.px||0,y=P.py||0,ax=a?a.cam.px||0:x,ay=a?a.cam.py||0:y,bx=b?b.cam.px||0:x,by=b?b.cam.py||0:y,q=a&&b?6:3;return[(bx-ax)/q,(by-ay)/q]},
camHan=ks=>ks.map((k,i)=>k.cam.m=='linear'?[0,0]:k.cam.h?[k.cam.h[0],k.cam.h[1]]:camAuto(ks,i));
/* the pose at time T (whole or part frames): the key before it up to the next one. A linear key moves at constant speed to the next key, an ease key starts and ends gently (cam.eo===0: it leaves its key at full speed; the next key's cam.ei===0: it arrives at full speed); before the first and after the last key the camera holds */
function camOf(d,T,l){l=l||camLayer(d);if(!l||!l.vis||l.off)return null;/* off: the camera layer is switched off (the button in the timeline), the scene plays as if it had no camera */const[cw,ch]=camSize(d,l),r=k=>k&&{...k,cw,ch},ks=camKeys(l);if(!ks.length)return null;let i=-1;for(let j=0;j<ks.length;j++)if(ks[j].s<=T)i=j;
const a=ks[Math.max(i,0)],b=ks[i+1],k=a.cam;if(i<0||!b)return r({...CAM0,...k});
const H=camHan(ks),x0=k.px||0,y0=k.py||0,x1=b.cam.px||0,y1=b.cam.py||0,ha=H[i],hb=H[i+1];let u=(T-a.s)/(b.s-a.s);if(k.m!='linear'){const p1=k.eo===0?1/3:0,p2=b.cam.ei===0?2/3:1,v=1-u;u=3*v*u*u*p2+u*u*u+3*v*v*u*p1}
const bz=(p0,p1,p2,p3)=>{const v=1-u;return v*v*v*p0+3*v*v*u*p1+3*v*u*u*p2+u*u*u*p3},z0=k.sc||1,z1=b.cam.sc||1;
return r({px:bz(x0,x0+ha[0],x1-hb[0],x1),py:bz(y0,y0+ha[1],y1-hb[1],y1),rot:(k.rot||0)+((b.cam.rot||0)-(k.rot||0))*u,sc:z0*Math.pow(z1/z0,u),...(l.type=='kf'?{op:(k.op==null?1:k.op)+((b.cam.op==null?1:b.cam.op)-(k.op==null?1:k.op))*u,sy:(k.sy||1)*Math.pow((b.cam.sy||1)/(k.sy||1),u),skx:(k.skx||0)+((b.cam.skx||0)-(k.skx||0))*u,sky:(k.sky||0)+((b.cam.sky||0)-(k.sky||0))*u}:{})})}
const cyCopy=cy=>cy.map(x=>({id:uid(),d:x.d,f:{...JSON.parse(JSON.stringify(x.f)),id:uid()}}));
/* every drawing of a layer in time order, cycles unrolled */
function runs(l,t){const e=ceInfo(),o=[],roll=(c,s,len)=>{for(let u=0,k=0;u<len;k++){const x=c.cy[k%c.cy.length],d=Math.min(x.d,len-u);o.push({s:s+u,d,f:x.f});u+=d}};
if(e&&e.l===l&&t>=e.s&&t<e.s+e.n){roll(e.c,e.s,e.n);return o}let s=0;for(const c of l.clips){if(c.cy)roll(c,s,c.d);else if(c.f)o.push({s,d:c.d,f:c.f});s+=c.d}return o}
/* true (with a note) when the current frame must not be changed because of a cycle */
function cyBlock(){const l=L(),e=ceInfo();if(e){const off=S.cur-e.s;if(l===e.l&&off>=0&&off<e.p)return false;note(l===e.l&&off>=0&&off<e.n?'Repeats follow the first run. Edit the first frames of the cycle':'Finish editing the cycle first');return true}
const c=l&&clipAt(l,S.cur);if(c&&c.cy){note('This is a cycle. Right-click it and choose Edit cycle');return true}return false}
/* how many of the cycle's frames appear at all within a length of d */
const cyShown=(c,d)=>{let t=0,n=0;for(const x of c.cy){if(t<d)n++;t+=x.d}return n},nFr=n=>`${n} frame${n>1?'s':''}`;
function cyMake(){if(!S.doc||S.play||S.ce)return;const g=selected();if(g.length<2)return note('Select two or more frames on one layer to make a cycle');const l=g[0].l;
if(g.some(x=>x.l!==l))return note('A cycle needs frames from a single layer',3000);if(l.locked)return note('Layer is locked');if(g.some(x=>x.c.cy))return note('A cycle cannot contain another cycle. Break it first',3000);
const i=l.clips.indexOf(g[0].c);if(g.some((x,k)=>l.clips[i+k]!==x.c))return note('Frames must be next to each other: no gaps or unselected frames in between',3500);
commitFloat();snap();const c={id:uid(),d:g.reduce((a,x)=>a+x.c.d,0),f:cyId(),cy:g.map(x=>x.c)};l.clips.splice(i,g.length,c);S.csel=new Set([c.id]);S.lid=l.id;syncWork();change()}
/* the cycle at the playhead, otherwise a selected one */
function cyPick(){if(!S.doc)return null;const c=clipAt(L(),S.cur);if(c&&c.cy)return{l:L(),c};const x=selected().find(x=>x.c.cy);return x?{l:x.l,c:x.c}:null}
/* break: the whole stretch becomes ordinary frames; repeats become independent copies */
function cyBreak(){if(!S.doc||S.play)return;cyDone();const p=cyPick();if(!p)return note('No cycle here');const{l,c}=p;if(l.locked)return note('Layer is locked');commitFloat();snap();const out=[],n=c.cy.length;
for(let t=0,k=0;t<c.d;k++){const x=c.cy[k%n],d=Math.min(x.d,c.d-t);out.push(k<n?{...x,d}:mkClip({...JSON.parse(JSON.stringify(x.f)),id:uid()},d));t+=d}
l.clips.splice(l.clips.indexOf(c),1,...out);S.csel=new Set(out.map(x=>x.id));S.lid=l.id;const lost=n-cyShown(c,c.d);syncWork();change();if(lost)note(`${nFr(lost)} cut off by the shorter cycle ${lost>1?'were':'was'} removed`,4000)}
/* Reverse frames (issue #71): every run of two or more selected neighbouring frames on a layer is flipped in place, so the animation plays backwards; each frame keeps its own hold and the run's total length stays the same. Frames or gaps in between that are not selected stay where they are, and a selected cycle is moved as one block, its contents untouched (use Edit cycle to reverse frames inside it). Inside Edit cycle it flips the selected frames of that cycle. Works on raster and vector frames alike */
function revRuns(a,pick){let n=0;for(let i=0;i<a.length;){if(!pick(a[i])){i++;continue}let j=i;while(j<a.length&&pick(a[j]))j++;if(j-i>1){a.splice(i,j-i,...a.slice(i,j).reverse());n+=j-i}i=j}return n}
function framesReverse(){if(!S.doc||S.play)return;const none='Select two or more neighbouring frames to reverse them';
if(S.ce){const e=ceInfo();if(!e)return;const sel=new Set(cySel(e)),t=e.c.cy.slice();if(!revRuns(t,x=>sel.has(x)))return note(none,3000);return cyOp(()=>{revRuns(e.c.cy,x=>sel.has(x))})}
commitFloat();const pick=c=>c.f&&S.csel.has(c.id),jobs=[];let lk=false;
for(const l of S.doc.layers){if(isKL(l)||isAL(l)||!l.clips.some(pick))continue;if(l.locked){lk=true;continue}const t=l.clips.slice();if(revRuns(t,pick))jobs.push([l,t])}
if(!jobs.length)return note(lk?'Layer is locked':none,3000);snap();for(const[l,t]of jobs)l.clips=t;syncWork();change()}
function cyEdit(){if(!S.doc||S.play||S.ce)return;const p=cyPick();if(!p)return note('No cycle here');if(p.l.locked)return note('Layer is locked');if(!p.l.vis)return note('Layer is hidden');commitFloat();
S.lid=p.l.id;S.ce={lid:p.l.id,cid:p.c.id};S.csel=new Set();S.asel.clear();const e=ceInfo();if(S.cur<e.s||S.cur>=e.s+e.n)S.cur=e.s;syncWork();render();tl()}
function cyDone(){if(!S.ce)return;commitFloat();const e=ceInfo();S.ce=null;S.csel=new Set(e?[e.c.id]:[]);if(e){S.lid=e.l.id;if(S.cur>=e.s+e.c.d)S.cur=e.s+e.c.d-1}syncWork();render();tl()}
/* ----- editing the frames inside a cycle ----- */
/* selected frames of the edited cycle, otherwise the one under the playhead */
function cySel(e){const a=e.c.cy.filter(x=>S.csel.has(x.id));if(a.length)return a;const off=S.cur-e.s;return L()===e.l&&off>=0&&off<e.n?[cySub(e.c,off).x]:[]}
const cyStart=(e,x)=>{let s=e.s;for(const y of e.c.cy){if(y===x)break;s+=y.d}return s};
/* one undo step; "fn" changes e.c.cy and may return the frame to move the playhead to */
function cyOp(fn){const e=ceInfo();if(!e)return;commitFloat();snap();const x=fn(e);S.lid=e.l.id;if(x)S.cur=cyStart(e,x);fixN();syncWork();change()}
function cyHold(dd){const e=ceInfo(),a=e&&cySel(e).filter(x=>x.d+dd>=1);if(a&&a.length)cyOp(()=>{a.forEach(x=>x.d+=dd)})}
function cyTime(v){const e=ceInfo(),n=clamp(Math.round(v)||0,0,999),a=e&&cySel(e);if(n&&a&&a.some(x=>x.d!=n))cyOp(()=>{a.forEach(x=>x.d=n)})}
function cyDel(){const e=ceInfo(),a=e&&cySel(e);if(!a||!a.length)return;if(a.length>=e.c.cy.length)return note('A cycle needs at least one frame');cyOp(e=>{const k=e.c.cy.indexOf(a[0]);e.c.cy=e.c.cy.filter(x=>!a.includes(x));S.csel.clear();return e.c.cy[Math.min(k,e.c.cy.length-1)]})}
function cyDup(){const e=ceInfo(),a=e&&cySel(e);if(!a||!a.length)return;cyOp(e=>{const nw=cyCopy(a);e.c.cy.splice(e.c.cy.indexOf(a[a.length-1])+1,0,...nw);S.csel=new Set(nw.map(x=>x.id));return nw[0]})}
function cyNew(){const e=ceInfo();if(!e)return;const a=cySel(e);cyOp(e=>{const n=mkClip(cyId());e.c.cy.splice(a.length?e.c.cy.indexOf(a[a.length-1])+1:e.c.cy.length,0,n);S.csel=new Set([n.id]);return n})}
/* timeline pointer while editing: select, hold (right edge) and reorder inside the cycle; elsewhere it only moves the playhead */
function cyDown(ev,l,lane,tg){const e=ceInfo(),col=Math.max(0,Math.floor((ev.clientX-lane.getBoundingClientRect().left)/S.cw)),el=tg.closest('.clip.sub'),x=el&&e.c.cy.find(x=>x.id==el.dataset.c),multi=ev.ctrlKey||ev.metaKey||ev.shiftKey;S.asel.clear();
if(x&&tg.classList.contains('hnd')){ev.preventDefault();const x0=ev.clientX,d0=x.d;let nd=d0;S.cd=1;return onDoc(m=>{nd=Math.max(1,d0+Math.round((m.clientX-x0)/S.cw));el.style.width=`calc(${nd} * var(--cw,22px) - 1px)`},()=>{S.cd=0;if(nd!=d0)cyOp(()=>{x.d=nd})})}
let can=!!x;if(x){if(multi){if(S.csel.has(x.id)){S.csel.delete(x.id);can=false}else S.csel.add(x.id)}else if(!S.csel.has(x.id))S.csel=new Set([x.id])}else if(!multi)S.csel.clear();S.lid=l.id;go(col);if(!can)return;
ev.preventDefault();const x0=ev.clientX;let to=null;S.cd=1;
onDoc(m=>{if(to==null&&Math.abs(m.clientX-x0)<5)return;const t=(m.clientX-lane.getBoundingClientRect().left)/S.cw-e.s,rest=e.c.cy.filter(y=>!S.csel.has(y.id));let s=0,k=0,at=0;for(const y of e.c.cy){if(!S.csel.has(y.id)&&t>s+y.d/2){k++;at=s+y.d}s+=y.d}to=Math.min(k,rest.length);ghosts([{lid:l.id,s:e.s+at,d:1}])},
()=>{S.cd=0;ghosts([]);if(to==null)return;const mv=e.c.cy.filter(y=>S.csel.has(y.id)),rest=e.c.cy.filter(y=>!S.csel.has(y.id));rest.splice(to,0,...mv);if(rest.some((y,i)=>y!==e.c.cy[i]))cyOp(e=>{e.c.cy=rest;return mv[0]})})}
/* timeline blocks for one cycle clip starting at s */
function cyHTML(l,c,s){const pos=(a,d)=>`left:calc(${a} * var(--cw,22px));width:calc(${d} * var(--cw,22px) - 1px)`,has=f=>f.img||f.strokes.length;
if(S.ce&&S.ce.cid==c.id&&S.ce.lid==l.id){let h='',u=0;for(const x of c.cy){h+=`<div class="clip sub${has(x.f)?' h':''}${S.csel.has(x.id)?' sel':''}" data-c="${x.id}" style="${pos(s+u,x.d)}"><b class="hnd" title="Hold"></b></div>`;u+=x.d}
for(let k=0;u<c.d;k++){const x=c.cy[k%c.cy.length],d=Math.min(x.d,c.d-u);h+=`<div class="rep" style="${pos(s+u,d)}"></div>`;u+=d}return h+`<i class="cyend" style="left:calc(${s+c.d} * var(--cw,22px) - 2px)"></i>`}
const p=cyLen(c);let h='';for(let u=0,k=0;u<c.d;k++){const x=c.cy[k%c.cy.length],d=Math.min(x.d,c.d-u);if(u)h+=`<i class="${u%p?'':'run'}" style="left:calc(${u} * var(--cw,22px) - 1px)"></i>`;u+=d}
return `<div class="clip cyc${c.cy.some(x=>has(x.f))?' h':''}${S.csel.has(c.id)?' sel':''}" data-c="${c.id}" title="Cycle" style="${pos(s,c.d)}">${h}<b class="hnd" title="Hold"></b></div>`}
/* ---------- Renderer ---------- */
function img(s){if(!s)return null;let i=IC.get(s);if(i){IC.delete(s);IC.set(s,i)}if(!i){if(IC.size>400){let n=0;for(const k of IC.keys()){IC.delete(k);if(++n>=100)break}}i=new Image();/* an image only counts as ready once it is decoded: Safari draws a loaded but not yet decoded image as nothing, which wiped the raster work canvas when a stroke was saved */const ok=()=>{i.rd=1;syncWork();render()};i.src=s;i.decode().then(ok,()=>{i.onload=ok;if(i.complete&&i.naturalWidth)ok()});IC.set(s,i)}return i.rd&&i.complete&&i.naturalWidth?i:null}
/* drawings shown at time t (visible raster layers) that are still loading; a broken image counts as settled */
function pending(t){const o=[];for(const l of S.doc.layers){if(!l.vis||l.type!='raster')continue;const f=fa(l,t);if(!f||!f.img)continue;const i=IC.get(f.img);if(!i||!i.complete)o.push(f.img)}return o}
/* ---------- Vector strokes ----------
stroke {c,o,s,br?,z?,k:[node]}; node [x,y,p,ix,iy,ox,oy] = anchor, pen pressure 0..1, in-handle, out-handle (absolute points). Segment i to i+1 is the cubic (anchor i, out i, in i+1, anchor i+1); z=1 closes the path. br={id,name,ps,pmin,pmax} is the applied brush; width at a point = s * vf(stroke,p). A stroke without br uses p itself as the factor. A stroke with no k (older format) is skipped.
Paths also have: fc = fill colour (set = filled, the outline closes itself), ns=1 = the line is not painted, fb=1 = made by the fill bucket.
A node with an 8th value (node[7]=1) starts another contour of the same path (holes of a fill); z closes every contour */
const vKeep=(n,a)=>(a[7]&&(n[7]=1),n);
/* the contours of a path as [first node, one past the last] */
const vSubs=k=>{const o=[];for(let i=1,a=0;i<=k.length;i++)if(i==k.length||k[i][7]){o.push([a,i]);a=i}return o};
const vf=(st,p)=>{const b=st.br;return b?(b.ps?(+b.pmin+(b.pmax-b.pmin)*p)/100:1):p};
const vr=v=>Math.round(v*100)/100,vnode=(x,y,w,ix,iy,ox,oy)=>[vr(x),vr(y),vr(w),vr(ix),vr(iy),vr(ox),vr(oy)];
const vcub=(A,B,t)=>{const u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t;return[a*A[0]+b*A[5]+c*B[3]+d*B[0],a*A[1]+b*A[6]+c*B[4]+d*B[1]]};
const vder=(A,B,t)=>{const u=1-t;return[3*u*u*(A[5]-A[0])+6*u*t*(B[3]-A[5])+3*t*t*(B[0]-B[3]),3*u*u*(A[6]-A[1])+6*u*t*(B[4]-A[6])+3*t*t*(B[1]-B[4])]};
/* samples along a stroke every ~step px: {x,y,r (half width),i,q (the nodes of the segment),t,tx,ty (unit tangent), j (first sample of another contour)} */
function vFlat(st,step){const k=st.k,n=k.length,o=[],s=st.s,one=i=>o.push({x:k[i][0],y:k[i][1],p:k[i][2],r:s*vf(st,k[i][2])/2,i,q:i,t:0,tx:1,ty:0});if(n==1){one(0);return o}
for(const[a,e]of vSubs(k)){const c=e-a,from=o.length,ns=st.z?c:c-1;if(c==1)one(a);else for(let i=0;i<ns;i++){const A=k[a+i],B=k[a+(i+1)%c],h=Math.hypot(A[5]-A[0],A[6]-A[1])+Math.hypot(B[3]-A[5],B[4]-A[6])+Math.hypot(B[0]-B[3],B[1]-B[4]),m=Math.min(128,Math.max(2,Math.ceil(h/step)));
for(let j=i?1:0;j<=m;j++){const t=j/m,p=vcub(A,B,t);let d=vder(A,B,t),l=Math.hypot(d[0],d[1]);if(l<1e-6){d=[B[0]-A[0],B[1]-A[1]];l=Math.hypot(d[0],d[1])||1}o.push({x:p[0],y:p[1],p:A[2]+(B[2]-A[2])*t,r:s*vf(st,A[2]+(B[2]-A[2])*t)/2,i:a+i,q:a+(i+1)%c,t,tx:d[0]/l,ty:d[1]/l})}}if(from)o[from].j=1}return o}
/* draw one stroke with the current fill / stroke style: a constant width is one stroked path, a pressure width is one filled outline with round ends */
function vstroke(c,st){const k=st.k,n=k.length,s=st.s;if(!n)return;if(n==1){c.beginPath();c.arc(k[0][0],k[0][1],Math.max(.25,s*vf(st,k[0][2])/2),0,7);c.fill();return}
let cw=1;for(let i=1;i<n;i++)if(Math.abs(vf(st,k[i][2])-vf(st,k[0][2]))>.02){cw=0;break}
if(cw){c.beginPath();c.moveTo(k[0][0],k[0][1]);for(let i=1;i<n;i++)c.bezierCurveTo(k[i-1][5],k[i-1][6],k[i][3],k[i][4],k[i][0],k[i][1]);if(st.z){c.bezierCurveTo(k[n-1][5],k[n-1][6],k[0][3],k[0][4],k[0][0],k[0][1]);c.closePath()}c.lineWidth=Math.max(.5,s*vf(st,k[0][2]));c.stroke();return}
vRibbon(c,vFlat(st,2))}
/* a filled ribbon along sampled points ({x,y,r,tx,ty}) with round ends */
function vRibbon(c,f){const L=[],R=[];for(const p of f){const r=Math.max(.25,p.r);L.push([p.x-p.ty*r,p.y+p.tx*r]);R.push([p.x+p.ty*r,p.y-p.tx*r])}
const a=f[f.length-1],b=f[0],ta=Math.atan2(a.ty,a.tx),tb=Math.atan2(b.ty,b.tx),ra=Math.max(.25,a.r),rb=Math.max(.25,b.r);c.beginPath();L.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));
for(let j=1;j<=10;j++){const g=ta+Math.PI/2-Math.PI*j/10;c.lineTo(a.x+Math.cos(g)*ra,a.y+Math.sin(g)*ra)}
for(let i=R.length-1;i>=0;i--)c.lineTo(R[i][0],R[i][1]);
for(let j=1;j<=10;j++){const g=tb-Math.PI/2-Math.PI*j/10;c.lineTo(b.x+Math.cos(g)*rb,b.y+Math.sin(g)*rb)}c.closePath();c.fill()}
/* aliased dab: fill only whole pixels whose centre is inside the circle (one pixel minimum) */
/* HB: while a plain hard-edged stroke is stamped (vStamp), the pixel rows of its dabs are collected here and merged into a few spans per row, then filled as one path: the same pixels as one fill per dab, far fewer edges to rasterize */
let HB=null;
const hbAdd=(j,a,b)=>{let r=HB.get(j);if(!r)HB.set(j,r=[]);r.push([a,b])};
const hbFill=(c,m)=>{c.beginPath();for(const[j,a]of m){a.sort((p,q)=>p[0]-q[0]);let s=a[0][0],e=a[0][1];for(let i=1;i<a.length;i++){if(a[i][0]<=e+1){if(a[i][1]>e)e=a[i][1]}else{c.rect(s,j,e-s+1,1);s=a[i][0];e=a[i][1]}}c.rect(s,j,e-s+1,1)}c.fill()};
function hardDab(c,x,y,r){if(!HB)c.beginPath();let hit=0;for(let j=Math.ceil(y-r-.5),e=Math.floor(y+r-.5);j<=e;j++){const h=Math.sqrt(Math.max(0,r*r-(j+.5-y)**2)),x0=Math.ceil(x-h-.5),x1=Math.floor(x+h-.5);if(x1>=x0){if(HB)hbAdd(j,x0,x1);else c.rect(x0,j,x1-x0+1,1);hit=1}}if(!hit){if(HB)hbAdd(Math.floor(y),Math.floor(x),Math.floor(x));else c.rect(Math.floor(x),Math.floor(y),1,1)}if(!HB)c.fill()}
/* soft dab for a hardness below 100%: solid out to hard% of the radius, then a smooth fade to the edge. Dabs overlap along a stroke and build up, so each is thinned by the spacing to keep the edge soft */
const SOFT=new Map();
function softDab(c,x,y,r,col,hard,sp){const q=Math.min(1,sp/100*2.5),k=col+'|'+hard+'|'+q;let t=SOFT.get(k);if(!t){if(SOFT.size>24)SOFT.clear();t=document.createElement('canvas');t.width=t.height=256;const g=t.getContext('2d'),h=hard/100,gr=g.createRadialGradient(128,128,0,128,128,128);for(let i=0;i<=16;i++){const u=i/16,a=1-u*u*(3-2*u);gr.addColorStop(h+(1-h)*u,`rgba(0,0,0,${a>=1?1:1-Math.pow(1-a,q)})`)}g.fillStyle=gr;g.fillRect(0,0,256,256);g.globalCompositeOperation='source-in';g.fillStyle=col;g.fillRect(0,0,256,256);SOFT.set(k,t)}c.drawImage(t,x-r,y-r,r*2,r*2)}
/* brush textures are generated here (seeded, so they look the same on every computer). The tile's alpha is how much paint it removes at 100% depth; it is anchored to the canvas, like paper */
const TEXS=['paper','grain','canvas'],TEXC={};
function texTile(name){if(TEXC[name])return TEXC[name];const N=128,k=document.createElement('canvas');k.width=k.height=N;const x=k.getContext('2d'),im=x.createImageData(N,N);let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,
noise=g=>{const v=Array.from({length:g*g},rnd),sm=t=>t*t*(3-2*t);return(px,py)=>{const gx=px*g/N,gy=py*g/N,i=gx|0,j=gy|0,u=sm(gx-i),w=sm(gy-j),q=(a,b)=>v[(b%g)*g+a%g];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-w)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*w}},n1=noise(32),n2=noise(64);
for(let j=0;j<N;j++)for(let i=0;i<N;i++){let a;if(name=='grain')a=rnd();else if(name=='canvas')a=1-(Math.abs(Math.sin(i*Math.PI/8))+Math.abs(Math.sin(j*Math.PI/8)))/2+(rnd()-.5)*.3;else a=(n1(i,j)*.45+n2(i,j)*.35+rnd()*.2-.5)*2.4+.5;im.data[(j*N+i)*4+3]=Math.max(0,Math.min(1,a))*255}
x.putImageData(im,0,0);return TEXC[name]=k}
/* imported textures: black removes paint, white keeps it. TXR holds them by id (a hash of the image), from the brush library and from opened projects; a project file carries the ones its strokes use (d.texs) */
const TXR=new Map(),TXI=new Map();
const texId=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return'u'+(h>>>0).toString(36)+s.length.toString(36)};
const isTex=id=>TEXS.includes(id)||/^u[0-9a-z]{1,24}$/.test(id||'');
function texAdd(src){const id=texId(src);if(TXR.has(id))return id;const e={src,c:null};TXR.set(id,e);e.ready=new Promise(ok=>{const i=new Image();i.onerror=ok;i.onload=()=>{const k=document.createElement('canvas');k.width=i.naturalWidth;k.height=i.naturalHeight;const x=k.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,k.width,k.height);x.drawImage(i,0,0);const im=x.getImageData(0,0,k.width,k.height),p=im.data;for(let n=0;n<p.length;n+=4){p[n+3]=255-Math.round(p[n]*.299+p[n+1]*.587+p[n+2]*.114);p[n]=p[n+1]=p[n+2]=0}x.putImageData(im,0,0);e.c=k;texChanged();ok()};i.src=src});return id}
/* the removal tile of a texture (alpha = how much paint it takes away); null while an imported one is still loading */
function texGet(id,inv,br=0,co=0){const t=TEXS.includes(id)?texTile(id):TXR.get(id)&&TXR.get(id).c;br=+br||0;co=+co||0;if(!t||!(inv||br||co))return t||null;const key=[id,inv?1:0,br,co].join('|');let v=TXI.get(key);if(!v){if(TXI.size>24)TXI.clear();v=document.createElement('canvas');v.width=t.width;v.height=t.height;const x=v.getContext('2d');x.drawImage(t,0,0);const im=x.getImageData(0,0,v.width,v.height),p=im.data,C=co*2.55,f=259*(C+255)/(255*(259-C));
/* invert first, then contrast around mid gray, then brightness, on the gray as the swatch shows it (black = removed) */
for(let n=3;n<p.length;n+=4){const g=inv?p[n]:255-p[n];p[n]=255-Math.max(0,Math.min(255,Math.round((g-128)*f+128+br*2.55)))}x.putImageData(im,0,0);TXI.set(key,v)}return v}
function texChanged(){VFC.clear();OEC=new WeakMap();vidRedraw();if(window.onTex)onTex()}
/* resolves when an imported image is ready to paint */
const texWait=id=>TXR.has(id)?TXR.get(id).ready:Promise.resolve();
function texLoad(d){if(d&&d.texs&&typeof d.texs=='object')for(const s of Object.values(d.texs))if(typeof s=='string'&&s.startsWith('data:image/'))texAdd(s)}
function texUsed(d){const o={};for(const l of d.layers||[])if(l.clips)for(const f of framesOf(l))for(const s of f.strokes||[]){for(const id of s.br?[s.br.tex,s.br.tip,s.br.dtip]:[]){if(!id||TEXS.includes(id))continue;const src=TXR.has(id)?TXR.get(id).src:d.texs&&d.texs[id];if(src)o[id]=src}}return o}
function texSave(d){const o=texUsed(d);if(Object.keys(o).length)d.texs=o;else delete d.texs}
function texMask(t,br,x,y,w,h){const tile=br.tex&&br.txd&&texGet(br.tex,br.inv,br.tbr,br.tco);if(!tile)return;const s=(+br.txs||100)/100,p=t.createPattern(tile,'repeat');p.setTransform(new DOMMatrix([s,0,0,s,0,0]));t.save();t.globalCompositeOperation='destination-out';t.globalAlpha=br.txd/100;t.fillStyle=p;t.fillRect(x,y,w,h);t.restore()}
/* a stroke with full brush settings is painted like the raster brush: round dabs along the path (spacing, size / opacity pressure, max opacity, antialiasing, texture) */
const VT=document.createElement('canvas');
/* randomness (scatter, size and angle jitter) depends only on the dab's number and the stroke's seed, so a vector stroke
   looks the same every time it is repainted or moved */
const hr=(n,seed)=>{let h=Math.imul(n,0x9E3779B1)^(seed|0);h=Math.imul(h^(h>>>15),0x85EBCA6B);h=Math.imul(h^(h>>>13),0xC2B2AE35);return(h^(h>>>16))>>>0};
/* scatter: the dab is pushed a random way, up to r */
const sct=(n,seed,r)=>{const h=hr(n,seed),a=(h&65535)/65535*6.2832,m=Math.sqrt((h>>>16)/65535)*r;return[Math.cos(a)*m,Math.sin(a)*m]};
/* a custom tip (br.tip, br.dtip) is a shape picked from a drawing, kept like an imported texture (black = ink) and tinted
   with the stroke colour. Until its image has loaded, or if it is missing, the round tip is used */
const isTip=id=>/^u[0-9a-z]{1,24}$/.test(id||''),TIPC=new Map();
function tipImg(id,col){const t=id&&texGet(id);if(!t)return null;const k=id+'|'+col;let v=TIPC.get(k);if(!v){if(TIPC.size>24)TIPC.clear();v=document.createElement('canvas');v.width=t.width;v.height=t.height;const x=v.getContext('2d');x.drawImage(t,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,v.width,v.height);TIPC.set(k,v)}return v}
/* draw it with its longer side = d, turned by th and squashed to q */
function tipStamp(c,im,x,y,d,th,q,aa){const k=d/Math.max(im.width,im.height),w=im.width*k,h=im.height*k;c.save();c.translate(x,y);if(th)c.rotate(th);if(q<1)c.scale(1,q);c.imageSmoothingEnabled=aa||w<im.width;/* shrinking without smoothing would drop thin lines */c.imageSmoothingQuality='high';c.drawImage(im,-w/2,-h/2,w,h);c.restore()}
const brRand=br=>!!(+br.sc||+br.sj||+br.aj);
/* a hard-edged (no antialiasing) flat tip: half width a, half height b, turned by th */
function hardOval(c,x,y,a,b,th){const co=Math.cos(th),si=Math.sin(th),A=co*co/(a*a)+si*si/(b*b),H=Math.sqrt(a*a*si*si+b*b*co*co);let hit=0;if(!HB)c.beginPath();for(let j=Math.ceil(y-H-.5),e=Math.floor(y+H-.5);j<=e;j++){const dy=j+.5-y,B=2*dy*co*si*(1/(a*a)-1/(b*b)),Cq=dy*dy*(si*si/(a*a)+co*co/(b*b))-1,D=B*B-4*A*Cq;if(D<0)continue;const q=Math.sqrt(D),x0=Math.ceil(x+(-B-q)/(2*A)-.5),x1=Math.floor(x+(-B+q)/(2*A)-.5);if(x1>=x0){if(HB)hbAdd(j,x0,x1);else c.rect(x0,j,x1-x0+1,1);hit=1}}if(!hit){if(HB)hbAdd(Math.floor(y),Math.floor(x),Math.floor(x));else c.rect(Math.floor(x),Math.floor(y),1,1)}if(!HB)c.fill()}
/* one dab of the brush tip, used by raster and vector strokes. n = dab number (for the jitters); fillStyle and alpha are set by the caller */
function tipDab(c,x,y,d,br,col,hard,n,seed){let an=-(+br.ang||0);if(+br.sj)d=Math.max(.5,d*(1-br.sj/100*(hr(n,seed^0x5bd1e995)&65535)/65535));if(+br.aj)an+=((hr(n,seed^0x27d4eb2f)&65535)/65535*2-1)*1.8*br.aj;
const r=d/2,q=(+br.rnd||100)/100,th=an*Math.PI/180,im=br.tip&&tipImg(br.tip,col);
if(im)tipStamp(c,im,x,y,d,th,q,br.aa!==false);else if(hard<100){if(q<1){c.save();c.translate(x,y);c.rotate(th);c.scale(1,q);softDab(c,0,0,r,col,hard,+br.sp);c.restore()}else softDab(c,x,y,r,col,hard,+br.sp)}
else if(br.aa){c.beginPath();if(q<1)c.ellipse(x,y,r,r*q,th,0,7);else c.arc(x,y,r,0,7);c.fill()}else if(q<1)hardOval(c,x,y,r,Math.max(.5,r*q),th);else hardDab(c,x,y,r)}
/* dual tip: a second tip (round unless it has its own shape) is stamped along the same path and the stroke keeps (or loses) what it covers.
   d = the main tip's size here; returns the step to the next dab */
function dualDab(c,x,y,d,br,num,seed){const s=Math.max(.5,d*(+br.ds||50)/100);const n=+br.dc||+br.daj?++num.n:0;if(+br.dc){const o=sct(n,seed^0x6c8e9cf5,s*br.dc/100);x+=o[0];y+=o[1]}const im=br.dtip&&tipImg(br.dtip,'#000');if(im)tipStamp(c,im,x,y,s,+br.daj?((hr(n,seed^0x1b873593)&65535)/65535*2-1)*Math.PI*br.daj/100:0,1,br.aa!==false);else if(br.aa){c.beginPath();c.arc(x,y,s/2,0,7);c.fill()}else hardDab(c,x,y,s/2);return Math.max(.5,s*(+br.dp||80)/100)}
const dualOp=br=>br.dm=='cut'?'destination-out':'destination-in';
/* ---------- Boiling lines ----------
stroke.boil = {on,a: strength px, s: wave size px, r: redraws per second, n: how many drawings it cycles through,
wr: how uneven the wave size is in %, ox / oy: how far the whole line jumps in px from drawing to drawing, rd: how much this stroke boils its own way in %, sd: the stroke's own seed,
bl: blob amount in % (how much the thickness changes), bsp: px along the line from one blob to the next, bsr: how uneven that spacing is in %, bx: how uneven the blobs' size is in %}. Only the painting moves; the stroke's nodes (hit test, eraser, editing) stay put.
The time is the frame's when playing or exporting (same result every time) and the clock in the editor, so lines boil while paused too */
const BOIL_DEF={on:1,a:2,s:30,wr:0,ox:0,oy:0,bl:0,bsp:60,bsr:30,bx:50,r:8,n:3,rd:0};
let NOBOIL=0;/* >0 while onion skins are painted: they show the strokes as drawn */
const still=fn=>{NOBOIL++;try{return fn()}finally{NOBOIL--}};
const boilOf=st=>{const b=st.boil;if(NOBOIL||!b||!b.on)return null;const c=(k,lo,hi)=>{const v=b[k]==null||b[k]===''?NaN:+b[k];return Math.max(lo,Math.min(hi,isFinite(v)?v:BOIL_DEF[k]))},rd=c('rd',0,100)/100;
return{a:c('a',.5,50),s:c('s',4,400),r:c('r',1,30),n:Math.round(c('n',2,8)),wr:c('wr',0,100)/100,ox:c('ox',0,100),oy:c('oy',0,100),bl:c('bl',0,100)/100,bsp:c('bsp',4,1000),bsr:c('bsr',0,100)/100,bx:c('bx',0,100)/100,rd,sd:rd?b.sd>>>0||boilSeed(st):0}};
/* for strokes saved without a seed: one from the pen widths, so it stays the same when the stroke is moved */
const boilSeed=st=>{let h=(st.k||[]).length;for(const n of st.k||[])h=Math.imul(h^Math.round(n[2]*1000),16777619);return h>>>0||1};
let BOILAT=null,BOILHOLD=0;/* BOILAT: fixed time in s while one picture is painted; held still while drawing so partial repaints match */
const boilNow=()=>BOILAT!=null?BOILAT:S.drawing?BOILHOLD:(BOILHOLD=performance.now()/1000);
/* a vector layer's boiling preview, l.boilStop: unset = playing, true or 1 = paused with the strokes as drawn, 2 = the boil shown but held still, at the phase of the frame it is on (as playback would show it).
Only the editor cares; playback and export always boil */
const held=(l,fn,t=S.cur)=>{if(!l.boilStop)return fn();if(l.boilStop!==2)return still(fn);const at=BOILAT;BOILAT=t/(S.doc.fps||12);try{return fn()}finally{BOILAT=at}};
const boilPhase=b=>Math.floor(boilNow()*b.r+1e-6)%b.n;
const boilSig=strokes=>{const o=new Set();for(const s of strokes){const b=boilOf(s);if(b)o.add(b.r+':'+b.n+':'+boilPhase(b))}return[...o].join()};
const bhash=(i,j,k)=>{let h=Math.imul(i,374761393)^Math.imul(j,668265263)^Math.imul(k+1,1274126177);h=Math.imul(h^(h>>>13),1103515245);return((h^(h>>>16))>>>0)/2147483647.5-1};
/* smooth noise over the canvas, so strokes that touch stay joined */
const bnoise=(x,y,k)=>{const i=Math.floor(x),j=Math.floor(y),f=t=>t*t*(3-2*t),u=f(x-i),v=f(y-j);return(bhash(i,j,k)*(1-u)+bhash(i+1,j,k)*u)*(1-v)+(bhash(i,j+1,k)*(1-u)+bhash(i+1,j+1,k)*u)*v};
/* moves the sampled points. The noise comes from the canvas position; p.l keeps the length along the path as drawn, for the blobs */
function boilPts(f,b){const ph=boilPhase(b),k=ph*2,{a,s,wr,ox,oy,rd,sd}=b,am=rd?a*(1+rd*.6*bhash(sd,1,0)):a,own=rd?k+(sd%9973+1)*32:0;
/* the whole line's jump: shared, so joined strokes stay joined, unless the stroke boils its own way */
const jump=(o,i)=>{if(!o)return 0;let v=bhash(ph,i,7);if(rd)v+=(bhash(ph,i,own+7)-v)*rd;return o*v},jx=jump(ox,1),jy=jump(oy,2);let len=0,px,py;
for(const p of f){let x=p.x/s,y=p.y/s;if(px!==undefined)len+=Math.hypot(p.x-px,p.y-py);px=p.x;py=p.y;p.l=len;
if(wr){const u=x/2.5,v=y/2.5;x+=wr*.9*bnoise(u,v,k+2000);y+=wr*.9*bnoise(u,v,k+2001)}/* stretches and squeezes the waves */
let dx=bnoise(x,y,k),dy=bnoise(x,y,k+1);if(rd){dx+=(bnoise(x,y,own)-dx)*rd;dy+=(bnoise(x,y,own+1)-dy)*rd}
p.x+=am*dx+jx;p.y+=am*dy+jy}return f}
/* thickness multiplier at a length along the line: one swell per blob, the blobs moving along from drawing to drawing */
function boilBlob(b){const{bl,bsp,bsr,bx,rd,sd,n}=b;if(!bl)return null;const ph=boilPhase(b),k=ph*2+(rd>.5?(sd%9973+1)*32:0),shift=ph/n+(rd?rd*bhash(sd,2,0)*.5:0);
const at=i=>i+bsr*.45*bhash(i,k,3000),size=i=>1-bx*(bhash(i,k,3001)+1)/2;
return l=>{const t=l/bsp+shift;let i=Math.floor(t);if(t<at(i))i--;else if(t>=at(i+1))i++;const a=at(i),u=(t-a)/(at(i+1)-a),h=size(i)+(size(i+1)-size(i))*u;return Math.max(.1,1+bl*h*Math.cos(u*2*Math.PI))}}
/* a boiling stroke is always stamped; strokes without full brush settings get a plain round brush */
const boilStroke=st=>st.br&&st.br.sp?st:{...st,br:{aa:true,sp:8,mo:100,...(st.br||{ps:true,pmin:0,pmax:100})}};
const vSpread=st=>(st.br&&st.br.tip?1.42:1)+(st.br&&+st.br.sc||0)/50;
const vDab=(t,st,num={n:0},blob)=>{const br=st.br,rand=brRand(br);return(x,y,pr,l=0)=>{const d=Math.max(.5,st.s*vf(st,pr)*(blob?blob(l):1)),A=br.os?(+br.omin+(br.omax-br.omin)*pr)/100:1;t.globalAlpha=A<1?1-Math.pow(1-A,Math.min(1,br.sp/100)):1;const n=rand?++num.n:0;if(br.sc){const o=sct(n,br.seed,d*br.sc/100);x+=o[0];y+=o[1]}tipDab(t,x,y,d,br,st.c,+br.hard,n,br.seed);return Math.max(.5,d*br.sp/100)}};
const vDualDab=(t,st,num={n:0},blob)=>(x,y,pr,l=0)=>dualDab(t,x,y,Math.max(.5,st.s*vf(st,pr)*(blob?blob(l):1)),st.br,num,st.br.seed);
/* stamp along points [x,y,pressure] from where the track left off; along: the points carry their length along the line as a 4th value, for the blobs */
function vWalk(k,tr,dab,along){for(;tr.i<k.length;tr.i++){const a=k[tr.i-1],b=k[tr.i];if(b.j){tr.next=0;continue}const len=Math.hypot(b[0]-a[0],b[1]-a[1]);while(tr.next<=len){const u=len?tr.next/len:0;tr.next+=dab(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,along?a[3]+(b[3]-a[3])*u:0);if(!len)break}tr.next=Math.max(0,tr.next-len)}}
const VT2=document.createElement('canvas');
const vBuf=(cv,w,h,col)=>{/* cleared a pixel beyond w x h: drawn scaled (camera zoom), the bitmap's smoothing reads one texel past the source rectangle, and the leftovers of an earlier, larger stroke showed there as thin lines */w+=2;h+=2;if(cv.width<w)cv.width=w;if(cv.height<h)cv.height=h;const t=cv.getContext('2d');t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-over';t.globalAlpha=1;t.clearRect(0,0,w,h);t.fillStyle=col;return t};
function vStamp(c,st,g,W=CW(),H=CH()){const br=st.br,bo=boilOf(st),f=bo?boilPts(vFlat(st,2),bo):vFlat(st,2);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const k=vSpread(st);for(const p of f){const r=p.r*k*(bo?1+bo.bl:1);x0=Math.min(x0,p.x-r);y0=Math.min(y0,p.y-r);x1=Math.max(x1,p.x+r);y1=Math.max(y1,p.y+r)}
x0=Math.max(0,Math.floor(x0)-2);y0=Math.max(0,Math.floor(y0)-2);const w=Math.min(W,Math.ceil(x1)+2)-x0,h=Math.min(H,Math.ceil(y1)+2)-y0;if(!(w>0&&h>0))return;
/* a plain hard-edged stroke on a canvas whose transform is a whole-pixel shift is filled straight into it: one path, no scratch canvas and no copy (the copy was two thirds of the time) */const dm=c.getTransform(),dir=vHard(br)&&(!bo||!bo.bl)&&dm.a==1&&dm.d==1&&!dm.b&&!dm.c&&Number.isInteger(dm.e)&&Number.isInteger(dm.f),t=dir?c:vBuf(VT,w,h,st.c);if(!dir)t.setTransform(1,0,0,1,-x0,-y0);const blob=bo?boilBlob(bo):null,pts=f.map(p=>{const a=blob?[p.x,p.y,p.p,p.l]:[p.x,p.y,p.p];if(p.j)a.j=1;return a}),run=dab=>{if(pts.length==1)dab(...pts[0]);else vWalk(pts,{i:1,next:0},dab,!!blob)};
if(dir){c.save();c.fillStyle=st.c;HB=new Map();let hm;try{run(vDab(c,st,undefined,blob))}finally{hm=HB;HB=null}/* vDab sets the alpha itself, so it is set after the dabs */c.globalAlpha=g*Math.min(st.o,(br.mo||100)/100);if(hm.size)hbFill(c,hm);c.restore();return}if(vHard(br)){HB=new Map();let hm;try{run(vDab(t,st,undefined,blob))}finally{hm=HB;HB=null}if(hm.size)hbFill(t,hm)}else run(vDab(t,st,undefined,blob));t.globalAlpha=1;texMask(t,br,x0,y0,w,h);
if(br.du){const u=vBuf(VT2,w,h,'#000');u.setTransform(1,0,0,1,-x0,-y0);run(vDualDab(u,st,undefined,blob));t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation=dualOp(br);t.drawImage(VT2,0,0,w,h,0,0,w,h)}
c.globalAlpha=g*Math.min(st.o,(br.mo||100)/100);c.drawImage(VT,0,0,w,h,x0,y0,w,h)}
/* the freehand stroke being drawn is stamped once: each frame only adds the dabs of the new points, so a long stroke stays as quick as a short one */
let LV=null;
function vLive(c,st){const k=st.k,n=k.length,W=CW(),H=CH(),br=st.br;if(!LV||LV.st!==st||LV.k!==k||LV.c.width!=W||LV.c.height!=H){const mk=()=>{const a=document.createElement('canvas');a.width=W;a.height=H;return a};
LV={st,k,c:mk(),d:br.du?mk():null,tr:{i:1,next:0},tr2:{i:1,next:0},num:{n:0},num2:{n:0},b:[1e9,1e9,-1e9,-1e9]};if(n){const a=LV.c.getContext('2d');a.fillStyle=st.c;vDab(a,st)(...k[0].slice(0,3));if(LV.d)vDualDab(LV.d.getContext('2d'),st)(...k[0].slice(0,3))}}
const t=LV.c.getContext('2d'),grow=p=>{const r=st.s*vf(st,p[2])/2*vSpread(st)+2,b=LV.b;b[0]=Math.min(b[0],p[0]-r);b[1]=Math.min(b[1],p[1]-r);b[2]=Math.max(b[2],p[0]+r);b[3]=Math.max(b[3],p[1]+r)};t.fillStyle=st.c;if(n)grow(k[0]);for(let i=LV.tr.i;i<n;i++)grow(k[i]);
vWalk(k,LV.tr,vDab(t,st,LV.num));if(LV.d)vWalk(k,LV.tr2,vDualDab(LV.d.getContext('2d'),st,LV.num2));
const x=Math.max(0,Math.floor(LV.b[0])),y=Math.max(0,Math.floor(LV.b[1])),w=Math.min(W,Math.ceil(LV.b[2]))-x,h=Math.min(H,Math.ceil(LV.b[3]))-y;if(!(w>0&&h>0))return;
const v=vBuf(VT,w,h,st.c);v.drawImage(LV.c,x,y,w,h,0,0,w,h);v.setTransform(1,0,0,1,-x,-y);texMask(v,br,x,y,w,h);if(LV.d){v.setTransform(1,0,0,1,0,0);v.globalCompositeOperation=dualOp(br);v.drawImage(LV.d,x,y,w,h,0,0,w,h)}const g=c.globalAlpha;c.globalAlpha=g*Math.min(st.o,(br.mo||100)/100);c.drawImage(VT,0,0,w,h,x,y,w,h);c.globalAlpha=g}
/* the line of one path */
/* a boiling stroke whose brush is a plain round one (hard, round, no tip, texture, dual tip, scatter, jitter, opacity by pressure or reduced max opacity, and a stamp spacing tight enough to look continuous) is painted as one filled ribbon of its boiled points instead of hundreds of stamps: the same picture, several times quicker on a cold cache, which is what playback of many boiling strokes waits for. A stroke drawn in the app always carries a full brush (brNorm, spacing 10 by default), so the test looks at what the brush does, not at whether it has a spacing. Anything else stays stamped, and so does a boil with blob thickness on (its bulges come out rounder when stamped) */
const vPlain=br=>!br||!(br.tip||br.tex||br.du||br.os||+br.sc||+br.sj||+br.aj||br.aa===false||+br.sp>25||(br.mo!=null&&+br.mo<100)||(br.rnd!=null&&+br.rnd<100)||(br.hard!=null&&+br.hard<100));
/* a plain hard-edged (not antialiased) round brush: opaque dabs, so a whole stroke can be one path */
const vHard=br=>br.aa===false&&vPlain({...br,aa:true,rnd:100})&&!(+br.mo<100);
function vPlainBoil(c,s,g,bo){const k=s.k;if(bo.bl||k.length<2||!vPlain(s.br)||k.some(n=>n[7]))return false;const f=boilPts(vFlat(s,2),bo);for(const p of f)p.r=Math.max(.25,p.r)+.2;/* stacked antialiased dabs end up about 0.2px bolder per side than a single fill, so the ribbon is widened to match */c.globalAlpha=g*s.o;c.fillStyle=s.c;vRibbon(c,f);return true}
function vLine(c,s,g){const bo=boilOf(s);if(bo)return vPlainBoil(c,s,g,bo)||vStamp(c,boilStroke(s),g);if(s.br&&s.br.sp)return vStamp(c,s,g);c.globalAlpha=g*s.o;c.strokeStyle=c.fillStyle=s.c;vstroke(c,s)}
/* the inside of a path; it boils with the same noise as a line drawn there */
function vFill(c,s){const bo=boilOf(s),f=bo?boilPts(vFlat(s,2),bo):vFlat(s,2);c.beginPath();f.forEach((p,i)=>i&&!p.j?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.fillStyle=s.fc;c.fill('evenodd')}
const VG=document.createElement('canvas');
function vec(c,ss){const g=c.globalAlpha;c.lineCap=c.lineJoin='round';for(const s of ss){if(!s.k||!s.k.length)continue;if(!s.fc){if(!s.ns)vLine(c,s,g)}else if(s.ns){c.globalAlpha=g*s.o;vFill(c,s)}else if(s.o>=1){c.globalAlpha=g;vFill(c,s);vLine(c,s,g)}
/* a see-through path with both: painted whole first, so the line does not show the fill through it */
else{/* only the part of the canvas the path covers is used as scratch (a full-size scratch per path was the slow part) */const m=c.getTransform(),b=vBox(s);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[u,v]of[[b[0],b[1]],[b[2],b[1]],[b[0],b[3]],[b[2],b[3]]]){const X=m.a*u+m.c*v+m.e,Y=m.b*u+m.d*v+m.f;x0=Math.min(x0,X);x1=Math.max(x1,X);y0=Math.min(y0,Y);y1=Math.max(y1,Y)}
x0=Math.max(0,Math.floor(x0)-2);y0=Math.max(0,Math.floor(y0)-2);x1=Math.min(c.canvas.width,Math.ceil(x1)+2);y1=Math.min(c.canvas.height,Math.ceil(y1)+2);if(x1<=x0||y1<=y0)continue;
VG.width=x1-x0;VG.height=y1-y0;const t=VG.getContext('2d');t.setTransform(m.a,m.b,m.c,m.d,m.e-x0,m.f-y0);t.lineCap=t.lineJoin='round';vFill(t,s);vLine(t,{...s,o:1},1);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=g*s.o;c.drawImage(VG,x0,y0);c.restore()}}c.globalAlpha=g}
/* fit smooth cubic Beziers to raw pen points [{x,y,w}] (Schneider's algorithm); tol = largest allowed gap in canvas px; returns nodes */
function vFit(P,tol){const q=[];for(const p of P){const l=q[q.length-1];if(l&&Math.hypot(p.x-l.x,p.y-l.y)<.05)l.w=Math.max(l.w,p.w);else q.push({x:p.x,y:p.y,w:p.w})}
if(q.length==1){const p=q[0];return[vnode(p.x,p.y,p.w,p.x,p.y,p.x,p.y)]}
for(let it=0;it<2;it++){const w=q.map(p=>p.w);for(let i=1;i<q.length-1;i++)q[i].w=(w[i-1]+2*w[i]+w[i+1])/4}
if(q.length==2)return q.map(p=>vnode(p.x,p.y,p.w,p.x,p.y,p.x,p.y));
/* a fast stroke has points far apart, where a curve through them could swing away from what was drawn: add points along the straight path between them so the fit has to follow it */
{const gap=Math.max(1,tol*2),r=[q[0]];for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],n=Math.ceil(Math.hypot(b.x-a.x,b.y-a.y)/gap);for(let j=1;j<=n;j++){const u=j/n;r.push({x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,w:a.w+(b.w-a.w)*u})}}q.length=0;for(const p of r)q.push(p)}
const d=q.map(p=>[p.x,p.y]),H=Math.hypot,nz=v=>{const l=H(v[0],v[1])||1;return[v[0]/l,v[1]/l]},sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],mul=(a,s)=>[a[0]*s,a[1]*s],dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const bz=(c,t)=>{const u=1-t;return[u*u*u*c[0][0]+3*u*u*t*c[1][0]+3*u*t*t*c[2][0]+t*t*t*c[3][0],u*u*u*c[0][1]+3*u*u*t*c[1][1]+3*u*t*t*c[2][1]+t*t*t*c[3][1]]},
b1=(c,t)=>{const u=1-t;return[3*u*u*(c[1][0]-c[0][0])+6*u*t*(c[2][0]-c[1][0])+3*t*t*(c[3][0]-c[2][0]),3*u*u*(c[1][1]-c[0][1])+6*u*t*(c[2][1]-c[1][1])+3*t*t*(c[3][1]-c[2][1])]},
b2=(c,t)=>{const u=1-t;return[6*u*(c[2][0]-2*c[1][0]+c[0][0])+6*t*(c[3][0]-2*c[2][0]+c[1][0]),6*u*(c[2][1]-2*c[1][1]+c[0][1])+6*t*(c[3][1]-2*c[2][1]+c[1][1])]};
const chord=(a,b)=>{const u=[0];for(let i=a+1;i<=b;i++)u.push(u[u.length-1]+H(d[i][0]-d[i-1][0],d[i][1]-d[i-1][1]));const T=u[u.length-1]||1;return u.map(x=>x/T)};
function gen(a,b,u,t1,t2){const P0=d[a],P3=d[b];let c00=0,c01=0,c11=0,x0=0,x1=0;for(let i=0;i<u.length;i++){const t=u[i],m=1-t,B0=m*m*m,B1=3*t*m*m,B2=3*t*t*m,B3=t*t*t,A1=mul(t1,B1),A2=mul(t2,B2),tmp=sub(d[a+i],add(mul(P0,B0+B1),mul(P3,B2+B3)));c00+=dot(A1,A1);c01+=dot(A1,A2);c11+=dot(A2,A2);x0+=dot(A1,tmp);x1+=dot(A2,tmp)}
const det=c00*c11-c01*c01,len=H(P3[0]-P0[0],P3[1]-P0[1]);let al=det?(x0*c11-x1*c01)/det:0,ar=det?(c00*x1-c01*x0)/det:0;if(al<1e-6*len||ar<1e-6*len)al=ar=len/3;return[P0,add(P0,mul(t1,al)),add(P3,mul(t2,ar)),P3]}
function err(a,b,c,u){let m=0,at=(a+b)>>1;for(let i=1;i<u.length-1;i++){const p=bz(c,u[i]),e=(p[0]-d[a+i][0])**2+(p[1]-d[a+i][1])**2;if(e>=m){m=e;at=a+i}}return[m,at]}
function rep(a,b,c,u){return u.map((t,i)=>{const p=bz(c,t),f=b1(c,t),g=b2(c,t),e=sub(p,d[a+i]),n=dot(e,f),m=dot(f,f)+dot(e,g);return m?Math.min(1,Math.max(0,t-n/m)):t})}
const out=[];function fit(a,b,t1,t2){if(b-a==1){const k=H(d[b][0]-d[a][0],d[b][1]-d[a][1])/3;out.push([d[a],add(d[a],mul(t1,k)),add(d[b],mul(t2,k)),d[b],a,b]);return}
let u=chord(a,b),c=gen(a,b,u,t1,t2),[m,at]=err(a,b,c,u);if(m<tol*tol){out.push([...c,a,b]);return}
if(m<tol*tol*16)for(let i=0;i<4;i++){u=rep(a,b,c,u);c=gen(a,b,u,t1,t2);[m,at]=err(a,b,c,u);if(m<tol*tol){out.push([...c,a,b]);return}}
at=Math.min(b-1,Math.max(a+1,at));const tc=nz(sub(d[at-1],d[at+1]));fit(a,at,t1,tc);fit(at,b,mul(tc,-1),t2)}
const end=(i,j)=>{let k=j;while(k!=i&&H(d[k][0]-d[i][0],d[k][1]-d[i][1])<2)k+=j>i?-1:1;return nz(sub(d[k==i?j:k],d[i]))};
const last=d.length-1;fit(0,last,end(0,Math.min(last,Math.max(1,3))),end(last,Math.max(0,last-3)));
const nd=[],o0=out[0];nd.push(vnode(o0[0][0],o0[0][1],q[o0[4]].w,o0[0][0],o0[0][1],o0[1][0],o0[1][1]));
out.forEach((s,i)=>{const nx=out[i+1];nd.push(vnode(s[3][0],s[3][1],q[s[5]].w,s[2][0],s[2][1],nx?nx[1][0]:s[3][0],nx?nx[1][1]:s[3][1]))});return nd}
/* pen strokes: a stylus reports very many points with slight hand wobble, and the fit would add nodes to follow it. Settings > Pen (0-100) evens the points out first and lets the curve stray a little further */
const penRed=()=>{let v=30;try{v=+(localStorage.getItem('takure.penreduce')??30)}catch(e){}return clamp(v||0,0,100)};
function penCalm(P,v){let q=P;for(let n=Math.round(v/10);n>0;n--)q=q.map((p,i)=>i&&i<q.length-1?{x:(q[i-1].x+2*p.x+q[i+1].x)/4,y:(q[i-1].y+2*p.y+q[i+1].y)/4,w:p.w}:p);return q}
/* cutting eraser: split a Bezier at t / take the part between t0 and t1 */
function bezSplit(c,t){const[a,b,d,e]=c,L=(p,q)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],ab=L(a,b),bc=L(b,d),cd=L(d,e),abc=L(ab,bc),bcd=L(bc,cd),m=L(abc,bcd);return[[a,ab,abc,m],[m,bcd,cd,e]]}
function bezSub(c,t0,t1){let r=c;if(t0>0)r=bezSplit(r,t0)[1];if(t1<1){const u=t0<1?(t1-t0)/(1-t0):1;r=bezSplit(r,u)[0]}return r}
const vdist=(p,path)=>{let m=1e9;if(path.length==1)return Math.hypot(p.x-path[0][0],p.y-path[0][1]);for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((p.x-a[0])*dx+(p.y-a[1])*dy)/l:0;t=t<0?0:t>1?1:t;const e=Math.hypot(p.x-a[0]-dx*t,p.y-a[1]-dy*t);if(e<m)m=e}return m};
/* the part of an (open) stroke between samples p0 and p1, or null when it is only a sliver */
function vSub(st,p0,p1){const k=st.k,pcs=[];if(k.length==1)return{c:st.c,o:st.o,s:st.s,br:st.br,boil:st.boil,k:[k[0]]};
for(let i=p0.i;i<=p1.i&&i<k.length-1;i++){const A=k[i],B=k[i+1],t0=i==p0.i?p0.t:0,t1=i==p1.i?p1.t:1;if(t1-t0<1e-6)continue;pcs.push({c:bezSub([[A[0],A[1]],[A[5],A[6]],[B[3],B[4]],[B[0],B[1]]],t0,t1),w0:A[2]+(B[2]-A[2])*t0,w1:A[2]+(B[2]-A[2])*t1})}
if(!pcs.length)return null;const nd=[],f=pcs[0].c;nd.push(vnode(f[0][0],f[0][1],pcs[0].w0,f[0][0],f[0][1],f[1][0],f[1][1]));
pcs.forEach((p,i)=>{const e=p.c[3],nx=pcs[i+1];nd.push(vnode(e[0],e[1],p.w1,p.c[2][0],p.c[2][1],nx?nx.c[1][0]:e[0],nx?nx.c[1][1]:e[1]))});return{c:st.c,o:st.o,s:st.s,br:st.br,boil:st.boil,k:nd}}
function vBox(st){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,w=0;for(const n of st.k){for(let j=0;j<7;j+=j==2?1:2){if(j==2){const q=vf(st,n[2]);if(q>w)w=q;continue}x0=Math.min(x0,n[j]);x1=Math.max(x1,n[j]);y0=Math.min(y0,n[j+1]);y1=Math.max(y1,n[j+1])}}const bo=boilOf(st),p=st.s*w/2*vSpread(st)*(bo?1+bo.bl:1)+(bo?bo.a*(1+.6*bo.rd)+Math.max(bo.ox,bo.oy):0);return[x0-p,y0-p,x1+p,y1+p]}
/* erase along a path (polyline, radius r): strokes it crosses are cut where it passes; returns true when anything changed */
function vecErase(f,path,r){let X0=1e9,Y0=1e9,X1=-1e9,Y1=-1e9;for(const p of path){X0=Math.min(X0,p[0]);X1=Math.max(X1,p[0]);Y0=Math.min(Y0,p[1]);Y1=Math.max(Y1,p[1])}
const res=[];let hit=0;for(const st of f.strokes){/* a fill without a line is not something to cut */if(!st.k||!st.k.length||st.ns){res.push(st);continue}const b=vBox(st);if(b[2]<X0-r||b[0]>X1+r||b[3]<Y0-r||b[1]>Y1+r){res.push(st);continue}
const{fc,fb,...line}=st,parts=[];let cut=0;for(const[a,e]of vSubs(st.k)){const k=st.k.slice(a,e);k[0]=k[0].slice(0,7);const loop=st.z&&k.length>1,src={...line,z:0,k:loop?[...k,k[0]]:k},fl=vFlat(src,1.5),er=fl.map(p=>vdist(p,path)<r+p.r);
if(!er.some(Boolean)){parts.push({...line,k});continue}cut=1;for(let i=0;i<fl.length;){if(er[i]){i++;continue}let j=i;while(j+1<fl.length&&!er[j+1])j++;const ns=vSub(src,fl[i],fl[j]);if(ns)parts.push(ns);i=j+1}}
if(!cut){res.push(st);continue}hit=1;/* the fill keeps its shape, only the line is cut */if(fc)res.push({...st,ns:1});res.push(...parts)}
if(hit)f.strokes=res;return hit}
function body(c,l,f,ed){if(l.type=='raster'){const s=ed&&f.id==S.wf?work:(S.play&&IB.get(f.img))||img(f.img);s&&dr(c,s)}else vecFrame(c,f)}
/* render cache: each vector drawing is painted once into its own canvas (cropped to the ink) and reused until a stroke changes. The stroke being drawn is painted live on top */
const VFC=new Map(),VFMAX=48e6;
const vItem=s=>({k:s.k,sig:[s.k&&s.k.length,s.c,s.o,s.s,s.z,s.br,s.boil,s.fc,s.ns],box:s.k&&s.k.length?vBox(s):null});
/* strokes changed in a cached frame (the eraser cuts a few at a time): repaint only the areas of the strokes that went or came; false when that is not enough */
function vPatch(e,list){const at=new Map(e.items.map((it,i)=>[it.k,i])),kept=new Set(),dirty=[],items=[];let last=-1;
for(const s of list){const i=at.get(s.k),it=e.items[i],n=vItem(s);items.push(n);if(it&&it.sig.every((v,j)=>v===n.sig[j])){if(i<last)return false;last=i;kept.add(i)}else if(n.box){const b=n.box;if(b[0]<e.x||b[1]<e.y||b[2]>e.x+e.c.width||b[3]>e.y+e.c.height)return false;dirty.push(b)}}
e.items.forEach((it,i)=>{if(!kept.has(i)&&it.box)dirty.push(it.box)});e.items=items;if(!dirty.length)return true;
const rs=dirty.map(b=>[Math.floor(b[0])-2,Math.floor(b[1])-2,Math.ceil(b[2])+2,Math.ceil(b[3])+2]),hit=b=>b&&rs.some(r=>b[0]<r[2]&&b[2]>r[0]&&b[1]<r[3]&&b[3]>r[1]),q=e.c.getContext('2d');
q.save();q.beginPath();for(const r of rs)q.rect(r[0],r[1],r[2]-r[0],r[3]-r[1]);q.clip();q.clearRect(e.x,e.y,e.c.width,e.c.height);vec(q,list.filter((s,i)=>hit(items[i].box)));q.restore();return true}
/* a drawing with boiling strokes is cached once per phase */
const BOILKEYS=new WeakMap();
function boilKey(f,list){const sig=boilSig(list);if(!sig)return f;let m=BOILKEYS.get(f);if(!m)BOILKEYS.set(f,m=new Map());let k=m.get(sig);if(!k)m.set(sig,k={});return k}
/* playback buffering. Drawings are decoded into ImageBitmaps in Safari and Firefox, where that keeps the decode off the main thread (one at a time, a limited number kept; in Chrome the image is decoded by the paint itself) and every frame is painted once into a scratch canvas ahead of the playhead, so the vector render caches and the decoded images are ready before a frame is shown. Without this the first pass over a heavy loop paints and decodes each frame on the spot */
const IB=new Map(),IBP=new Set(),IBF=new Set(),BM=!!window.createImageBitmap&&!window.chrome,IBMAX=64e6;let IBPX=0,IBQ=Promise.resolve(),VFULL=0,WOK=1,WS=null;
function bmLoad(s){if(!BM||IB.has(s)||IBP.has(s)||IBF.has(s))return;const i=IC.get(s);if(!i||!i.complete)return;if(!i.naturalWidth){IBF.add(s);return}IBP.add(s);
IBQ=IBQ.then(()=>i.decode().then(()=>createImageBitmap(i))).then(b=>{IBP.delete(s);if(!S.play){b.close();return}IB.set(s,b);IBPX+=b.width*b.height;for(const[k,v]of IB){if(IBPX<=IBMAX)break;IB.delete(k);IBPX-=v.width*v.height;v.close()}},()=>{IBP.delete(s);IBF.add(s)})}
function bmFree(){for(const v of IB.values())v.close();IB.clear();IBF.clear();IBPX=0}
const rasterSrcs=t=>{const o=[];for(const l of S.doc.layers){if(!l.vis||l.type!='raster')continue;const f=fa(l,t);if(f&&f.img)o.push(f.img)}return o};
function warmFrame(n){if(S.wd.has(n))return 1;if(!rasterSrcs(n).every(s=>{const i=IC.get(s);return i&&i.complete&&(!BM||IB.has(s)||IBF.has(s))}))return 0;
if(WOK&&!VFULL){WS=WS||document.createElement('canvas');if(WS.width!=cv.width||WS.height!=cv.height){WS.width=cv.width;WS.height=cv.height}const ct=CAMT;CAMT=n;try{paint(WS.getContext('2d'),n,0)}finally{CAMT=ct}}S.wd.add(n);return 1}
/* keeps the render cache inside VFMAX. Normally the least recently used drawing goes. While playing a loop that does not fit, that would throw out each drawing just before it is needed again (every frame a miss), so drawings used within the last loop (S.per) are kept and the one just painted is dropped instead: the part of the loop that fits stays cached */
function vfcTrim(id,e){const now=performance.now();e.t=now;let n=0;for(const v of VFC.values())n+=v.c?v.c.width*v.c.height:0;if(n<=VFMAX)return;VFULL=1;for(const[k,v]of VFC){if(n<=VFMAX)break;if(k===id)continue;if(S.play&&S.per&&now-(v.t||0)<S.per){VFC.delete(id);return 1}n-=v.c?v.c.width*v.c.height:0;VFC.delete(k)}}
/* a vector drawing under a camera zoomed in: the cache is made at 1.5x or 2x so the picture stays sharp, and painted down to the zoom. Beyond 2x only a part of the drawing is in view and it is painted straight (strokes out of view cost nothing) */
const ZK=new WeakMap();let ZOFF=0;/* when the zoomed caches of a loop do not fit, building them is wasted work: paint straight for a few seconds, then try again */
/* the cache scale (pixels per project pixel) for what is on screen: the camera zoom times RS. Up to 1 in steps of 1/8, then the 1.25 / 1.5 / 2 steps */
const vScale=()=>{const e=RS*CAMZ;return e<=1.001?Math.max(.25,Math.ceil(e*8-1e-6)/8):e<=1.25?1.25:e<=1.5?1.5:e<=2?2:0};
/* the strokes that can show on a canvas c with its current transform (camera zoom, rotation, pan): a zoomed-in camera sees only a small part of the drawing, and painting the rest is wasted work. The box of a stroke (vBox) already includes its width and boil. */
function vCull(c,list){const m=c.getTransform(),inv=m.inverse(),w=c.canvas.width,h=c.canvas.height;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of[[0,0],[w,0],[0,h],[w,h]]){const q=inv.transformPoint({x,y});x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);y0=Math.min(y0,q.y);y1=Math.max(y1,q.y)}
return list.filter(st=>{if(!st.k||!st.k.length)return false;const b=vBox(st);return b[2]>=x0&&b[0]<=x1&&b[3]>=y0&&b[1]<=y1})}
function vecZ(c,f,list){const s=vScale();if(!s||performance.now()<ZOFF){vec(c,vCull(c,list));return}
const W=CW(),H=CH(),key=[W,H,s];for(const q of list)key.push(q.k,q.k&&q.k.length,q.c,q.o,q.s,q.z,q.br,q.boil,q.fc,q.ns);const id=boilKey(f,list);let m=ZK.get(id);if(!m)ZK.set(id,m={});const kk=m[s]||(m[s]={});let e=VFC.get(kk);VFC.delete(kk);
if(!e||e.key.length!=key.length||e.key.some((v,i)=>v!==key[i])){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of list)if(q.k&&q.k.length){const b=vBox(q);x0=Math.min(x0,b[0]);y0=Math.min(y0,b[1]);x1=Math.max(x1,b[2]);y1=Math.max(y1,b[3])}
x0=Math.max(0,Math.floor(x0)-2);y0=Math.max(0,Math.floor(y0)-2);x1=Math.min(W,Math.ceil(x1)+2);y1=Math.min(H,Math.ceil(y1)+2);e={key,x:x0,y:y0,c:null};const w=Math.ceil((x1-x0)*s),h=Math.ceil((y1-y0)*s);if(w>0&&h>0){e.c=document.createElement('canvas');e.c.width=w;e.c.height=h;const q=e.c.getContext('2d');q.scale(s,s);q.translate(-x0,-y0);vec(q,list)}}
VFC.set(kk,e);if(e.c)c.drawImage(e.c,e.x,e.y,e.c.width/s,e.c.height/s);if(vfcTrim(kk,e))ZOFF=performance.now()+4000}
function vecFrame(c,f){const at=BOILAT;BOILAT=boilNow();try{vecDraw(c,f)}finally{BOILAT=at}}
function vecDraw(c,f){const top=S.drawing&&S.st&&f.strokes[f.strokes.length-1]===S.st,low=!top&&S.drawing&&S.st&&f.strokes[0]===S.st/* drawn behind */,live=top||low?S.st:null,list=top?f.strokes.slice(0,-1):low?f.strokes.slice(1):f.strokes;
const drawLive=()=>{if(live.br&&live.br.sp&&S.sraw&&!S.shp)vLive(c,live);else{const g=c.globalAlpha;vec(c,[live]);c.globalAlpha=g}};if(low)drawLive();
if(CAMZ>1.001||RS<1){if(list.length)vecZ(c,f,list)}else if(list.length){const W=CW(),H=CH(),key=[W,H];for(const s of list)key.push(s.k,s.k&&s.k.length,s.c,s.o,s.s,s.z,s.br,s.boil,s.fc,s.ns);const id=boilKey(f,list);let e=VFC.get(id);VFC.delete(id);
if(!e||e.key.length!=key.length||e.key.some((v,i)=>v!==key[i])){const old=e&&e.c&&e.key.length<key.length&&e.key.every((v,i)=>v===key[i])?e:null,add=old?list.slice((old.key.length-2)/10):list;
if(!old&&e&&e.c&&e.key[0]===W&&e.key[1]===H&&vPatch(e,list))e.key=key;else{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const s of add)if(s.k&&s.k.length){const b=vBox(s);x0=Math.min(x0,b[0]);y0=Math.min(y0,b[1]);x1=Math.max(x1,b[2]);y1=Math.max(y1,b[3])}
x0=Math.floor(x0)-2;y0=Math.floor(y0)-2;x1=Math.ceil(x1)+2;y1=Math.ceil(y1)+2;if(old){x0=Math.min(x0,old.x);y0=Math.min(y0,old.y);x1=Math.max(x1,old.x+old.c.width);y1=Math.max(y1,old.y+old.c.height)}x0=Math.max(0,x0);y0=Math.max(0,y0);const w=Math.min(W,x1)-x0,h=Math.min(H,y1)-y0;e={key,x:x0,y:y0,c:null};if(w>0&&h>0){e.c=document.createElement('canvas');e.c.width=w;e.c.height=h;const q=e.c.getContext('2d');if(old)q.drawImage(old.c,old.x-x0,old.y-y0);q.translate(-x0,-y0);vec(q,add)}e.items=list.map(vItem)}}
VFC.set(id,e);if(e.c)c.drawImage(e.c,e.x,e.y);vfcTrim(id,e)}
if(top)drawLive();else if(!live)LV=null}
/* out-of-peg edit of an onion skin: f.oq={b:box,q:quad} moves how this drawing shows as an onion skin, never the drawing itself. Nearest-pixel warp, no antialiasing */
let OEC=new WeakMap();
function oeSrc(l,f,b){const k=(f.img||'')+'|'+(f.strokes?JSON.stringify(f.strokes)+boilSig(f.strokes):'')+'|'+b.x+','+b.y+','+b.w+','+b.h,h=OEC.get(f);if(h&&h.k==k)return h.c;const a=document.createElement('canvas');a.width=CW();a.height=CH();body(a.getContext('2d'),l,f,0);const c=document.createElement('canvas');c.width=b.w;c.height=b.h;c.getContext('2d').drawImage(a,-b.x,-b.y);/* a drawing still loading (right after opening a project) is not cached; img() re-renders when it arrives */if(l.type!='raster'||img(f.img))OEC.set(f,{k,c});return c}
function ghost(c,l,f,col,al){const d=S.doc;tint.width=CW();tint.height=CH();const t=tint.getContext('2d'),x=S.xf&&S.xf.on&&S.xf.f===f?S.xf:null,e=x?{b:x.box,q:x.q,c:x.c}:S.on.pg?f.oq:null;if(e){const a=S.saa;S.saa=0;try{warp(t,e.c||still(()=>oeSrc(l,f,e.b)),e.q)}finally{S.saa=a}}else still(()=>body(t,l,f,0));t.globalCompositeOperation='source-atop';t.fillStyle=col;t.fillRect(0,0,tint.width,tint.height);c.globalAlpha=al*l.op*KFOP;c.drawImage(tint,0,0);c.globalAlpha=1}
function onionOf(c,l,t,ed){if(l.type=='video'||!ed||!l.onion)return;const q=nb(l,t);q.pv.forEach(x=>ghost(c,l,x.f,S.on.cb,S.on.fade?S.on.o/(x.k+1):S.on.o));q.nx.forEach(x=>ghost(c,l,x.f,S.on.ca,S.on.fade?S.on.o/(x.k+1):S.on.o))}
function layerOf(c,l,t,ed){const d=S.doc;if(l.type=='video'){vdraw(c,l,t/d.fps,d,BL());return}const f=fa(l,t);if(f){c.globalAlpha=l.op*KFOP;if(ed)held(l,()=>body(c,l,f,ed),t);else body(c,l,f,ed);c.globalAlpha=1}}
function layerOf(c,l,t,ed){const d=S.doc;if(isKL(l))return;if(l.type=='video'){vdraw(c,l,t/d.fps,d,BL());return}const f=fa(l,t);if(f){c.globalAlpha=l.op*KFOP;if(ed)held(l,()=>body(c,l,f,ed));else body(c,l,f,ed);c.globalAlpha=1}}
/* while a brush or eraser stroke is drawn only the active layer changes, and only under the pen: the layers below (with the active layer's onion skin) and above are painted once, then each frame repaints just the area of the new dabs (S.fast.r). The full paint comes back when the pen lifts */
const SKU=document.createElement('canvas'),SKO=document.createElement('canvas');
function fastPaint(){const F=S.fast;if(!F||!S.drawing||S.shp||S.play||S.xf||S.fl)return false;const l=L();if(l.type!='raster'&&S.tool!='brush')return false;
const W=CW(),H=CH(),key=[l.id,S.cur,W,H].join(),frame=()=>{cx.clearRect(0,0,W,H);cx.drawImage(SKU,0,0);if(l.vis)layerOf(cx,l,S.cur,true);cx.drawImage(SKO,0,0)};
if(F.key!=key){F.key=key;for(const k of[SKU,SKO]){k.width=W;k.height=H}let c=SKU.getContext('2d');for(const m of S.doc.layers){if(m===l){if(m.vis)onionOf(c,m,S.cur,true);c=SKO.getContext('2d');continue}if(m.vis){onionOf(c,m,S.cur,true);layerOf(c,m,S.cur,true)}}frame()}
else if(F.r){cx.save();clipTo(cx,F.r);frame();cx.restore()}
F.r=null;return true}
function clipTo(c,r){const x=Math.floor(r[0]),y=Math.floor(r[1]);c.beginPath();c.rect(x,y,Math.ceil(r[2])-x,Math.ceil(r[3])-y);c.clip()}
function paint(c,t,ed,m,rg){const at=BOILAT;if(!ed)BOILAT=t/(S.doc.fps||12);try{paintAll(c,t,ed,m,rg)}finally{BOILAT=at}}
/* the scale a picture is painted at: RS on the canvas shown and on the buffering canvas while playing, else 1 */
const rsOf=c=>RS<1&&(c.canvas===cv||c.canvas===WS)?c.canvas.width/CW():1;
function paintAll(c,t,ed,m,rg){const d=S.doc,b=BL(),rk=rsOf(c);CAMZ=1;c.save();c.setTransform(rk,0,0,rk,0,0);if(m=='c'){c.clearRect(0,0,d.w,d.h);c.translate(-b,-b)}else if(!rg||!rg[0])c.clearRect(0,0,CW(),CH());
/* playback shows the frame only; skipping the overscan is about half the pixels at the default width */if(PV()&&S.cv!=2&&c===cx&&b){c.beginPath();c.rect(b,b,d.w,d.h);c.clip()}
if(d.bg&&m){c.fillStyle=d.bg;c.fillRect(b,b,d.w,d.h)}
/* the camera: the picture is moved the opposite way, around the centre of the frame. Layers inside the camera layer get it at their own depth (camDepth); the others take it whole */let CK=null,CKM=false;{const k=(S.play||S.cv||(m=='c'&&XCAM))&&camOf(d,S.play&&m!='c'&&CAMT!=null?CAMT:S.cv&&m!='c'?camNow():t);if(k){const X=b+d.w/2,Y=b+d.h/2,f=Math.min(d.w/k.cw,d.h/k.ch);const dir=S.cv==2&&!S.play&&m!='c';/* Stage view: no clip, the camera frame is only drawn (overlay) */if(!dir){c.beginPath();c.rect(X-k.cw*f/2,Y-k.ch*f/2,k.cw*f,k.ch*f);c.clip()}CK={k,X,Y,f,dir};const cl=camLayer(d);CKM=!!cl&&d.layers.some(x=>x.p==cl.id);if(!CKM&&!dir)camApply(c,CK,null)}}
const KT=S.play&&m!='c'&&CAMT!=null?CAMT:m!='c'&&(S.cv||isKL(L()))?camNow():t,one=l=>{onionOf(c,l,t,ed);layerOf(c,l,t,ed)};
d.layers.forEach((l,i)=>{if(!l.vis||rg&&(i<rg[0]||i>=rg[1]))return;const go=()=>{if(l.p)kfWith(c,d,l,b,m,KT,()=>one(l));else one(l)};if(CKM){c.save();try{camApply(c,CK,camDepth(d,l));go()}finally{c.restore()}}else go()});CAMZ=1;c.restore()}
/* put the camera on the canvas for a layer at depth dp ({k,keep}, or null for the focal plane) */
function camApply(c,q,dp){const k=q.k,kk=dp?dp.k:1,z=q.f*(dp&&dp.keep?1:Math.pow(1/k.sc,kk));/* Stage view: the layer is drawn where the camera sees it relative to the focal plane (depth 0 stays as it is): the camera at depth 0 undone, the camera at the layer's depth applied */if(q.dir){const M=(a,zz)=>new DOMMatrix().translate(q.X,q.Y).rotate(-k.rot).scale(zz).translate(-q.X-k.px*a,-q.Y-k.py*a),z0=q.f/k.sc,m=M(1,z0).inverse().multiply(M(kk,z));c.transform(m.a,m.b,m.c,m.d,m.e,m.f);CAMZ=z/z0;return}CAMZ=z;c.translate(q.X,q.Y);c.rotate(-k.rot*Math.PI/180);c.scale(z,z);c.translate(-q.X-k.px*kk,-q.Y-k.py*kk)}
/* raster content being moved or transformed is not on its layer yet. It is painted at the layer's place in the stack and with the layer's opacity: layers up to the active one, the content, then the layers above it. Returns how to paint the content, or null */
function liveDraw(fast){if(S.xf&&!S.xf.on)return S.xf.vec?null:c=>warp(c,S.xf.c,S.xf.q,fast);if(S.fl)return c=>c.drawImage(S.fl.c,S.fl.x,S.fl.y);return null}
/* render() asks for a repaint, at most one per animation frame (a pen sends many events per frame); render.now() paints at once. While playing, the loop already runs once per frame */
let RQ=0;function render(){if(S.play)return renderNow();RQ||(RQ=requestAnimationFrame(()=>{RQ=0;renderNow()}))}render.now=()=>{cancelAnimationFrame(RQ);RQ=0;renderNow()};
function renderNow(){if(!S.doc)return;if(window.rpNav)rpNav();if(window.layerSwitch)layerSwitch();if(S.cmp){S.cmp=0;comp(S.drawing&&S.fast?S.fast.r:null)}vxUpd();opDots();if(S.xf&&S.xf.vec)vxfApply();if(fastPaint()||vdPaint()||rdPaint()){overlay();return}const lv=S.play?null:liveDraw(),l=lv&&L();if(l){const i=S.doc.layers.indexOf(l);paint(cx,S.cur,1,0,[0,i+1]);cx.globalAlpha=l.op;lv(cx);cx.globalAlpha=1;paint(cx,S.cur,1,0,[i+1,1e9])}else paint(cx,S.cur,!PV());overlay()}
/* editor only, while not playing (drawing and dragging included): repaint when a boiling stroke in view moves on to its next phase */
let BOILSEEN='';
setInterval(()=>{if(APP!='scene'||!S.doc||S.play||X.busy||document.hidden||$('#ws').hidden)return;const at=BOILAT,now=performance.now()/1000;BOILAT=now;let k='';for(const l of S.doc.layers){if(!l.vis||l.type!='vector'||l.boilStop)continue;const f=fa(l,S.cur);if(f&&f.strokes)k+=boilSig(S.drawing&&S.st?f.strokes.filter(s=>s!==S.st):f.strokes)}BOILAT=at;if(k===BOILSEEN)return;BOILSEEN=k;
/* while drawing or dragging, pictures painted once are kept: move the clock on and have them painted again */
if(S.drawing){BOILHOLD=now;if(S.fast){S.fast.key='';S.fast.r=null}}if(S.vd){S.vd.built=0;delete S.vd.bm}S.rd=null;render()},30);
/* idle pre-render: while nothing is going on, the frames of the loop are painted once into the render cache (the same work playback buffering does), one drawing at a time, so Play starts at once. It starts when the pointer and keys have been still for a moment, restarts when the scene changes, and stops when the cache is full. Not with a camera (it paints zoomed caches) or video */
const IW={last:0,sig:'',n:0,done:1};for(const e of['pointerdown','pointerup','keydown','wheel','touchstart'])document.addEventListener(e,()=>{IW.last=performance.now()},true);
const iwSig=()=>{const d=S.doc;return d.id+'|'+(d.mod||0)+'|'+S.hist.length+'|'+S.redo.length+'|'+d.start+'|'+d.end+'|'+d.fps+'|'+CW()+'x'+CH()+'|'+d.layers.map(l=>l.id+(l.vis?'v':'h')+l.op+(l.clips?l.clips.length:'')).join()};
const vfcPx=()=>{let n=0;for(const v of VFC.values())n+=v.c?v.c.width*v.c.height:0;return n};
setInterval(()=>{if(APP!='scene'||!S.doc||S.play||X.busy||document.hidden||$('#ws').hidden||S.drawing||S.xf||S.fl||S.cv||performance.now()-IW.last<900)return;
if(camLayer(S.doc)||S.doc.layers.some(l=>l.vis&&l.type=='video')||!S.doc.layers.some(l=>l.vis&&l.type=='vector'))return;
const sg=iwSig();if(sg!==IW.sig){IW.sig=sg;IW.n=S.doc.start;IW.done=0}if(IW.done)return;
const[a,b]=playRange(),t0=performance.now(),at=CAMT,rs0=RS,q=APP=='scene'&&PQ<1?PQ:1,iw=Math.round(CW()*q),ih=Math.round(CH()*q);WS=WS||document.createElement('canvas');if(WS.width!=iw||WS.height!=ih){WS.width=iw;WS.height=ih}RS=q;/* the caches are made at the scale playback will use */
try{while(IW.n<=b){if(vfcPx()>VFMAX*.7||VFULL){IW.done=1;break}if(IW.n<a)IW.n=a;CAMT=IW.n;paint(WS.getContext('2d'),IW.n,0);IW.n++;if(performance.now()-t0>25)break}}finally{CAMT=at;RS=rs0}
if(IW.n>b)IW.done=1},300);
/* idle pre-render of the boil phases (layers whose boiling is playing while the animation is not): the boil clock steps through n phases (boilPhase) and each phase of a drawing is painted the first time it shows, a stutter of 100+ ms for a heavy drawing on every new frame. Once the pointer and keys have been still for a moment, every phase of the current frame and then of the frames next to it are painted into the render cache (only the cache is filled, nothing is drawn), a few ms at a time, so the boil keeps playing smoothly. Works with a camera layer too, the editor view has no camera */
const BW={sig:'',tasks:[],i:0,o:0,order:[],cv:null};
const bwPhases=f=>{/* the clock values that show each phase combination of the boiling strokes of a drawing: one cycle of the slowest config, sampled at the fastest rate */let rm=0,per=0;for(const st of f.strokes){const b=boilOf(st);if(b){rm=Math.max(rm,b.r);per=Math.max(per,b.n/b.r)}}if(!rm)return[];const n=Math.min(24,Math.max(1,Math.ceil(per*rm-1e-6)));return Array.from({length:n},(_,i)=>(i+.5)/rm)};
setInterval(()=>{if(APP!='scene'||!S.doc||S.play||X.busy||document.hidden||$('#ws').hidden||S.drawing||S.xf||S.fl||S.cv||performance.now()-IW.last<500)return;
const d=S.doc,vl=d.layers.filter(l=>l.vis&&l.type=='vector'&&!l.boilStop);if(!vl.length)return;
const sg=iwSig()+'|'+S.cur+'|'+vl.map(l=>l.id+':'+l.boilStop).join();if(sg!==BW.sig){BW.sig=sg;BW.i=0;BW.o=0;BW.tasks=[];BW.order=[0];for(let k=1;k<=d.end-d.start;k++)BW.order.push(k,-k)}
if(vfcPx()>VFMAX*.7||VFULL)return;
const t0=performance.now(),at=BOILAT;BW.cv=BW.cv||document.createElement('canvas');BW.cv.width=BW.cv.height=1;const c=BW.cv.getContext('2d');
try{while(performance.now()-t0<25){if(BW.i>=BW.tasks.length){/* the next frame out from the current one, its phases worked out only now so a long animation costs nothing up front */if(BW.o>=BW.order.length)break;const t=S.cur+BW.order[BW.o++];if(t<d.start||t>d.end)continue;BW.tasks=[];BW.i=0;for(const l of vl){const f=fa(l,t);if(f&&f.strokes&&f.strokes.length)for(const tau of bwPhases(f))BW.tasks.push([f,tau])}continue}
const[f,tau]=BW.tasks[BW.i++];BOILAT=tau;vecFrame(c,f)}}finally{BOILAT=at}},200);
/* selection + transform handles are drawn at screen resolution on their own canvas so they stay crisp at any zoom */
function overlay(){const c=$('#ovc');if(!c||!S.doc)return;const dpr=devicePixelRatio||1,w=stage.clientWidth,h=stage.clientHeight;if(c.width!=Math.round(w*dpr)||c.height!=Math.round(h*dpr)){c.width=Math.round(w*dpr);c.height=Math.round(h*dpr);c.style.width=w+'px';c.style.height=h+'px'}
const o=c.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,c.width,c.height);o.setLineDash([]);
if(S.cv==2&&!S.play&&!(isKL(L())&&camItem()))camBox(o,dpr,w,h);if(S.cv==1||S.cv==2&&!isKL(L()))return;camOv(o,dpr,w,h);
/* canvas center mark: a small crosshair, dark halo under a white line so it shows on any color */if(CEN){o.save();o.setTransform(dpr,0,0,dpr,0,0);o.translate(w/2+S.px,h/2+S.py);o.rotate((S.rot||0)*Math.PI/180);o.beginPath();o.moveTo(-14,0);o.lineTo(14,0);o.moveTo(0,-14);o.lineTo(0,14);o.lineWidth=3;o.strokeStyle='rgba(0,0,0,.55)';o.stroke();o.lineWidth=1;o.strokeStyle='rgba(255,255,255,.95)';o.stroke();o.restore()}
{const q=!S.play&&!S.xf&&!S.sel?vxQS():null;if(q){o.setTransform(dpr,0,0,dpr,0,0);o.translate(w/2+S.px,h/2+S.py);o.rotate((S.rot||0)*Math.PI/180);o.scale(S.flip?-S.z:S.z,S.z);o.translate(-CW()/2,-CH()/2);drawXf(o,q,S.z);return}}
if(window.vecOv&&vecOv(o,dpr,w,h))return;
if(S.shp&&S.shp.pv&&S.shp.pv.length&&!S.play){o.setTransform(dpr,0,0,dpr,0,0);o.translate(w/2+S.px,h/2+S.py);o.rotate((S.rot||0)*Math.PI/180);o.scale(S.flip?-S.z:S.z,S.z);o.translate(-CW()/2,-CH()/2);o.lineJoin=o.lineCap='round';o.beginPath();S.shp.pv.forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.strokeStyle='rgba(255,70,70,.35)';o.lineWidth=Math.max(1,S.size);o.stroke();o.strokeStyle='rgba(255,255,255,.9)';o.lineWidth=1/S.z;o.stroke();return}
const s=S.sel;if(S.play||(!S.xf&&!s))return;
o.setTransform(dpr,0,0,dpr,0,0);o.translate(w/2+S.px,h/2+S.py);o.rotate((S.rot||0)*Math.PI/180);o.scale(S.flip?-S.z:S.z,S.z);o.translate(-CW()/2,-CH()/2);
if(S.xf){if(S.vhide&&S.xf.vec)return;const m=xfOut();if(m){o.lineWidth=1/S.z;for(const[col,dash]of[['#fff',[]],['#000',[4/S.z,4/S.z]]]){o.strokeStyle=col;o.setLineDash(dash);o.lineDashOffset=-(S.ao||0)/S.z;selStroke(o,m)}}drawXf(o);return}
const dm=S.mk?S.selBase:s;if(dm){o.save();o.fillStyle='rgba(0,0,0,.4)';o.fillRect(0,0,CW(),CH());o.globalCompositeOperation='destination-out';selFill(o,dm);o.restore()}
o.lineWidth=1/S.z;for(const[col,dash]of[['#fff',[]],['#000',[4/S.z,4/S.z]]]){o.strokeStyle=col;o.setLineDash(dash);o.lineDashOffset=-(S.ao||0)/S.z;if(S.mk&&S.selBase)selStroke(o,S.selBase);selStroke(o,s)}}
addEventListener('resize',()=>overlay());
function syncWork(){if(S.drawing||S.fl||S.xf||!S.doc)return;const l=L(),f=l&&fa(l,S.cur);sizeCv();/* the saved picture of the frame being drawn on may still be loading (it was just made from the work canvas, and on an iPad it can take a while): keep what is drawn until it is there, so a stroke does not vanish when the pen lifts. Its own load calls this again */if(f&&l.type=='raster'&&f.img&&f.id==S.wf&&!img(f.img)&&work.width==CW()&&work.height==CH())return;work.width=CW();work.height=CH();S.wf=f?f.id:null;if(f&&l.type=='raster'&&f.img){const i=img(f.img);i&&dr(work.getContext('2d'),i)}}
function ovl(){if(!S.doc)return;const o=$('#ovl'),w=CW()*S.z,h=CH()*S.z;o.style.width=w+'px';o.style.height=h+'px';o.style.margin=`${-h/2}px 0 0 ${-w/2}px`;o.style.boxShadow=BL()?`inset 0 0 0 ${BL()*S.z}px color-mix(in srgb,var(--out) 45%,transparent)`:'';o.style.transform=`translate(${S.px}px,${S.py}px) rotate(${S.rot||0}deg)`}
const view=()=>{cv.classList.toggle('px',PXA&&S.z>1);ovl();overlay();bgb.style.setProperty('--cs',(16/S.z)+'px');cv.style.transform=bgb.style.transform=`translate(${S.px}px,${S.py}px) rotate(${S.rot||0}deg) scale(${S.flip?-S.z:S.z},${S.z})`;proUpd();curUpd();window.zUI&&zUI()};
function proUpd(){const n=document.getElementById('pn');if(!n)return;const a=S.rot||0;n.setAttribute('transform',`rotate(${a})`);let d=((a%360)+540)%360-180;document.getElementById('pt').textContent=Math.round(d)+'°'}
/* zoom slider: 10% .. 1600%, with 100% in the middle */
const zmPos=z=>z<=1?50+50*Math.log10(Math.max(z,.1)):50+50*Math.log(Math.min(z,16))/Math.log(16),zmOf=v=>v<=50?Math.pow(10,(v-50)/50):Math.pow(16,(v-50)/50);
function zUI(force){const s=$('#zms'),n=$('#zmn');if(!s||!n)return;s.value=zmPos(S.z);s.style.setProperty('--v',s.value/100);if(force||document.activeElement!==n)n.value=Math.round(S.z*100)}
function resetRot(){const a=-(S.rot||0)*Math.PI/180,x=S.px,y=S.py;S.px=x*Math.cos(a)-y*Math.sin(a);S.py=x*Math.sin(a)+y*Math.cos(a);S.rot=0;view()}
function fit(){const r=stage.getBoundingClientRect();S.z=Math.min((r.width-40)/S.doc.w,(r.height-40)/S.doc.h);S.px=S.py=0;view()}
/* ---------- History (snapshot) + autosave ---------- */
/* history keeps a structural copy of the scene: arrays / objects are copied, strings (the frame images) are shared by reference, so a snapshot costs the size of the structure, not of the pixels */
const cl=v=>{if(v===null||typeof v!='object')return v;if(Array.isArray(v)){const n=new Array(v.length);for(let i=0;i<v.length;i++)n[i]=cl(v[i]);return n}const n={};for(const k in v)if(v[k]!==undefined)n[k]=k=='k'&&Array.isArray(v[k])?v[k]:cl(v[k]);return n};
/* a stroke's node list (k) is shared between history entries: never change a node or a finished list in place, assign a new list */
const sj=()=>{const d=S.doc,n={};for(const k in d)if(k!='aud'&&k!='pf'&&k!='rp')n[k]=cl(d[k]);return n};
const selCopy=s=>{if(!s)return null;const n={...s};if(s.pts)n.pts=s.pts.map(q=>[...q]);return n},hent=()=>({j:sj(),sel:selCopy(S.sel)});
function snap(){S.hist.push(hent());if(S.hist.length>40)S.hist.shift();S.redo=[];ui()}
function restore(s){commitFloat();S.vs=S.vn=null;{const au=S.doc.aud,pf=S.doc.pf,rp=S.doc.rp;S.doc=cl(s.j);S.doc.aud=au;if(pf)S.doc.pf=pf;if(rp)S.doc.rp=rp}{const q=$('#pp');if(q)q.hidden=true}renderPal();{const ids=new Set(S.doc.layers.flatMap(l=>l.clips.map(c=>c.id)));S.csel=new Set([...S.csel].filter(x=>ids.has(x)))}S.asel=new Set([...S.asel].filter(x=>S.doc.layers.some(l=>(l.aclips||[]).some(c=>c.id==x))));if(!L())S.lid=S.doc.layers[0].id;S.sel=selCopy(s.sel);S.selBase=null;syncWork();render();tl();save();ui()}
const undo=()=>{if(S.hist.length){S.redo.push(hent());restore(S.hist.pop())}},redo=()=>{if(S.redo.length){S.hist.push(hent());restore(S.redo.pop())}};
let st;function change(){fixN();S.doc.mod=Date.now();render();tl();ui();save()}
function thumbURL(fmt){const d=S.doc,k=document.createElement('canvas');k.width=d.w;k.height=d.h;paint(k.getContext('2d'),S.cur,0,'c');const t=document.createElement('canvas');t.width=160;t.height=Math.round(160*d.h/d.w);const tx=t.getContext('2d');if(!d.bg){const n=8;for(let y=0;y*n<t.height;y++)for(let x=0;x*n<t.width;x++){tx.fillStyle=(x+y)%2?'#ccc':'#fff';tx.fillRect(x*n,y*n,n,n)}}tx.drawImage(k,0,0,t.width,t.height);return t.toDataURL(fmt)}
let svMs=0;/* autosave waits at least 3x as long as the last save took, so a heavy scene is not re-serialized while the user is still drawing */
async function saveDoc(){clearTimeout(st);const d=S.doc;if(!d)return;const t0=performance.now();d.lid=S.lid;d.cur=S.cur;d.thumb=thumbURL('image/png');await Store.put(d);svMs=performance.now()-t0}
function save(){if(window.rpSave)rpSave();if(!Store.fs){S.dirty=1;Store.n++}clearTimeout(st);st=setTimeout(saveDoc,Math.max(600,Math.min(8000,svMs*3)))}
/* phones and tablets can close a hidden app without warning: write what is still waiting */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!='hidden')return;if(MV.on&&MV.d&&window.mvSave)mvSave();else if(S.doc&&S.dirty&&!S.drawing)saveDoc()});
/* ---------- Frame / layer managers ---------- */
function commitFloat(){if(S.xf&&S.xf.on){oeCommit();return}if(S.xf&&S.xf.vec){vxfEnd();return}if(!S.fl&&!S.xf)return;const w=work.getContext('2d');if(S.fl){w.drawImage(S.fl.c,S.fl.x,S.fl.y);for(const m of S.fl.multi||[]){const f=S.doc.layers.flatMap(l=>l.clips).map(c=>c.f).find(f=>f&&f.id==m.id);if(!f)continue;m.rest.getContext('2d').drawImage(m.c,S.fl.x,S.fl.y);f.img=m.rest.toDataURL();img(f.img)}S.fl=null}if(S.xf){warp(w,S.xf.c,S.xf.q);for(const m of S.xf.multi||[]){const f=S.doc.layers.flatMap(l=>l.clips).map(c=>c.f).find(f=>f&&f.id==m.id);if(!f)continue;warp(m.rest.getContext('2d'),m.c,S.xf.q);f.img=m.rest.toDataURL();img(f.img)}S.selKeep=xfSel(S.xf);S.xf=null;S.sel=null}const l=S.doc.layers.find(l=>l.id==S.at.lid),f=l&&fa(l,S.at.cur);if(!f)return;f.img=work.toDataURL();img(f.img);change()}
/* commit a float / transform but keep the selection (switching layers or staying on the same frame must not deselect) */
function cfKeep(){S.selKeep=null;commitFloat();if(!S.sel&&S.selKeep)S.sel=S.selKeep;S.selKeep=null}
function go(i){i=Math.max(0,i);cfKeep();S.cf=null;S.cur=i;syncWork();render();paintTL(1)}
function ensure(){const l=L(),g=fa(l,S.cur);if(g)return g;const f={id:uid(),img:null,strokes:[]};makeAt(l,S.cur,f);norm(l);syncWork();return f}
function targets(){const have=new Set(S.doc.layers.filter(l=>!l.locked).flatMap(l=>l.clips.filter(c=>c.f).map(c=>c.id))),ids=new Set([...S.csel].filter(x=>have.has(x)));if(!ids.size&&!L().locked){const c=clipAt(L(),S.cur);if(c&&c.f)ids.add(c.id)}return ids}
/* new blank drawing right after the current one on the active layer; later clips are pushed */
function newFrame(){if(S.ce)return cyNew();if(isKL(L()))return camAdd(camNow());if(isAL(L()))return note('Pick a raster or vector layer for frames');if(L().locked)return note('Layer is locked');commitFloat();snap();const l=L(),q=find(l,S.cur),c=l.clips[q.i],T=c&&c.f?q.s+c.d:S.cur,nc=mkClip({id:uid(),img:null,strokes:[],...(l.type=='camera'?{cam:(({px,py,sc,rot})=>({px,py,sc,rot}))(camOf(S.doc,T)||CAM0)}:{})});insertAt(l,T,nc);norm(l);S.csel=new Set([nc.id]);S.cur=T;fixN();syncWork();change()}
/* duplicate the selected clips (or the current one) right after themselves, pushing later clips */
function dupSel(){if(S.ce)return cyDup();commitFloat();const ids=targets();if(!ids.size)return;snap();const nw=new Set();
for(const l of S.doc.layers)for(let i=l.clips.length-1;i>=0;i--){const c=l.clips[i];if(c.f&&ids.has(c.id)){const f=JSON.parse(JSON.stringify(c.f));f.id=uid();const nc=mkClip(f,c.d);if(c.cy)nc.cy=cyCopy(c.cy);l.clips.splice(i+1,0,nc);absorb(l,i+2,c.d);nw.add(nc.id)}}
S.doc.layers.forEach(norm);S.csel=nw;const l=L();let s=0;for(const c of l.clips){if(nw.has(c.id)){S.cur=s;break}s+=c.d}fixN();syncWork();change()}
/* delete the selected clips and leave a gap; on an empty gap it closes the gap instead */
function delSel(){window.vhideOff&&vhideOff();if(S.ce)return cyDel();if(isKL(L()))return camDel();commitFloat();const l=L(),cc=clipAt(l,S.cur),ids=targets();if(l.locked&&!ids.size)return note('Layer is locked');
if(!ids.size){if(cc&&!cc.f){snap();l.clips.splice(l.clips.indexOf(cc),1);norm(l);syncWork();change()}return}
snap();for(const x of S.doc.layers)x.clips=x.clips.map(c=>ids.has(c.id)?mkClip(null,c.d):c);S.doc.layers.forEach(norm);S.csel.clear();syncWork();change()}
function holdSel(dd){if(S.ce)return cyHold(dd);const ids=targets(),L2=[];for(const l of S.doc.layers)for(const c of l.clips)if(ids.has(c.id)&&c.d+dd>=1)L2.push([l,c]);if(!L2.length)return;commitFloat();snap();for(const[l,c]of L2)setDur(l,c,c.d+dd);fixN();change()}
/* ripple on every layer: add or remove one frame of time at the playhead */
function timeAdd(){cyDone();commitFloat();snap();const T=S.cur+1;for(const l of S.doc.layers){const i=splitAt(l,T);if(i<l.clips.length)l.clips.splice(i,0,mkClip(null,1));for(const k of l.keys||[])if(k.f>T-1e-3)k.f++}S.doc.layers.forEach(norm);S.doc.n++;if(S.doc.start>=T)S.doc.start++;if(S.doc.end>=S.cur)S.doc.end++;S.cur=T;syncWork();change()}
function timeDel(){cyDone();commitFloat();const d=S.doc;let T=S.cur;
/* index of the last gap that starts at or before T, or -1 */
const gapAt=(l,T)=>{let s=0,g=-1;for(let i=0;i<l.clips.length;i++){if(s>T)break;if(!l.clips[i].f)g=i;s+=l.clips[i].d}return g};
const need=d.layers.some(l=>T<lt(l)&&gapAt(l,T)<0),did=need||d.layers.some(l=>T<lt(l)&&gapAt(l,T)>=0);if(!did)return;snap();
/* a layer with no gap to close is pushed into negative time: every layer gets a gap in front and time zero moves right */
if(need){for(const l of d.layers){l.clips.unshift(mkClip(null,1));for(const k of l.keys||[])k.f++}d.z=(d.z||0)+1;S.cur++;d.start++;d.end++;T++}
for(const l of d.layers){if(l.keys){if(l.keys.some(k=>Math.abs(k.f-T-1)<.02))l.keys=l.keys.filter(k=>Math.abs(k.f-T)>=.02);for(const k of l.keys)if(k.f>T+.02)k.f=Math.max(0,k.f-1);continue}if(T>=lt(l))continue;const g=gapAt(l,T);if(g<0)continue;if(--l.clips[g].d<=0)l.clips.splice(g,1)}
d.layers.forEach(norm);
/* give back negative time that no layer uses any more */
const lead=l=>l.keys&&l.keys.length?Math.min(...l.keys.map(x=>x.f)):l.clips.length?(l.clips[0].f?0:l.clips[0].d):Infinity,k=Math.min(d.z||0,S.cur,d.start,d.end,...d.layers.map(lead));
if(k>0){for(const l of d.layers){for(const x of l.keys||[])x.f-=k}for(const l of d.layers)if(l.clips.length&&!l.clips[0].f){if((l.clips[0].d-=k)<=0)l.clips.shift()}d.z-=k;S.cur-=k;d.start-=k;d.end-=k}
if(d.start>S.cur&&!need)d.start--;if(d.end>=S.cur&&d.end>d.start&&!need)d.end--;
d.n=Math.max(1,d.n-(need?0:1));fixN();syncWork();change()}
/* lay items [{c,off}] down as one block at time "at": later clips are pushed, later gaps give the time back */
function placeBlock(l,at,items){const block=[];let t=0;for(const x of [...items].sort((p,q)=>p.off-q.off)){if(x.off>t)block.push(mkClip(null,x.off-t));block.push(x.c);t=x.off+x.c.d}
const i=splitAt(l,at);l.clips.splice(i,0,...block);absorb(l,i+block.length,t);norm(l)}
/* where the selected clips would land: grabbed clip on layer k at time T, the rest keep their offsets. Works on copies, so the ghost and the real move always agree */
function plan(grab,k,T,dup){const d=S.doc,ids=S.csel,g=[];d.layers.forEach((l,a)=>{let s=0;for(const c of l.clips){if(c.f&&ids.has(c.id))g.push({c,s,a});s+=c.d}});
const gr=g.find(x=>x.c.id==grab);if(!gr)return null;const t0=Math.min(...g.map(x=>x.s));
let dk=clamp(k-gr.a,-Math.min(...g.map(x=>x.a)),d.layers.length-1-Math.max(...g.map(x=>x.a)));if(g.some(x=>isAL(d.layers[x.a+dk])||isKL(d.layers[x.a+dk])))dk=0;
let B=Math.max(0,T-(gr.s-t0));{const off=Math.min(...g.filter(x=>x.a==gr.a).map(x=>x.s))-t0;B=Math.max(0,snapT(d.layers[gr.a+dk],B+off,dup?new Set():ids)-off)}
/* Alt-drag places copies and leaves the originals */
const put=new Set(),copy=x=>{const n=dup?{...x.c,id:uid()}:x.c;put.add(n.id);if(x===gr)grab=n.id;return n};
const res=new Map(),work_=a=>{if(!res.has(a))res.set(a,{clips:d.layers[a].clips.map(c=>!dup&&c.f&&ids.has(c.id)?mkClip(null,c.d):{...c})});return res.get(a)};
if(B!=t0||dk){if(!dup)for(const x of g)work_(x.a);for(const a of new Set(g.map(x=>x.a))){const it=g.filter(x=>x.a==a),first=Math.min(...it.map(x=>x.s));placeBlock(work_(a+dk),B+first-t0,it.map(x=>({c:copy(x),off:x.s-first})))}}
return{g,gr,dk,res,put,grab}}
/* move the selected clips. They are inserted (pushing later ones), never overwritten */
function moveClips(grab,k,T,dup){commitFloat();const p=plan(grab,k,T,dup);if(!p||!p.res.size)return;const d=S.doc,{gr,dk,res}=p;
for(const[a,v]of res){d.layers[a].clips=v.clips;norm(d.layers[a])}
if(dup){/* the copies get drawings of their own */
for(const a of res.keys())for(const c of d.layers[a].clips)if(p.put.has(c.id)){c.f={...JSON.parse(JSON.stringify(c.f)),id:uid()};if(c.f.img)img(c.f.img);if(c.cy){c.cy=cyCopy(c.cy);c.cy.forEach(y=>y.f.img&&img(y.f.img))}}S.csel=new Set(p.put)}
const to=d.layers[gr.a+dk];S.lid=to.id;let s=0;for(const c of to.clips){if(c.id==p.grab)break;s+=c.d}S.cur=s;fixN();syncWork();change()}
/* new layers go just above the selected one, unless a position is given */
function addLayer(type,at,sz){if(type=='camera'){const o=camLayer(S.doc);if(o){S.lid=o.id;tl();return note('There is already a camera layer')}if(!sz)return camAsk()}cyDone();cfKeep();snap();const l=mkLayer(type=='raster'?'Raster':type=='audio'?'Audio':type=='video'?'Video':type=='camera'?'Camera':type=='kf'?'Keyframes':'Vector',type);/* a new raster / vector / video layer is made in the group (camera / keyframe layer) of the layer being worked on, above the topmost selected layer of that group */let grp=null;if(at==null&&(type=='raster'||type=='vector'||type=='video')){const o=L();if(o&&o.p){const A=S.doc.layers,sel=layerGroup(S.lsel,S.lid,A,o).filter(x=>x.p==o.p),top=sel.reduce((a,x)=>A.indexOf(x)>A.indexOf(a)?x:a,o);at=A.indexOf(top)+1;grp=o.p}}let wrap=null,inside=false;if(grp)l.p=grp;if(type=='kf')l.keys=[{id:uid(),f:0,cam:{...CAM0,op:1,...CAMNEW}}];if(type=='kf'||type=='camera'){const o=L(),sel=o?layerGroup(S.lsel,S.lid,S.doc.layers,o).filter(canKF):[];/* the camera layer sits at the top level, so it only takes layers that are there too */if(type=='camera'&&sel.some(x=>x.p))sel.length=0;if(sel.length>1)wrap=sel;else if(sel.length&&canKF(o)){if(type=='kf')l.p=o.p;o.p=l.id;inside=true}}/* the selected layers (or the current one) go inside the new one */if(type=='camera'){l.keys=[{id:uid(),f:0,cam:{...CAM0,...CAMNEW}}];l.cw=sz[0];l.ch=sz[1];if(!wrap&&!inside)at=S.doc.layers.length}if(wrap){/* several selected layers: they (with what is inside them) move together, in the same order, to just under the new layer, which sits where the topmost of them was */const A=S.doc.layers,ids=new Set(wrap.map(x=>x.id)),roots=wrap.filter(x=>!ids.has(x.p)),blk=A.filter(x=>roots.some(r=>kfDesc(S.doc,r).includes(x))),top=roots[roots.length-1],pos=A.slice(0,A.indexOf(top)).filter(x=>!blk.includes(x)).length;if(top.p&&type=='kf')l.p=top.p;for(const r of roots)r.p=l.id;const rest=A.filter(x=>!blk.includes(x));rest.splice(pos,0,...blk,l);S.doc.layers=rest}else S.doc.layers.splice(at??S.doc.layers.indexOf(L())+1,0,l);S.lid=l.id;syncWork();change();const n=$(`#tl .ctl[data-l="${l.id}"] .nm`);n&&startRename(n)}
function dupLayer(content){if(L().type=='camera')return note('A scene has one camera layer');cyDone();commitFloat();snap();const top=L(),mp=new Map(),cp=kfDesc(S.doc,top).map(o=>{const n=JSON.parse(JSON.stringify(o));n.id=uid();mp.set(o.id,n.id);n.name+=' copy';if(n.aclips)n.aclips=content?n.aclips.map(c=>({...c,id:uid()})):[];n.clips=content?n.clips.map(c=>({...c,id:uid(),f:c.f&&{...c.f,id:uid()},...(c.cy?{cy:cyCopy(c.cy)}:{})})):[];return n});/* a keyframe layer is copied with everything in it */for(const n of cp)if(n.p&&mp.has(n.p))n.p=mp.get(n.p);S.doc.layers.splice(S.doc.layers.indexOf(top)+1,0,...cp);S.lid=cp[cp.length-1].id;syncWork();change()}
/* layers that hold frames ask first; empty ones go straight away */
/* layer multi-select (Ctrl/Cmd + click toggles, Shift + click takes the range). set = picked ids, ids = every layer in order, cur = the active layer; returns the new active layer */
function layerClick(set,ids,cur,id,e){if(!set.has(cur))set.clear();if(e.ctrlKey||e.metaKey){if(!set.size)set.add(cur);if(set.has(id)&&set.size>1){set.delete(id);return cur==id?[...set][0]:cur}set.add(id);return id}
if(e.shiftKey){const a=ids.indexOf(cur),b=ids.indexOf(id);set.clear();for(let i=Math.min(a,b);i<=Math.max(a,b);i++)set.add(ids[i]);return cur}set.clear();set.add(id);return id}
/* the layers an edit on l applies to: every picked one when l is among them, else just l */
const layerGroup=(set,cur,all,l)=>set.size>1&&set.has(cur)&&set.has(l.id)?all.filter(x=>set.has(x.id)):[l];
function delLayer(id){cyDone();commitFloat();const l=S.doc.layers.find(l=>l.id==id);if(!l||S.doc.layers.length<2)return;const g=lyGroup(l);if(!g.some(x=>isAL(x)?x.aclips.length:x.clips.some(c=>c.f)))return removeLayer(id);if(S.play)play();const d=$('#dl');S.dlid=id;const kfs=layerGroup(S.lsel,S.lid,S.doc.layers,l).filter(isFold);S.dlkf=kfs.map(x=>x.id);$('#dl_kf').hidden=!kfs.length;$('#dl_ok').textContent=kfs.length?'Delete with content':'Remove';$('#dl_t').textContent=kfs.length?(kfs.length>1?`Delete ${kfs.length} keyframe / camera layers?`:`Delete ${kfs[0].type=='camera'?'camera':'keyframe'} layer "${kfs[0].name}"?`)+` "Delete layer only" keeps what is inside ${kfs.length>1?'them':'it'}, "Delete with content" removes ${g.length} layers.`:g.length>1?`Delete ${g.length} layers and everything on them?`:`Delete layer "${l.name}" and its ${l.type=='audio'?'audio clips':l.type=='video'?'video clips':'frames'}?`;d.returnValue='';d.showModal()}
$('#dl').addEventListener('close',()=>{const v=$('#dl').returnValue;if(v=='ok')removeLayer(S.dlid);else if(v=='kf')removeKfOnly(S.dlkf)})
/* delete keyframe layers but keep what is inside them: the members move up into the layer the keyframe layer was in */
function removeKfOnly(ids){snap();const d=S.doc,ks=d.layers.filter(x=>ids.includes(x.id)&&isFold(x));let keep=null;for(const k of ks)for(const m of d.layers)if(m.p==k.id){keep=keep||m;if(k.p)m.p=k.p;else delete m.p}d.layers=d.layers.filter(x=>!ks.includes(x));kfFix(d);if(!L())S.lid=(keep||d.layers[0]).id;syncWork();change()};
function removeLayer(id){snap();const l=S.doc.layers.find(l=>l.id==id),gone=new Set(lyGroup(l).filter(x=>x==l||!x.locked).map(x=>x.id));if(gone.size==S.doc.layers.length)gone.delete(S.doc.layers[0].id);S.doc.layers=S.doc.layers.filter(l=>!gone.has(l.id));kfFix(S.doc);if(!L())S.lid=S.doc.layers[0].id;syncWork();change()}

/* ---------- Audio layers: clips are in seconds (t = start on the timeline, o = offset into the source, d = length), so they are not tied to whole frames ---------- */
const AUDIO={ctx:null,buf:new Map(),pk:new Map(),src:[],gain:new Map(),xd:null,no:new Set()};S.asel=new Set();
const actx=()=>AUDIO.ctx||(AUDIO.ctx=new(window.AudioContext||window.webkitAudioContext)());
/* clip layers: audio layers and video layers both hold clips in seconds (layer.aclips = {id,src,t,o,d}). Video sources live in doc.aud beside the sounds, flagged v:1 ({url,dur,name,v:1,w,h,th}); their sound is decoded into AUDIO.buf like any other sound, the picture is read from a hidden <video> per layer + source */
const isAL=l=>!!l&&(l.type=='audio'||l.type=='video');
const vidFiles=dt=>[...(dt&&dt.files||[])].filter(f=>f.type.startsWith('video/')||/\.(mp4|m4v|mov|webm|mkv|ogv)$/i.test(f.name));
const VMAX=150*1048576,VID=new Map(),VBU=new Map();
function vidUrl(id,a,cb){const u=VBU.get(id);if(typeof u=='string')return cb(u);if(u){u.push(cb);return}const q=[cb];VBU.set(id,q);fetch(a.url).then(r=>r.blob()).then(b=>{const s=URL.createObjectURL(b);VBU.set(id,s);q.forEach(f=>f(s))}).catch(()=>VBU.delete(id))}
function vidEl(key,id,a){let e=VID.get(key);if(!e){const v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.onseeked=v.onloadeddata=vidRedraw;e={v};VID.set(key,e);vidUrl(id,a,s=>{v.src=s})}return e.v}
let vrq=0;function vidRedraw(){if(vrq)return;vrq=requestAnimationFrame(()=>{vrq=0;if(vplaying()||X.busy)return;if(MV.on&&MV.d)mvDraw();else if(S.doc&&!$('#ws').hidden)render()})}
const vplaying=()=>!!(S.play||(MV.on&&MV.play));
function vidPause(){for(const e of VID.values())if(!e.v.paused)e.v.pause()}
/* put the picture on source time u (seconds): while playing the element plays and is only corrected when it drifts, otherwise it is parked on the frame. False until a frame is ready */
function vidSync(v,u,playing,fps){if(v.readyState<1)return false;u=Math.min(Math.max(0,u),Math.max(0,(v.duration||u)-.001));if(playing){if(v.paused){v.currentTime=u;v.play().catch(()=>{})}else if(Math.abs(v.currentTime-u)>.3)v.currentTime=u}else{if(!v.paused)v.pause();if(Math.abs(v.currentTime-u)>.5/(fps||24))v.currentTime=u}return v.readyState>=2&&v.videoWidth>0}
/* wait until the element shows source time u (used by export, which draws frame by frame). A seek already under way is waited for, never missed */
function vidGo(v,u){return new Promise(res=>{const fin=()=>{clearTimeout(to);['seeked','loadeddata','canplay'].forEach(e=>v.removeEventListener(e,go));res()},to=setTimeout(fin,4000);
function go(){if(v.readyState<1)return;const t=Math.min(Math.max(0,u),Math.max(0,(v.duration||u)-.001));if(!v.paused)v.pause();if(Math.abs(v.currentTime-t)<1e-3&&!v.seeking&&v.readyState>=2)return fin();if(Math.abs(v.currentTime-t)>=1e-3)v.currentTime=t}
['seeked','loadeddata','canplay'].forEach(e=>v.addEventListener(e,go));go()})}
const vclipAt=(l,T)=>l.aclips.find(c=>T>=c.t-1e-6&&T<c.t+c.d-1e-6);
/* the picture of a scene video layer at time T (seconds), fitted inside the canvas area (overscan excluded) */
function vdraw(c,l,T,d,b){const k=vclipAt(l,T),a=k&&d.aud&&d.aud[k.src];if(!a||!a.v)return;const v=vidEl(d.id+'|'+l.id+'|'+k.src,k.src,a);if(!vidSync(v,k.o+T-k.t,vplaying(),d.fps))return;const s=Math.min(d.w/v.videoWidth,d.h/v.videoHeight),w=v.videoWidth*s,h=v.videoHeight*s;c.globalAlpha=l.op*KFOP;vxPaint(c,v,b+d.w/2,b+d.h/2,w,h,k,1,1);c.globalAlpha=1}
async function xVid(d,T){const ps=[];for(const l of d.layers)if(l.type=='video'&&l.vis){const k=vclipAt(l,T),a=k&&d.aud[k.src];if(a&&a.v)ps.push(vidGo(vidEl(d.id+'|'+l.id+'|'+k.src,k.src,a),k.o+T-k.t))}await Promise.all(ps)}
/* read a video file: duration, size, poster, data URL (stored in the project) and its sound (null when it has none) */
async function vidProbe(f){const bu=URL.createObjectURL(f),v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.setAttribute('webkit-playsinline','');v.preload='auto';
/* iPad / iPhone Safari do not fetch frames for a video that is not on screen and not playing, so 'loadeddata' never comes: metadata is enough to start, then a short muted play() nudges the first frame in (ignored where it is refused). A real decode error says why (usually an HEVC / H.265 file) */
try{await new Promise((ok,no)=>{let t=setTimeout(()=>no(new Error('timeout')),30000),m=0;const done=()=>{clearTimeout(t);ok()};v.onloadeddata=done;v.onloadedmetadata=()=>{m=1;if(v.readyState>=2)return done();v.play().then(()=>v.pause()).catch(()=>{});setTimeout(()=>{if(m&&v.videoWidth)done()},1500)};v.onerror=()=>{clearTimeout(t);no(new Error(v.error&&v.error.code==4?'codec':'video'))};v.src=bu;v.load()})}catch(e){URL.revokeObjectURL(bu);throw e}
const dur=v.duration;if(!isFinite(dur)||dur<=0||!v.videoWidth){URL.revokeObjectURL(bu);throw new Error(v.videoWidth?'video':'codec')}
let th='';try{await new Promise(ok=>{v.onseeked=ok;setTimeout(ok,2500);v.currentTime=Math.min(.1,dur/2)});const W=160,H=Math.max(1,Math.round(W*v.videoHeight/v.videoWidth)),cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.getContext('2d').drawImage(v,0,0,W,H);th=cv.toDataURL('image/jpeg',.6)}catch(e){}
const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(f)});
let b=null;try{b=await actx().decodeAudioData(await f.arrayBuffer())}catch(e){}
return{bu,dur,w:v.videoWidth,h:v.videoHeight,th,url,b}}
const vidPickAt=cb=>{const i=document.createElement('input');i.type='file';i.accept='video/*,.mp4,.m4v,.mov,.webm,.mkv,.ogv';i.multiple=true;i.onchange=()=>{if(i.files.length)cb([...i.files])};i.click()};
function vidPick(at){vidPickAt(fs=>vidImport(fs,at))}
async function vidImport(files,at){if(!S.doc)return;const out=[];for(const f of files){if(f.size>VMAX){toast(f.name+' is too large (max 150 MB)');continue}try{out.push({f,...await vidProbe(f)})}catch(e){toast("Couldn't read "+f.name+(e&&e.message=='codec'?'. Its video codec is not supported here (HEVC / H.265 files often are); re-save it as H.264 MP4 or WebM':e&&e.message=='timeout'?'. It took too long to load; try a smaller file':'. This browser may not support its format'),5000)}}
if(!out.length||!S.doc)return;commitFloat();snap();const d=S.doc;d.aud=d.aud||{};
let l=at&&at.l&&at.l.type=='video'?at.l:L().type=='video'?L():[...d.layers].reverse().find(x=>x.type=='video');if(!l){l=mkLayer('Video','video');d.layers.splice(d.layers.indexOf(L())+1,0,l)}
S.lid=l.id;let t=aq(at&&at.T!=null?at.T:S.cur/d.fps);const ids=[];
for(const o of out){t=fitFree(l,t,o.dur);const sid=uid();d.aud[sid]={url:o.url,dur:o.dur,name:o.f.name.replace(/\.[^.]+$/,''),v:1,w:o.w,h:o.h,th:o.th};VBU.set(sid,o.bu);if(o.b)setBuf(sid,o.b);else AUDIO.no.add(sid);const c={id:uid(),src:sid,t,o:0,d:o.dur};l.aclips.push(c);ids.push(c.id);t+=o.dur}
const last=Math.ceil(Math.max(...l.aclips.map(c=>c.t+c.d))*d.fps)-1;if(last>d.end){d.end=last;toast('Scene end extended to fit the video',2500)}
S.asel=new Set(ids);S.csel.clear();change()}
const audFiles=dt=>[...(dt&&dt.files||[])].filter(f=>f.type.startsWith('audio/')||/\.(mp3|wav|ogg|oga|m4a|aac|flac|opus)$/i.test(f.name));
const u2ab=u=>{const b=atob(u.slice(u.indexOf(',')+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a.buffer};
const aq=t=>{const q=S.doc.fps*4;return Math.max(0,Math.round(t*q)/q)};
function lend(l){return isAL(l)?Math.ceil(Math.max(0,...l.aclips.map(c=>(c.t+c.d)*S.doc.fps))):isKL(l)?Math.max(0,...(l.keys||[]).map(k=>Math.ceil(k.f)+1)):lt(l)}
function setBuf(id,b){AUDIO.buf.set(id,b);const per=b.sampleRate/500,pk=new Float32Array(Math.ceil(b.length/per)+2);for(let ch=0;ch<b.numberOfChannels;ch++){const x=b.getChannelData(ch);for(let i=0;i<x.length;i++){const v=Math.abs(x[i]),k=(i/per)|0;if(v>pk[k])pk[k]=v}}AUDIO.pk.set(id,pk)}
async function audPrep(d){let n=0;for(const[id,a]of Object.entries(d.aud||{}))if(!AUDIO.buf.has(id)&&!AUDIO.no.has(id))try{setBuf(id,await actx().decodeAudioData(u2ab(a.url)));n++}catch(e){if(a.v)AUDIO.no.add(id)}return n}
let audBusy=0;async function audLoad(){if(audBusy||!S.doc)return;audBusy=1;try{if(await audPrep(S.doc)&&S.doc)tl()}finally{audBusy=0}}
function audioStop(){for(const n of AUDIO.src)try{n.stop()}catch(e){}AUDIO.src=[];vidPause()}
function audioGo(frame,doc,ctx,dest,live){doc=doc||S.doc;ctx=ctx||actx();dest=dest||ctx.destination;if(ctx.state=='suspended')ctx.resume();audioStop();if(live)AUDIO.gain.clear();const T0=frame/doc.fps,base=ctx.currentTime+.05;
for(const l of doc.layers){if(!isAL(l)||!l.aclips.length)continue;const g=ctx.createGain();g.gain.value=l.mute?0:l.vol;g.connect(dest);if(live)AUDIO.gain.set(l.id,g);
for(const c of l.aclips){const b=AUDIO.buf.get(c.src);if(!b)continue;const sk=Math.max(0,T0-c.t);if(sk>=c.d-1e-4)continue;const n=ctx.createBufferSource();n.buffer=b;n.connect(g);n.start(base+Math.max(0,c.t-T0),c.o+sk,c.d-sk);AUDIO.src.push(n)}}}
function audioLive(l){const g=AUDIO.gain.get(l.id);if(g)g.gain.value=l.mute?0:l.vol}
function audStream(st,d){AUDIO.xd=null;if(d.layers.some(l=>isAL(l)&&!l.mute&&l.aclips.length)){const dst=actx().createMediaStreamDestination();AUDIO.xd=dst;dst.stream.getAudioTracks().forEach(t=>st.addTrack(t))}return st}
function audRun(d,s0){if(AUDIO.xd)audioGo(s0,d,actx(),AUDIO.xd,0)}
/* is a layer colour light enough to need a dark waveform? */
const lightCol=c=>{const n=parseInt(String(c).slice(1),16);return(n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114>150};
const escH=v=>String(v).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function audRow(l,n){const d=S.doc,vd=l.type=='video',v=Math.round((vd?l.op:l.vol)*100),col=l.color?' col':'',act=l.id==S.lid?' a':'';
let h=`<div class="row" data-r="${l.id}"><div class="ctl aud${act}${col}${l.locked?' lk':''}" data-l="${l.id}" style="--lc:${l.color||'transparent'}"><button class="grip" title="Reorder">${ic('grip')}</button><span class="ty" title="${vd?'Video':'Audio'} layer">${ic(vd?'vid':'aud')}</span><span class="nm" title="Rename">${escH(l.name)}</span><span class="ch" title="${escH(l.name).replace(/\"/g,'&quot;')}">${escH(Array.from(l.name||'')[0]||'')}</span><div class="op"${vd?'':' data-k="vol"'} title="${vd?'Opacity':'Volume'}" style="--f:${v}%"><span>${v}%</span></div>${vd?btn(l.vis?'eye':'eyeoff','Visibility'):''}${btn(l.mute?'spkoff':'spk',l.mute?'Unmute':'Mute')}${lkBtn(l)}${btn('more','Layer options')}<b class="rz" title="Resize"></b></div><div class="lane aud${vd?' vid':''}${act}${col}${l.color&&lightCol(l.color)?' lc':''}${l.mute?' mute':''}${l.locked?' lk':''}" data-l="${l.id}" style="--lc:${l.color||'transparent'};width:calc(${n} * var(--cw,22px))">`;
for(const c of l.aclips){const a=d.aud[c.src]||{},nm=escH(a.name||(vd?'Video':'Audio')),bg=vd&&a.th?`background-image:linear-gradient(#0005,#0005),url(${a.th});`:'';h+=`<div class="aclip${vd?' vc':''}${S.asel.has(c.id)?' sel':''}" data-ac="${c.id}" title="${nm}" style="${bg}left:calc(${c.t*d.fps} * var(--cw,22px));width:calc(${c.d*d.fps} * var(--cw,22px) - 1px)"><b class="ah l"></b><b class="ah r"></b><span class="an">${nm}</span></div>`}
return h+(l.locked?'<i class="lkh"></i>':'')+'</div></div>'}
function paintWave(el,c,lp){const pk=AUDIO.pk.get(c.src);if(!pk)return false;const old=$('canvas',el);if(old)old.remove();
const W=Math.max(1,Math.min(Math.round(el.offsetWidth),4000)),H=Math.max(8,el.offsetHeight),cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d');x.fillStyle='rgba(255,255,255,.75)';const mid=H/2;
for(let i=0;i<W;i++){const u=lp?(i/W*c.d)%lp:i/W*c.d,a=Math.floor((c.o+u)*500),b=Math.max(a+1,Math.ceil((c.o+u+c.d/W)*500));let m=0;for(let k=a;k<b&&k<pk.length;k++)if(pk[k]>m)m=pk[k];const h=Math.max(1,m*(H-4));x.fillRect(i,mid-h/2,1,h)}
el.insertBefore(cv,el.firstChild);return true}
function paintWaves(){if(!S.doc)return;let miss=0;for(const el of $$('#tl .aclip')){const l=S.doc.layers.find(x=>x.id==el.closest('.lane').dataset.l),c=l&&l.aclips.find(x=>x.id==el.dataset.ac);if(c&&!paintWave(el,c)&&!AUDIO.no.has(c.src))miss=1}if(miss)audLoad()}
function audPick(at){const i=document.createElement('input');i.type='file';i.accept='audio/*,.mp3,.wav,.ogg,.m4a,.aac,.flac,.opus';i.multiple=true;i.onchange=()=>{if(i.files.length)audImport(i.files,at)};i.click()}
async function audImport(files,at){if(!S.doc)return;const out=[];for(const f of files){try{const ab=await f.arrayBuffer(),b=await actx().decodeAudioData(ab.slice(0)),url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(new Blob([ab],{type:f.type||'audio/mpeg'}))});out.push({f,b,url})}catch(e){toast("Couldn't read "+f.name)}}
if(!out.length||!S.doc)return;commitFloat();snap();S.doc.aud=S.doc.aud||{};
let l=at&&at.l&&at.l.type=='audio'?at.l:L().type=='audio'?L():[...S.doc.layers].reverse().find(x=>x.type=='audio');if(!l){l=mkLayer('Audio','audio');S.doc.layers.splice(S.doc.layers.indexOf(L())+1,0,l)}
S.lid=l.id;let t=aq(at&&at.T!=null?at.T:S.cur/S.doc.fps);const ids=[];
for(const o of out){t=fitFree(l,t,o.b.duration);const sid=uid();S.doc.aud[sid]={url:o.url,dur:o.b.duration,name:o.f.name.replace(/\.[^.]+$/,'')};setBuf(sid,o.b);const c={id:uid(),src:sid,t,o:0,d:o.b.duration};l.aclips.push(c);ids.push(c.id);t+=o.b.duration}
S.asel=new Set(ids);S.csel.clear();change()}
function audDel(){if(!S.asel.size)return;window.vhideOff&&vhideOff();snap();for(const l of S.doc.layers)if(l.aclips&&!l.locked)l.aclips=l.aclips.filter(c=>!S.asel.has(c.id));S.asel.clear();change()}
const ovl2=(t,d,k)=>t<k.t+k.d-1e-6&&k.t<t+d-1e-6;
function fitFree(l,t,d,ign){let m=1;while(m){m=0;for(const k of l.aclips){if(ign&&ign.has(k.id))continue;if(ovl2(t,d,k)){t=k.t+k.d;m=1}}}return t}
function cutClip(l,c,T){if(T<=c.t+1e-6||T>=c.t+c.d-1e-6)return null;const n={...c,id:uid(),t:T,o:c.o+(T-c.t),d:c.t+c.d-T};c.d=T-c.t;l.aclips.splice(l.aclips.indexOf(c)+1,0,n);return n}
function audSlice(){if(!S.doc)return;const T=S.cur/S.doc.fps,al=S.doc.layers.filter(isAL),hit=[];
for(const l of al)for(const c of l.aclips)if(T>c.t+1e-6&&T<c.t+c.d-1e-6&&(S.asel.size?S.asel.has(c.id):(!isAL(L())||l===L())))hit.push([l,c]);
if(!hit.length)return note('Put the playhead over an audio or video clip to slice it');snap();const ids=[];for(const[l,c]of hit){const n=cutClip(l,c,T);if(n)ids.push(n.id)}S.asel=new Set(ids);change()}
function audDown(e,l,lane,tg){const fps=S.doc.fps,fx=Math.max(0,(e.clientX-lane.getBoundingClientRect().left)/S.cw),ae=tg.closest('.aclip'),multi=e.ctrlKey||e.metaKey||e.shiftKey;S.lid=l.id;if(!multi)S.csel.clear();
if(!ae){if(!multi)S.asel.clear();go(Math.floor(fx));return}
const c=l.aclips.find(x=>x.id==ae.dataset.ac);if(!c)return;const mode=tg.classList.contains('ah')?(tg.classList.contains('l')?'L':'R'):'M';
/* Alt: a click splits the clip here, a drag duplicates it */
const split=e.altKey&&mode=='M'?()=>{const T=aq(fx/fps);if(T>c.t+1e-6&&T<c.t+c.d-1e-6){snap();S.asel=new Set([cutClip(l,c,T).id]);change()}}:null;
let can=1;if(multi){if(S.asel.has(c.id)){S.asel.delete(c.id);can=0}else S.asel.add(c.id)}else if(!S.asel.has(c.id)){S.asel.clear();S.asel.add(c.id)}
if(!split)go(Math.floor(fx));if(!can)return;e.preventDefault();audDrag(e,l,c,ae,mode,split)}
/* insert sounds [{c,i,off}] (i = audio layer index, off = seconds after base). Sounds in the way are pushed later; "skip" are the ones being moved */
function audPlan(al,en,base,skip){const eps=1e-6,rows=[...new Set(en.map(x=>x.i))].map(i=>{const it=en.filter(x=>x.i==i);return{l:al[i],it,a:Math.min(...it.map(x=>x.off)),b:Math.max(...it.map(x=>x.off+x.c.d)),old:al[i].aclips.filter(k=>!skip.has(k.id)).sort((p,q)=>p.t-q.t)}});
const lo=-Math.min(...rows.map(r=>r.a));base=Math.max(lo,base);
/* never start in the middle of another sound: go to its nearer edge */
for(let n=0,near=1;n<500;n++){let hit=0;for(const r of rows){const s=base+r.a,k=r.old.find(k=>k.t+eps<s&&s<k.t+k.d-eps);if(!k)continue;base=(near&&s-k.t<k.t+k.d-s&&k.t-r.a>=lo-eps?k.t:k.t+k.d)-r.a;near=0;hit=1;break}if(!hit)break}
const place=[],push=new Map();for(const r of rows){for(const x of r.it)place.push({c:x.c,l:r.l,t:base+x.off});let end=base+r.b;for(const k of r.old){if(k.t<base+r.a-eps)continue;if(k.t>=end-eps)break;push.set(k,end);end+=k.d}}
return{place,push}}
function audApply(p,skip){for(const l of S.doc.layers)if(l.aclips)l.aclips=l.aclips.filter(k=>!skip.has(k.id));for(const[k,t]of p.push)k.t=t;for(const x of p.place){x.c.t=x.t;x.l.aclips.push(x.c)}}
function audMove(l,c){const d=S.doc,fps=d.fps,all=d.layers.filter(x=>x.type==l.type),sa=new Set(S.asel),items=all.flatMap((x,i)=>x.aclips.filter(k=>sa.has(k.id)).map(k=>({c:k,i}))),skip=new Set(items.map(x=>x.c.id)),sc=$('#tl');
const t0=Math.min(...items.map(x=>x.c.t)),i0=Math.min(...items.map(x=>x.i)),i1=Math.max(...items.map(x=>x.i)),gi=all.indexOf(l),step=1/(fps*4),thr=6/(S.cw*fps);
const cand=[0,S.cur/fps];for(const x of all)for(const k of x.aclips)if(!skip.has(k.id))cand.push(k.t,k.t+k.d);
return{start(){return{x:sc.scrollLeft}},plan(dt,y){const ln=laneUnder(y),j=all.findIndex(x=>x.id==ln.dataset.l);if(j>=0)this.dk=clamp(j-gi,-i0,all.length-1-i1);
let r=Math.round((c.t+dt)/step)*step,best=thr;for(const q of cand)for(const v of [q,q-c.d])if(Math.abs(v-(c.t+dt))<best){best=Math.abs(v-(c.t+dt));r=v}
const base=Math.max(0,t0+r-c.t);if(!this.dk&&Math.abs(base-t0)<1e-6)return null;
/* Alt-drag places copies, so nothing is taken out first */
if(this.dup&&!this.cp)this.cp=items.map(x=>({c:{...x.c,id:uid()},i:x.i}));
return audPlan(all,items.map((x,j)=>({c:this.dup?this.cp[j].c:x.c,i:x.i+this.dk,off:x.c.t-t0})),base,this.dup?new Set():skip)},dk:0,items,skip}}
function audDragMove(e,l,c,click){const d=S.doc,fps=d.fps,sc=$('#tl'),x0=e.clientX,y0=e.clientY,sl0=sc.scrollLeft,m=audMove(l,c);let moved=0,p=null;
onDoc(ev=>{if(!moved){if(Math.hypot(ev.clientX-x0,ev.clientY-y0)<3)return;moved=1;S.cd=1}m.dup=e.altKey||ev.altKey;for(const x of m.items){const el=$(`#tl .aclip[data-ac="${x.c.id}"]`);if(el)el.style.opacity=m.dup?'':.4}
const r=sc.getBoundingClientRect();if(ev.clientX>r.right-30)sc.scrollLeft+=24;else if(ev.clientX<r.left+CTLW+30)sc.scrollLeft-=24;grow();
p=m.plan((ev.clientX-x0+sc.scrollLeft-sl0)/(S.cw*fps),ev.clientY);
ghosts(p?p.place.map(x=>({lid:x.l.id,s:x.t*fps,d:x.c.d*fps})):m.items.map(x=>({lid:d.layers.find(y=>y.aclips&&y.aclips.includes(x.c)).id,s:x.c.t*fps,d:x.c.d*fps})))},
()=>{S.cd=0;ghosts([]);$$('#tl .aclip').forEach(el=>el.style.opacity='');if(!moved){if(click)click();return}if(!p)return;snap();audApply(p,m.dup?new Set():m.skip);if(m.dup)S.asel=new Set(p.place.map(x=>x.c.id));const g=p.place.find(x=>x.c===(m.dup?m.cp[m.items.findIndex(y=>y.c===c)].c:c));if(g)S.lid=g.l.id;change()})}
function audDrag(e,l,c,el,mode,click){if(mode=='M')return audDragMove(e,l,c,click);const d=S.doc,fps=d.fps,pxs=S.cw*fps,x0=e.clientX,y0=e.clientY,step=1/(fps*4),thr=6/pxs,all=d.layers.filter(x=>x.type==l.type),sd=(d.aud[c.src]||{}).dur;
const t0=c.t,o0=c.o,d0=c.d;
const cand=[0,S.cur/fps];for(const x of all)for(const k of x.aclips)if(k!==c)cand.push(k.t,k.t+k.d);
const sn=v=>{let r=Math.round(v/step)*step,b=thr;for(const q of cand)if(Math.abs(q-v)<b){b=Math.abs(q-v);r=q}return r};
const put=(k,e2)=>{if(e2){e2.style.left=`calc(${k.t*fps} * var(--cw,22px))`;e2.style.width=`calc(${k.d*fps} * var(--cw,22px) - 1px)`;paintWave(e2,k)}};
let moved=0;
onDoc(ev=>{const dx=ev.clientX-x0,dy=ev.clientY-y0;if(!moved){if(Math.hypot(dx,dy)<3)return;moved=1;snap();S.cd=1}const dt=dx/pxs;
if(mode=='L'){let pe=0;for(const k of l.aclips)if(k!==c&&k.t+k.d<=t0+1e-6)pe=Math.max(pe,k.t+k.d);const nt=clamp(sn(t0+dt),Math.max(t0-o0,pe),t0+d0-step);c.t=nt;c.o=Math.max(0,o0+(nt-t0));c.d=d0-(nt-t0);put(c,el)}
else{let nx=Infinity;for(const k of l.aclips)if(k!==c&&k.t>=t0+d0-1e-6)nx=Math.min(nx,k.t);const ne=clamp(sn(t0+d0+dt),t0+step,Math.min(nx,sd?t0+(sd-o0):Infinity));c.d=ne-t0;put(c,el)}},
()=>{S.cd=0;if(moved)change()})}

/* right-click menu + copy / paste for audio clips */
let AUDCB=[],amCtx=null;
const amHide=()=>{$('#am').hidden=true};
$('#tl').addEventListener('contextmenu',e=>{const lane=e.target.closest('.lane.aud');if(!lane||!S.doc)return;e.preventDefault();if(lane.classList.contains('lk'))return;if(S.play)play();const ae=e.target.closest('.aclip'),l=S.doc.layers.find(x=>x.id==lane.dataset.l);S.lid=l.id;S.csel.clear();
if(ae&&!S.asel.has(ae.dataset.ac)){S.asel=new Set([ae.dataset.ac])}paintTL();
amCtx={l,T:Math.max(0,(e.clientX-lane.getBoundingClientRect().left)/S.cw/S.doc.fps)};const m=$('#am'),has=!!ae;$('[data-o=del]',m).textContent=l.type=='video'?'Delete video':'Delete sound';$('[data-o=del]',m).disabled=!has;$('[data-o=copy]',m).disabled=!has;$('[data-o=paste]',m).disabled=!hasTLCB();
m.hidden=false;const w=m.offsetWidth,h=m.offsetHeight;m.style.left=Math.min(e.clientX,innerWidth-w-4)+'px';m.style.top=Math.max(4,Math.min(e.clientY,innerHeight-h-4))+'px'});
$('#am').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;amHide();const o=b.dataset.o;if(o=='del')audDel();else if(o=='copy')tlCopy();else tlPaste(amCtx.T,amCtx.l)};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#am'))amHide()});addEventListener('keydown',e=>{if(e.key=='Escape')amHide()});$('#tl').addEventListener('scroll',amHide);
function onDoc(mv,up){const u=()=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',u);document.removeEventListener('pointercancel',u);up()};document.addEventListener('pointermove',mv);document.addEventListener('pointerup',u);document.addEventListener('pointercancel',u)}
/* the pen scrubs, selects and drags on the timelines (touch-action:none stops the browser panning); only fingers scroll them */
for(const el of [$('#tl'),$('#mvtl')].filter(Boolean))el.addEventListener('pointerdown',e=>{if(e.pointerType!='touch'||e.target.closest('.clip,.aclip,.mc,.rg,.mrg,.op,.grip,.rz,.num,.rul,.key'))return;const x0=e.clientX,y0=e.clientY,l0=el.scrollLeft,t0=el.scrollTop;onDoc(ev=>{el.scrollLeft=l0-(ev.clientX-x0);el.scrollTop=t0-(ev.clientY-y0)},()=>{})});
/* hold Space and drag (pen, mouse or finger) on a timeline to pan it. In the movie editor Space still plays / pauses, on release, when no pan happened */
const TSP={on:0,used:0};
const tspOk=e=>!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!e.target.isContentEditable&&!$('dialog[open]')&&(!$('#ws').hidden||($('#mv')&&!$('#mv').hidden));
const tspOff=()=>{TSP.on=0;document.body.classList.remove('tsp')};
addEventListener('keydown',e=>{if(e.key==' '&&!TSP.on&&tspOk(e)){TSP.on=1;TSP.used=0;document.body.classList.add('tsp')}},true);
addEventListener('keyup',e=>{if(e.key!=' ')return;const was=TSP.on;tspOff();if(was&&!TSP.used&&MV.on&&$('#mv')&&!$('#mv').hidden)mvPlay()},true);
addEventListener('blur',tspOff);
for(const el of [$('#tl'),$('#mvtl')].filter(Boolean))el.addEventListener('pointerdown',e=>{if(!TSP.on||e.button)return;e.preventDefault();e.stopPropagation();TSP.used=1;const x0=e.clientX,y0=e.clientY,l0=el.scrollLeft,t0=el.scrollTop;S.cd=1;onDoc(ev=>{el.scrollLeft=l0-(ev.clientX-x0);el.scrollTop=t0-(ev.clientY-y0)},()=>{S.cd=0})},true);
/* two fingers on a timeline pinch-zoom it, and pan it with their midpoint. The finger that was down first is called off (as a cancel),
   and both fingers stay out of the other timeline handlers until they are lifted.
   o.lane(e): may this finger be part of a pinch; o.get(): the zoom now; o.at(x): the time under client x; o.zoom(s,t,x): zoom to s with time t under client x */
function tlPinch(el,o){if(!el)return;const F=new Map(),M=new Set();let P=null,fake=0;
const mid=()=>{const[a,b]=[...F.values()];return{x:(a.x+b.x)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}};
/* zooming rebuilds the timeline, so at most one zoom step per frame */
const fl=p=>{if(!p.n)return;const n=p.n;p.n=null;o.zoom(n.s,p.t,n.x)};
for(const t of['gesturestart','gesturechange','gestureend'])el.addEventListener(t,e=>e.preventDefault());
el.addEventListener('pointerdown',e=>{if(e.pointerType!='touch'||fake)return;
if(e.isPrimary){F.clear();M.clear();P=null}/* a new touch: drop anything a lost pointerup left behind */
if(M.size){M.add(e.pointerId);e.stopImmediatePropagation();return}
F.set(e.pointerId,{x:e.clientX,y:e.clientY,ok:!!o.lane(e)});
if(F.size!=2||[...F.values()].some(f=>!f.ok))return;const m=mid();if(m.d<24)return;
e.stopImmediatePropagation();e.preventDefault();P={s:o.get(),t:o.at(m.x),d:m.d,n:null,r:0};
const ids=[...F.keys()];for(const id of ids){M.add(id);/* the zoom replaces the elements under the fingers; the timeline itself keeps their events */try{el.setPointerCapture(id)}catch(x){}}
fake=1;try{document.dispatchEvent(new PointerEvent('pointercancel',{pointerId:ids[0],pointerType:'touch',isPrimary:true,bubbles:true}))}finally{fake=0}});
addEventListener('pointermove',e=>{if(e.pointerType!='touch'||fake)return;const f=F.get(e.pointerId);if(f){f.x=e.clientX;f.y=e.clientY}
if(!M.has(e.pointerId))return;e.stopImmediatePropagation();if(P&&F.size==2){const p=P,m=mid();p.n={s:p.s*m.d/p.d,x:m.x};if(!p.r)p.r=requestAnimationFrame(()=>{p.r=0;if(P===p)fl(p)})}},true);
const up=e=>{if(e.pointerType!='touch'||fake)return;F.delete(e.pointerId);if(!M.has(e.pointerId))return;e.stopImmediatePropagation();M.delete(e.pointerId);if(P)fl(P);P=null;F.clear()};
addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)}
/* full screen: the tool panel button turns Clean screen on (and the browser's own full screen where there is one, not on iPhone);
   while Clean screen is on, a half-transparent Takure button in the corner leaves both. Leaving either one leaves the other */
Object.assign(I,{fs:'M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7'});
const FS={on:()=>document.fullscreenElement||document.webkitFullscreenElement,mine:0};
const fsClean=v=>{const m=$('#mv');if(m&&!m.hidden&&typeof mvClean=='function')mvClean(v);else cleanScreen(v)};
function fsEnter(){const r=document.documentElement,f=r.requestFullscreen||r.webkitRequestFullscreen;/* asked first: it needs the tap that started this */
if(f&&!FS.on()){FS.mine=1;try{const p=f.call(r);if(p&&p.catch)p.catch(()=>{FS.mine=0})}catch(e){FS.mine=0}}fsClean(1)}
function fsDrop(){if(!FS.mine||!FS.on())return;FS.mine=0;const d=document;(d.exitFullscreen||d.webkitExitFullscreen).call(d)}
function fsLeave(){fsClean(0);fsDrop()}
{const x=document.createElement('button');x.id='fsx';x.title=x.ariaLabel='Leave full screen';x.innerHTML=ic('home');x.onclick=fsLeave;document.body.appendChild(x)}
for(const t of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(t,()=>{if(FS.mine&&!FS.on()){FS.mine=0;fsClean(0)}});
/* a finger has to rest on a start / end flag (long tap) before it can move it; moving early, lifting or a second finger calls it off.
   go() then starts the same drag the mouse starts at once */
function flagHold(e,el,go,msg){const x0=e.clientX,y0=e.clientY,id=e.pointerId,D=document;
const off=()=>{clearTimeout(t);D.removeEventListener('pointermove',mv,true);D.removeEventListener('pointerup',off,true);D.removeEventListener('pointercancel',off,true)};
const mv=ev=>{if(ev.pointerId==id&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>8)off()};
const done=()=>{el.classList.remove('lp');removeEventListener('pointerup',done,true);removeEventListener('pointercancel',done,true)};
const t=setTimeout(()=>{off();navigator.vibrate&&navigator.vibrate(12);el.classList.add('lp');flagPing(el,msg);addEventListener('pointerup',done,true);addEventListener('pointercancel',done,true);go()},380);
D.addEventListener('pointermove',mv,true);D.addEventListener('pointerup',off,true);D.addEventListener('pointercancel',off,true)}
/* the finger hides the flag, so a wide ring spreads out around it and a message says it can be dragged */
function flagPing(el,msg){const r=el.getBoundingClientRect(),o=document.createElement('div');o.className='fping';o.style.left=r.left+r.width/2+'px';o.style.top=r.top+r.height/2+'px';o.onanimationend=()=>o.remove();document.body.appendChild(o);note(msg||(el.closest('.s')?'Start':'End')+' flag ready: drag to move it')}
/* ---------- Small screens: one toolbar button (class grp) that opens a short menu in place of several. groups: {button's data-a: [[action, icon, label]]} ---------- */
Object.assign(I,{addm:'<path d="M3 8l8-4 8 4-8 4zM3 13l8 4 2-1"/><path d="M18 14v7M14.5 17.5h7"/>',impm:'M12 4v10M8 10l4 4 4-4M5 16v4h14v-4'});
function tbGroups(bar,groups,run){const m=document.createElement('div');m.className='tbm';m.hidden=true;document.body.appendChild(m);let at='';const hide=()=>{m.hidden=true;at=''};
bar.addEventListener('click',e=>{const b=e.target.closest('[data-a]'),g=b&&groups[b.dataset.a];if(!g)return;e.stopPropagation();b.blur();if(at==b.dataset.a)return hide();at=b.dataset.a;
m.innerHTML=g.map(([a,i,n,ok])=>`<button data-do="${a}"${ok&&!ok()?' disabled':''}>${ic(i)}<span>${n}</span></button>`).join('');m.hidden=false;const r=b.getBoundingClientRect();m.style.left=Math.max(4,Math.min(r.left,innerWidth-m.offsetWidth-4))+'px';m.style.top=Math.max(4,r.top-m.offsetHeight-4)+'px'},true);
m.onclick=e=>{const b=e.target.closest('[data-do]');if(!b)return;hide();run(b.dataset.do)};
document.addEventListener('pointerdown',e=>{if(!m.contains(e.target)&&!(bar.contains(e.target)&&e.target.closest('.grp')))hide()},true);
addEventListener('keydown',e=>{if(e.key=='Escape')hide()});addEventListener('resize',hide)}
/* ---------- A timeline dragged too low (or its collapse button) folds away; a button at the bottom centre brings it back. root gets class tlc ---------- */
const TL_CHEV={down:'<svg viewBox="0 0 16 16"><path d="M3.5 6 8 10.5 12.5 6"/></svg>',up:'<svg viewBox="0 0 16 16"><path d="M3.5 10 8 5.5l4.5 4.5"/></svg>'};
const tlcBtn=`<button class="tlfold" data-tlc title="Collapse timeline" aria-label="Collapse timeline">${TL_CHEV.down}</button>`;
function tlFold(root,key,changed){const b=document.createElement('button');b.className='tlx';b.title='Expand timeline';b.setAttribute('aria-label',b.title);b.innerHTML=TL_CHEV.up;root.appendChild(b);
const set=v=>{root.classList.toggle('tlc',!!v);try{localStorage.setItem(key,v?1:0)}catch(e){}changed(!!v)};b.onclick=()=>{b.blur();set(0)};
let v=0;try{v=+localStorage.getItem(key)}catch(e){}root.classList.toggle('tlc',!!v);return set}
/* ---------- Touch screens: gestures on the drawing canvas and the movie preview. Two fingers pinch, pan and rotate; a two-finger tap is undo, three fingers redo. While a pen is down touches are ignored (palm). When fingers may not draw, one finger pans ---------- */
const tnGet=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},tnPut=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
/* takure.finger: 'auto' (fingers draw until a pen has been used), 'on' or 'off' */
const fingerDraws=()=>{const m=tnGet('takure.finger','auto');return m=='on'||m=='auto'&&!+tnGet('takure.penseen',0)};
const qmScale=()=>Math.min(160,Math.max(60,+tnGet('takure.qmscale',100)||100))/100;
$('#s_qm').value=qmScale()*100;$('#s_qmn').textContent=Math.round(qmScale()*100)+'%';$('#s_qm').oninput=e=>{tnPut('takure.qmscale',e.target.value);$('#s_qmn').textContent=e.target.value+'%';dispatchEvent(new Event('resize'))/* an open menu takes the new size at once */};
$('#s_pv').value=penRed();$('#s_pvn').textContent=penRed();$('#s_pv').oninput=e=>{tnPut('takure.penreduce',e.target.value);$('#s_pvn').textContent=e.target.value};
$('#s_fd').value=tnGet('takure.finger','auto');$('#s_fd').onchange=e=>tnPut('takure.finger',e.target.value);
/* Hold a finger to erase (as in Procreate's touch and hold): one finger kept still on the canvas for this long, then another finger draws: the strokes erase until the held finger lifts. 0 = off */
const erHoldMs=()=>Math.max(0,+tnGet('takure.erhold',150)||0);$('#s_eh').value=String(erHoldMs());$('#s_eh').onchange=e=>tnPut('takure.erhold',e.target.value);
/* o: el, on(), draws() = may one finger reach the app, mark() = returns a function that takes back what that finger did, get() / set() the view {z,x,y,r}, rot, undo(), redo() */
function touchNav(o){const F=new Map(),LK={zoom:+tnGet('takure.lockzoom',0),rot:+tnGet('takure.lockrot',0)};let g=null,solo=null,pen=null,penAt=-1e9,fake=0;
const bar=document.createElement('div');bar.id='tn';const lk=(k,n,d)=>`<button data-l="${k}" title="${n}" aria-label="${n}"><svg viewBox="0 0 24 24">${d}<rect x="13.5" y="16" width="8.5" height="6" rx="1"/><path d="M15.5 16v-1.5a2.25 2.25 0 014.5 0V16"/></svg></button>`;
bar.innerHTML=lk('zoom','Lock zoom','<circle cx="9" cy="9" r="6"/><path d="M6.5 9h5M9 6.5v5"/>')+(o.rot?lk('rot','Lock rotation','<path d="M15 7.5A6.5 6.5 0 1 0 10 15.5M15.5 3v5h-5"/>'):'');o.el.appendChild(bar);
const barUI=()=>{for(const b of bar.querySelectorAll('button')){b.classList.toggle('on',!!LK[b.dataset.l]);b.setAttribute('aria-pressed',!!LK[b.dataset.l])}};barUI();
bar.hidden=!(window.matchMedia&&matchMedia('(any-pointer:coarse)').matches);
for(const t of['pointerdown','dblclick','wheel','contextmenu'])bar.addEventListener(t,e=>e.stopPropagation());
bar.onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const k=b.dataset.l;LK[k]=LK[k]?0:1;tnPut('takure.lock'+k,LK[k]);barUI();b.blur()};
/* the panels at the bottom of the canvas (frame bar, cycle bar, onion skins) would sit under the lock buttons, so the buttons move above any that reach them */
const sd=o.el.querySelector('#sd'),lift=()=>{bar.style.bottom='';const b=bar.getBoundingClientRect();if(!b.width)return;let y=b.bottom;
for(const r of[...sd.querySelectorAll(':scope>#selb,:scope>#cyb,:scope>#op')].map(p=>p.getBoundingClientRect()).sort((p,q)=>q.bottom-p.bottom))if(r.width&&r.left<b.right+6&&r.right>b.left&&r.top<y&&r.bottom>y-b.height)y=r.top-8;
if(y<b.bottom)bar.style.bottom=o.el.getBoundingClientRect().bottom-y+'px'};
if(sd&&window.ResizeObserver){const ro=new ResizeObserver(lift);for(const p of[o.el,bar,sd,$('#bp'),...sd.querySelectorAll(':scope>#selb,:scope>#cyb,:scope>#op')])if(p)ro.observe(p)}
const stop=e=>{e.preventDefault();e.stopImmediatePropagation()},navs=()=>[...F.values()].filter(f=>f.use=='nav'),norm=a=>((a%360)+540)%360-180;
/* quick menu: two fingers held still open a wheel of common actions (o.menu: top, right, bottom, left).
   It stays open, over everything, until its close button is pressed. The handle beside that button drags it,
   and it is always kept inside the window */
let qm=null;if(o.menu){qm=document.createElement('div');qm.id='qm';qm.hidden=true;/* the actions sit evenly round the circle, clockwise from the top, with a short line between neighbours */
const at=(r,i)=>{const t=i*2*Math.PI/o.menu.length;return[110+r*Math.sin(t),110-r*Math.cos(t)].map(v=>+v.toFixed(1))};
qm.innerHTML='<svg class="sep" viewBox="0 0 220 220" aria-hidden="true">'+o.menu.map((m,i)=>{const[a,b]=at(34,i+.5),[c,d]=at(94,i+.5);return`<path d="M${a} ${b}L${c} ${d}"/>`}).join('')+'</svg>'+o.menu.map((m,i)=>{const[x,y]=at(74,i);return`<button class="q" data-i="${i}" style="left:${(x-32).toFixed(1)}px;top:${(y-28).toFixed(1)}px" title="${m[0]}" aria-label="${m[0]}">${ic(m[2])}</button>`}).join('')+`<button class="mv" aria-label="Move menu" title="Drag to move">${ic('qmv')}</button><button class="x" aria-label="Close" title="Close">${ic('qx')}</button>`;document.body.appendChild(qm);
for(const t of['pointerdown','dblclick','contextmenu','click'])qm.addEventListener(t,e=>{e.stopPropagation();if(t=='contextmenu')e.preventDefault();if(t!='click')return;const b=e.target.closest('button');if(!b)return;b.blur();if(b.dataset.i)o.menu[b.dataset.i][1]();else if(b.className=='x')qm.hidden=true});
const h=qm.querySelector('.mv');let d=null;h.addEventListener('pointerdown',e=>{if(d||e.button>0)return;e.preventDefault();h.setPointerCapture(e.pointerId);d={id:e.pointerId,x:parseFloat(qm.style.left)-e.clientX,y:parseFloat(qm.style.top)-e.clientY}});
h.addEventListener('pointermove',e=>{if(d&&e.pointerId==d.id)place(e.clientX+d.x,e.clientY+d.y)});
for(const t of['pointerup','pointercancel','lostpointercapture'])h.addEventListener(t,e=>{if(d&&e.pointerId==d.id)d=null});
addEventListener('resize',()=>{if(!qm.hidden)place(parseFloat(qm.style.left),parseFloat(qm.style.top))})}
/* centre of the menu; the margins are how far the circle and its two round buttons reach from it */
function place(x,y){const at=(v,lo,hi)=>clamp(v,lo,Math.max(lo,hi)),s=Math.min(qmScale(),innerWidth/232,innerHeight/261)/* never bigger than the window */;qm.style.scale=s;qm.style.left=at(x,114*s,innerWidth-118*s)+'px';qm.style.top=at(y,147*s,innerHeight-114*s)+'px'}
const unhold=()=>{if(g){clearTimeout(g.hold);g.hold=0}},openQM=()=>{const[a,b]=navs();if(!b||navs().length!=2||g.moved||!o.on())return;g.menu=1;qm.hidden=false;place((a.x+b.x)/2,(a.y+b.y)/2)};
/* end what the first finger started, as if it never touched */
/* Eraser finger: with the Brush tool, a finger resting on the canvas while the pen draws (or while another finger is deep in a stroke) makes the strokes drawn meanwhile erase; lifting it gives the brush back. The app switches with o.er(true / false); that waits while a stroke is being drawn */
let erOn=0,penEr=0,rc=0;/* penEr: the pen erases though its resting finger is already gone (iPadOS may cancel a resting finger when the pen lands); rc: when a resting finger was cancelled */const erWant=()=>!!penEr||[...F.values()].some(f=>f.use=='er'),erApply=on=>{if(!o.er||erOn==on)return;erOn=on;o.er(!!on)},erLater=()=>setTimeout(erSync,0),erSync=()=>{const w=erWant()?1:0;if(w!=erOn&&pen===null&&!solo)erApply(w)};
const modSet=()=>{const n=[...F.values()].filter(f=>f.use=='mod').length;TMOD.shift=n>0?1:0;TMOD.alt=n>1?1:0},modOff=()=>{for(const f of F.values())if(f.use=='mod')f.use='off';modSet()};
const drop=()=>{const s=solo;if(!s)return;solo=null;fake=1;try{s.target.dispatchEvent(new PointerEvent('pointercancel',{pointerId:s.id,pointerType:'touch',bubbles:true}))}finally{fake=0}s.undo()};
const move=()=>{const[a,b]=navs();if(!a||g.menu)return;if(!g.moved){if(!navs().some(f=>f.far>12))return;g.moved=1;unhold()}
const r=o.el.getBoundingClientRect(),mx=(b?(a.x+b.x)/2:a.x)-(r.left+r.width/2),my=(b?(a.y+b.y)/2:a.y)-(r.top+r.height/2),d=b?Math.hypot(b.x-a.x,b.y-a.y):0,an=b?Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI:0;
if(!g.b){g.b={mx,my,d,an,turn:0,v:o.get()};return}
const B=g.b,z=clamp(B.v.z*(b&&!LK.zoom&&B.d>20?d/B.d:1),.1,16),k=z/B.v.z;let rot=B.v.r,dr=0;
/* turning starts after 8 degrees, so a pinch does not tilt the canvas, and settles on level near 0 */
if(b&&o.rot&&!LK.rot){const t=norm(an-B.an);if(!B.turn&&Math.abs(t)>8)B.turn=Math.sign(t);if(B.turn){dr=t-8*B.turn;const n=norm(B.v.r+dr);if(Math.abs(n)<5)dr-=n;rot=B.v.r+dr}}
const c=Math.cos(dr*Math.PI/180),s=Math.sin(dr*Math.PI/180),ox=B.v.x-B.mx,oy=B.v.y-B.my;o.set({z,x:mx+k*(ox*c-oy*s),y:my+k*(ox*s+oy*c),r:rot})};
addEventListener('pointerdown',e=>{
if(qm&&qm.contains(e.target))return;
if(e.pointerType=='pen'){unhold();tnPut('takure.penseen',1);const sf=solo&&solo.f.far<12?solo.f:null,rest=o.er&&o.erOk()&&!tmScaling()&&[...F.values()].filter(f=>f.use=='nav'||f===sf||f.pw&&f.far<12),er=rest&&rest.length==1&&rest[0].far<12&&!(g&&g.moved);penEr=!er&&o.er&&o.erOk()&&!F.size&&performance.now()-rc<250?1:0;pen=e.pointerId;drop();for(const f of F.values())f.use=f===(er&&rest[0])||f.use=='er'?'er':'off';if(er)g=null;else if(!erWant())g=null;if(erWant())erApply(1);return}
if(e.pointerType!='touch')return;bar.hidden=false;if(!o.on()||!o.el.contains(e.target)||e.target.closest('#sd,#tn,#cm,button,input,select'))return;
if(e.isPrimary){unhold();F.clear();g=null;solo=null}
const f={x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,far:0,use:'off',t:performance.now()};F.set(e.pointerId,f);
if(pen!==null&&tmScaling()){f.use='mod';modSet();return stop(e)}
if(pen!==null&&o.er&&o.erOk()){f.use='er';return stop(e)}
if(pen!==null||e.timeStamp-penAt<300){f.pw=pen===null;return stop(e)}
const others=[...F.values()].filter(x=>x!==f&&x.use!='off'&&x.use!='er').length;
if(!others&&o.draws()){f.use='app';solo={id:e.pointerId,t:e.timeStamp,target:e.target,f,undo:o.mark()};return}
let t0=e.timeStamp;
/* more fingers while a scale handle is dragged are modifiers, not a pinch */
if(tmScaling()&&!navs().length){f.use='mod';modSet();return stop(e)}
/* a second finger takes over, unless the first one is well into a stroke */
if(solo&&erHoldMs()&&o.er&&o.erOk()&&solo.f.far<12&&e.timeStamp-solo.t>=erHoldMs()){/* the first finger has rested still long enough: it becomes the eraser finger and this one draws */const s=solo;drop();s.f.use='er';f.use='app';solo={id:e.pointerId,t:e.timeStamp,target:e.target,f,undo:o.mark()};erApply(1);return}
if(solo){if(e.timeStamp-solo.t>500&&solo.f.far>30){if(o.er&&o.erOk())f.use='er';return stop(e)}t0=solo.t;solo.f.use='nav';drop();o.resume&&o.resume()}
stop(e);f.use='nav';if(!g)g={t:t0,max:0,moved:0};g.b=null;g.max=Math.max(g.max,navs().length);unhold();if(qm&&g.max==2&&navs().length==2&&!g.moved)g.hold=setTimeout(openQM,450)},true);
addEventListener('pointermove',e=>{const f=e.pointerType=='touch'&&F.get(e.pointerId);if(!f)return;f.x=e.clientX;f.y=e.clientY;f.far=Math.max(f.far,Math.hypot(f.x-f.x0,f.y-f.y0));if(f.use=='app')return;stop(e);if(f.use=='nav'&&g)move()},true);
const up=e=>{if(fake)return;if(e.pointerId===pen){pen=null;penAt=e.timeStamp;penEr=0;modOff();erLater();return}const f=e.pointerType=='touch'&&F.get(e.pointerId);if(!f)return;F.delete(e.pointerId);if(e.type=='pointercancel'&&f.far<12&&performance.now()-f.t>100)rc=performance.now();if(f.use=='er'){erLater();return stop(e)}if(f.use=='mod'){modSet();return stop(e)}if(f.use!='nav')modOff();if(f.use=='app'){solo=null;erLater();return}stop(e);if(f.use!='nav'||!g)return;unhold();g.b=null;
if(navs().length)return;if(!g.moved&&!g.menu&&e.type=='pointerup'&&e.timeStamp-g.t<350){if(g.max==2)o.undo();else if(g.max==3)o.redo()}g=null};
addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true);
/* ?touchdebug in the address shows the latest pointer events and the touch state on screen, to see what a device really sends */
if(/[?&]touchdebug/.test(location.search)){const d=document.createElement('pre'),Lg=[];d.style.cssText='position:fixed;left:6px;top:56px;z-index:99999;margin:0;padding:6px;background:#000c;color:#0f0;font:11px/1.3 monospace;pointer-events:none;white-space:pre';document.body.appendChild(d);
const show=()=>{d.textContent=Lg.join('\n')+'\npen='+pen+' solo='+!!solo+' erOn='+erOn+' penEr='+penEr+'\nF='+[...F].map(([i,f])=>i+':'+f.use+':'+(f.far|0)).join(' ')};
for(const t of['pointerdown','pointerup','pointercancel','pointerover'])addEventListener(t,e=>{Lg.push((e.timeStamp%100000|0)+' '+t.slice(7)+' '+e.pointerType+' #'+e.pointerId+(e.isPrimary?'*':'')+' b'+e.buttons+' p'+(e.pressure||0).toFixed(2));if(Lg.length>14)Lg.shift();setTimeout(show,0)},true)}
}
/* clicking anywhere else ends a name edit (layer, scene, movie) */
addEventListener('pointerdown',e=>{const a=document.activeElement;if(a&&a.isContentEditable&&!a.contains(e.target))a.blur()},true);
/* layer color palette, editable in Settings > Appearance and remembered in this browser */
const PAL0=[['Red','#e5484d'],['Orange','#f76b15'],['Yellow','#f5d90a'],['Green','#30a46c'],['Blue','#0091ff'],['Purple','#8e4ec6'],['Pink','#e93d82']],PMAX=16,isHex=c=>typeof c=='string'&&/^#[0-9a-f]{6}$/i.test(c);
const PALD=PAL0.map(x=>x[1]),curPal=()=>S.doc&&S.doc.pal||PALD;function legacyPal(){try{const v=JSON.parse(localStorage.getItem('takure.layerPalette'));if(Array.isArray(v))return v.filter(isHex).slice(0,PMAX)}catch(e){}return PALD.slice()}
function renderPal(){if(!S.doc){$('#lm .cl').innerHTML='';return}const P=curPal(),name=c=>(PAL0.find(x=>x[1]==c)||[c])[0],cur=(S.doc.layers.find(l=>l.id==S.lmid)||{}).color||'';
$('#lm .cl').innerHTML='<button data-col="" title="No color"></button>'+P.map((c,i)=>`<button data-col="${c}" data-i="${i}" title="${name(c)}" style="background:${c}"></button>`).join('')+`<button data-add title="Add color"${P.length>=PMAX?' disabled':''}><svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M5 1.5v7M1.5 5h7"/></svg></button>`;
const k=!pp.hidden?PP.i:cur?P.indexOf(cur):-1;$$('#lm .cl [data-col]').forEach(b=>b.classList.toggle('on',b.dataset.i!=null?+b.dataset.i==k:cur===''))}
const palDone=()=>{S.doc.mod=Date.now();renderPal();tl();save()};
function delCol(i){const P=curPal(),c=P[i];P.splice(i,1);if(!P.includes(c))for(const l of S.doc.layers)if(l.color==c)l.color='';pp.hidden=true;palDone()}
/* color popover: clicking the current color edits it (recolors every layer using it); Duplicate / Delete sit under the picker */
const pp=document.createElement('div');pp.id='pp';pp.hidden=true;
pp.innerHTML='<canvas id="psv" width="180" height="110"></canvas><input type="range" id="phue" min="0" max="359" title="Hue"><input id="phx" maxlength="7" title="HEX"><div class="r"><button class="tx" data-p="dup">Duplicate</button><button class="tx d" data-p="del">Delete</button></div>';document.body.appendChild(pp);
const PP={i:0,cur:'',hsv:[0,0,0],started:0},psv=$('#psv'),pxx=psv.getContext('2d');
function ppSync(){const[h,s,v]=PP.hsv;$('#phx').value=PP.cur;$('#phue').value=h;$('[data-p=dup]',pp).disabled=curPal().length>=PMAX;
pxx.fillStyle=`hsl(${h},100%,50%)`;pxx.fillRect(0,0,180,110);let g=pxx.createLinearGradient(0,0,180,0);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');pxx.fillStyle=g;pxx.fillRect(0,0,180,110);g=pxx.createLinearGradient(0,0,0,110);g.addColorStop(0,'#0000');g.addColorStop(1,'#000');pxx.fillStyle=g;pxx.fillRect(0,0,180,110);pxx.strokeStyle='#fff';pxx.beginPath();pxx.arc(s*180,(1-v)*110,4,0,7);pxx.stroke()}
function ppApply(v){const P=curPal(),old=PP.cur;if(v==old)return;if(!PP.started){PP.started=1;snap()}const dup=P.some((c,j)=>j!=PP.i&&c==old);for(const l of S.doc.layers)if(l.color==old&&(!dup||l.id==S.lmid))l.color=v;P[PP.i]=v;PP.cur=v;palDone()}
function ppPlace(){const m=$('#lm').getBoundingClientRect(),w=pp.offsetWidth,h=pp.offsetHeight;let x=m.right+4;if(x+w>innerWidth-4)x=Math.max(4,m.left-w-4);pp.style.left=x+'px';pp.style.top=Math.max(4,Math.min(m.top,innerHeight-h-4))+'px'}
function openPP(i,snapped){PP.i=i;PP.cur=curPal()[i];PP.hsv=rgb2hsv(...rgb(PP.cur));PP.started=!!snapped;pp.hidden=false;ppSync();ppPlace()}
const ppPick=e=>{const r=psv.getBoundingClientRect();PP.hsv[1]=clamp((e.clientX-r.left)/r.width,0,1);PP.hsv[2]=1-clamp((e.clientY-r.top)/r.height,0,1);ppApply(hex(hsv2rgb(...PP.hsv)));ppSync()};
psv.onpointerdown=e=>{psv.setPointerCapture(e.pointerId);ppPick(e);psv.onpointermove=ppPick};psv.onpointerup=()=>psv.onpointermove=null;
$('#phue').oninput=e=>{PP.hsv[0]=+e.target.value;ppApply(hex(hsv2rgb(...PP.hsv)));ppSync()};
$('#phx').onchange=e=>{const v=e.target.value.trim().toLowerCase();if(/^#[0-9a-f]{6}$/.test(v)){PP.hsv=rgb2hsv(...rgb(v));ppApply(v)}ppSync()};
pp.onclick=e=>{const b=e.target.closest('[data-p]');if(!b||b.disabled)return;commitFloat();snap();if(b.dataset.p=='dup'){curPal().splice(PP.i+1,0,PP.cur);PP.i++;PP.started=0;palDone();ppSync()}else delCol(PP.i)};
addEventListener('keydown',e=>{if(e.key=='Escape'){pp.hidden=true;$('#lm').hidden=true}});
function addCol(){const P=curPal(),l=S.doc.layers.find(l=>l.id==S.lmid);if(!l||P.length>=PMAX)return;commitFloat();snap();P.push('#8b8d98');l.color='#8b8d98';change();renderPal();openPP(P.length-1,1);renderPal()}
/* drag a color to reorder it, or onto the no-color button to delete it */
$('#lm .cl').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-i]');if(!b||e.button)return;const x0=e.clientX,y0=e.clientY;let on=0,tgt=null,del=0,after=0;
const clr=()=>$$('#lm .cl button').forEach(x=>x.classList.remove('dt','db','del'));
onDoc(ev=>{if(!on){if(Math.abs(ev.clientX-x0)+Math.abs(ev.clientY-y0)<5)return;on=1;b.classList.add('drag')}clr();tgt=null;del=0;const t=document.elementFromPoint(ev.clientX,ev.clientY),o=t&&t.closest('#lm .cl button');
if(o&&o!=b){if(o.dataset.col===''){del=1;o.classList.add('del')}else if(o.dataset.i!=null){tgt=o;const r=o.getBoundingClientRect();after=ev.clientX>r.left+r.width/2?1:0;o.classList.add(after?'db':'dt')}}},
()=>{clr();b.classList.remove('drag');if(!on)return;pp.hidden=true;S.lmdrag=1;setTimeout(()=>S.lmdrag=0);const P=curPal(),i=+b.dataset.i;
if(del){commitFloat();snap();delCol(i);return}
if(tgt){const j=+tgt.dataset.i,k=j+after-(i<j?1:0);if(k==i)return;snap();const[m]=P.splice(i,1);P.splice(k,0,m);palDone()}})});
/* layer options menu */
function openLM(id,r){S.lmid=id;const m=$('#lm'),cur=S.doc.layers.find(l=>l.id==id).color||'';pp.hidden=true;renderPal();$('[data-m=del]',m).disabled=S.doc.layers.length<2;$('[data-m=ras]',m).hidden=APP!='scene'||!['vector','video'].includes(S.doc.layers.find(l=>l.id==id).type);{const ly=S.doc.layers.find(l=>l.id==id),cm=ly.type=='camera';for(const k of['dup','dup0'])$(`[data-m=${k}]`,m).hidden=cm;$('[data-m=camsz]',m).hidden=!cm;$('[data-m=camedit]',m).hidden=!cm;$('[data-m=kfapply]',m).hidden=ly.type!='kf'}m.hidden=false;const w=m.offsetWidth,h=m.offsetHeight;let x=r.right+2,y=r.top-h;if(x+w>innerWidth-4)x=Math.max(4,r.left-w-2);if(y<4)y=Math.min(r.top,innerHeight-h-4);m.style.left=x+'px';m.style.top=Math.max(4,y)+'px'}
$('#lm').onclick=e=>{if(e.target.closest('[data-add]'))return addCol();const sw=e.target.closest('[data-col]');if(sw){if(S.lmdrag)return;const l=S.doc.layers.find(l=>l.id==S.lmid),v=sw.dataset.col;if((l.color||'')==v){if(v){const i=+sw.dataset.i;if(!pp.hidden&&PP.i==i)pp.hidden=true;else openPP(i);renderPal()}}else{pp.hidden=true;commitFloat();snap();for(const x of lyGroup(l))x.color=v;change();renderPal()}return}
const b=e.target.closest('[data-m]');if(!b||b.disabled)return;const id=S.lmid,m=b.dataset.m;$('#lm').hidden=true;pp.hidden=true;if(!S.lsel.has(id))S.lsel.clear();S.lid=id;if(m=='ren'){tl();const n=$(`.ctl[data-l="${id}"] .nm`);n&&startRename(n)}else if(m=='dup')dupLayer(1);else if(m=='dup0')dupLayer(0);else if(m=='ras')toRaster(id);else if(m=='camsz')camAsk(id);else if(m=='camedit')camEdit(id);else if(m=='kfapply')window.kfApply&&kfApply(id);else delLayer(id)};
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#lm,#pp,[data-a=more]')){$('#lm').hidden=true;pp.hidden=true}});
/* ---------- Color ---------- */
const hex=a=>'#'+a.map(x=>Math.max(0,Math.min(255,Math.round(+x)||0)).toString(16).padStart(2,'0')).join(''),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const hsv2rgb=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5),f(3),f(1)].map(x=>Math.round(x*255))};
const rgb2hsv=(r,g,b)=>{r/=255;g/=255;b/=255;const m=Math.max(r,g,b),d=m-Math.min(r,g,b);return[d?(m==r?((g-b)/d+6)%6:m==g?(b-r)/d+2:(r-g)/d+4)*60:0,m?d/m:0,m]};
const svc=$('#sv'),sx=svc.getContext('2d');
function drawSV(){const[h]=S.hsv;sx.fillStyle=`hsl(${h},100%,50%)`;sx.fillRect(0,0,180,110);let g=sx.createLinearGradient(0,0,180,0);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');sx.fillStyle=g;sx.fillRect(0,0,180,110);g=sx.createLinearGradient(0,0,0,110);g.addColorStop(0,'#0000');g.addColorStop(1,'#000');sx.fillStyle=g;sx.fillRect(0,0,180,110);
sx.strokeStyle='#fff';sx.beginPath();sx.arc(S.hsv[1]*180,(1-S.hsv[2])*110,4,0,7);sx.stroke()}
/* S.pt: which colour the colour panel edits. The top toolbar has two overlapping squares: the front one is the stroke colour in use (S.color), the back one the spare (S.color2, 'bg'); the Fill square in the Stroke & Fill panel opens the panel for the fill only. 'st' = the drawing / stroke colour (S.color), 'fl' = the fill colour in the Stroke & Fill panel (takure-animate.html sets fillOk / fillSet). quiet = only show c in the picker */
function swUI(){for(const[id,c]of[['#sw',S.color],['#sw2',S.color2]]){const e=$(id);if(e)e.style.background=`color-mix(in srgb,${c} ${Math.round(40+S.a*60)}%,var(--p))`}}
function setColor(c,fromHSV,quiet){const fl=!quiet&&S.pt=='fl'&&window.fillOk&&fillOk(),bg=!quiet&&S.pt=='bg',was=S.color;if(bg){S.color2=c;window.boilUI&&boilUI()}else if(!fl&&!quiet)S.color=c;if(!fromHSV)S.hsv=rgb2hsv(...rgb(c));const r=rgb(c);$('#hx').value=c;$('#cr').value=r[0];$('#cg').value=r[1];$('#cb').value=r[2];$('#hue').value=S.hsv[0];$('#ca').value=S.a;swUI();drawSV();if(fl)fillSet(c);else if(!quiet&&!bg&&c!=was&&window.vecApply){vecApply();window.boilUI&&boilUI()}}
function recent(){const c=$('#hx').value;S.recent=[c,...S.recent.filter(x=>x!=c)].slice(0,8);$('#rc').innerHTML=S.recent.map(c=>`<b style="background:${c}" data-c="${c}"></b>`).join('')}
$('#pal').innerHTML=['#111111','#ffffff','#e5484d','#f76b15','#f5d90a','#30a46c','#0091ff','#8e4ec6','#8b8d98','#ad7f58'].map(c=>`<b style="background:${c}" data-c="${c}"></b>`).join('');
$('#cp').onclick=e=>{if(e.target.dataset.c)setColor(e.target.dataset.c)};
const pickSV=e=>{const r=svc.getBoundingClientRect();S.hsv[1]=clamp((e.clientX-r.left)/r.width,0,1);S.hsv[2]=1-clamp((e.clientY-r.top)/r.height,0,1);setColor(hex(hsv2rgb(...S.hsv)),1)};
svc.onpointerdown=e=>{svc.setPointerCapture(e.pointerId);pickSV(e);svc.onpointermove=pickSV};svc.onpointerup=()=>{svc.onpointermove=null;recent()};
$('#hue').oninput=e=>{S.hsv[0]=+e.target.value;setColor(hex(hsv2rgb(...S.hsv)),1)};
$('#hx').onchange=e=>{let v=e.target.value.trim().replace(/^#?/,'#');if(/^#[0-9a-f]{3}$/i.test(v))v='#'+[...v.slice(1)].map(x=>x+x).join('');if(/^#[0-9a-f]{6}$/i.test(v)){setColor(v.toLowerCase());recent()}else e.target.value=e.target.dataset.o||S.color};$('#hx').onfocus=e=>e.target.dataset.o=e.target.value;
['cr','cg','cb'].forEach(id=>$('#'+id).onchange=()=>{setColor(hex(['cr','cg','cb'].map(i=>clamp(+$('#'+i).value||0,0,255))));recent()});
$('#ca').oninput=e=>{S.a=+e.target.value;setColor($('#hx').value,1)};
/* ---------- Settings ---------- */
function setTab(n){$$('#ds [data-s]').forEach(b=>b.classList.toggle('on',b.dataset.s==n));$$('#ds [data-p]').forEach(p=>p.hidden=p.dataset.p!=n)}
function openSettings(){const mv=!S.doc&&MV.on&&!!MV.d,d=S.doc||(mv?MV.d:null);$('#s_w').value=d?d.w:'';$('#s_h').value=d?d.h:'';if(d&&d.bg)BGL=d.bg;$('#s_bgc').value=BGL;$('#s_bgt').checked=!!d&&!!d.bg;$('#s_bgt').disabled=!d||mv;$('#s_bgc').disabled=!d||!d.bg;
for(const id of ['s_fps','s_bl','s_w','s_h'])$('#'+id).disabled=!d;$('#s_bl').disabled=!d||mv;$('#s_w').disabled=$('#s_h').disabled=!d||mv;$('#s_fps').value=d?d.fps:'';$('#s_bl').value=d&&!mv?d.bl:'';$('#s_as').textContent=Store.fs?'On':'On, in this browser';$('#s_st').textContent=Store.fs?'File: '+(d?Store.path(d.id):'')+' (each project keeps its own path)':'Kept in this browser. Clearing its data erases them, so use Save to download copies';$('#s_out').value=OUT;$('#s_px').checked=PXA;$('#s_cen').checked=CEN;$('#s_loop').checked=mv?!!MV.loop:!!S.loop;$('#s_pq').value=String(PQ);for(const e of[$('#s_pq').closest('label'),$('#s_tlb').closest('label')])e.hidden=mv;$('#s_cs').value=S.cs||0;$('#s_ct').value=S.ct||'sys';$('#s_cl').value=S.clead??24;$('#s_clv').textContent=(S.clead??24)+' ms';$('#s_oo').value=S.on.o;$('#s_ocb').value=S.on.cb;$('#s_oca').value=S.on.ca;$('#s_ofd').checked=!!S.on.fade;for(const k of ['f','g'])$('#sx_'+k).disabled=!d;$('#sx_s').disabled=!d||$('#sx_f').value=='takure';$('#sx_p').textContent=d?'':'No project open';xCam('sx_',S.doc);{const f=$('#sx_f');[...f.options].forEach(o=>{o.hidden=o.disabled=mv&&o.value=='gif'});if(f.selectedOptions[0]&&f.selectedOptions[0].disabled){f.value='takure';$('#sx_s').disabled=true}}$$('#ds nav [data-s="Cursor"],#ds nav [data-s="Onion skin"]').forEach(b=>b.hidden=mv||APP=='movie');scCancel();scRender();setTab('General');xPh('sx_',(S.doc||MV.d||{}).name);$('#ds').showModal()}
const relay=(id,ev,v)=>{const el=$('#'+id);el.value=v;el.dispatchEvent(new Event(ev))};
$('#ds nav').onclick=e=>{if(e.target.dataset.s)setTab(e.target.dataset.s)};$('#s_x').onclick=()=>$('#ds').close();
$('#s_w').onchange=$('#s_h').onchange=()=>{if(!S.doc)return;setCanvasSize($('#s_w').value,$('#s_h').value);$('#s_w').value=S.doc.w;$('#s_h').value=S.doc.h};/* a real link click opens in a new tab on every browser and in installed (home screen) copies; window.open with features is blocked or ignored on iPad Safari */const openUrl=u=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove()};$('#s_man').onclick=()=>openUrl('https://evitto.github.io/Takure/manual/');$('#s_don').onclick=()=>openUrl('https://ko-fi.com/voidclaw_');$('#s_bgc').oninput=e=>setBg(e.target.value,1);$('#s_bgc').onchange=()=>{S.bgs=0};$('#s_bgt').onchange=e=>{S.bgs=0;setBg(e.target.checked?BGL:'');$('#s_bgc').disabled=!e.target.checked;$('#s_bgc').value=BGL};$('#s_bl').onchange=e=>{setBleed(e.target.value);e.target.value=S.doc.bl};$('#s_out').oninput=e=>{OUT=OUTSET=e.target.value;outBg();try{localStorage.setItem('takure.outside',OUT)}catch(x){}};$('#s_cen').onchange=e=>{CEN=e.target.checked;try{localStorage.setItem('takure.center',CEN?'1':'0')}catch(x){}overlay();if(MV.on)mvApply()};$('#s_px').onchange=e=>{PXA=e.target.checked;try{localStorage.setItem('takure.pixels',PXA?'1':'0')}catch(x){}if(S.doc)view();else if(MV.on)mvApply()};$('#s_thp').append(TKTheme.ui('theme'));$('#s_uis').append(TKTheme.ui('size'));addEventListener('tkthemechange',()=>{applyTheme();$('#s_out').value=OUT});$('#s_loop').onchange=()=>{if(!S.doc&&MV.on){MV.loop=!MV.loop;mvBtn()}else act('loop')};$('#s_cs').onchange=e=>curSet(+e.target.value);$('#s_ct').onchange=e=>curType(e.target.value);$('#s_cl').oninput=e=>curLead(+e.target.value);
$('#s_fps').onchange=e=>{if(!S.doc&&MV.on){const d=MV.d;d.fps=clamp(+e.target.value||24,1,60);d.mod=Date.now();clearTimeout(MV.st);MV.st=setTimeout(mvSave,900);mvUI();e.target.value=d.fps;return}relay('fps','change',e.target.value);e.target.value=S.doc.fps};
$('#s_oo').oninput=e=>{S.on.o=+e.target.value;onSave();render()};$('#s_ocb').oninput=e=>{S.on.cb=e.target.value;onSave();opRender();render()};$('#s_oca').oninput=e=>{S.on.ca=e.target.value;onSave();opRender();render()};$('#s_ofd').onchange=e=>{S.on.fade=e.target.checked?1:0;onSave();render()};
renderPal();
$('#hset').innerHTML=ic('set');$('#hset').onclick=openSettings;
/* ---------- Playback ---------- */
/* Settings > Timeline: with 2+ frames (or a cycle) selected, playback stays inside the selection. On by default */
let LSEL=true;try{LSEL=localStorage.getItem('takure.loopsel')!='0'}catch(e){}
$('#s_lsel').checked=LSEL;$('#s_lsel').onchange=e=>{LSEL=e.target.checked;try{localStorage.setItem('takure.loopsel',LSEL?'1':'0')}catch(x){}};
/* app frame rate (Settings > General, on by default): how many frames per second the whole app is actually getting, measured on the browser's own animation frames, so it drops whenever anything (playing, drawing, panning, a heavy project) keeps the page busy. Always visible while on, bottom right of the canvas (the pressed-keys chips move up to make room). Green 50+, amber 30+, red below */
let FPSM=true;try{FPSM=localStorage.getItem('takure.fps2')!='0'}catch(e){}
/* touch Shift / Alt (like Procreate): while one finger or the pen drags a scale handle, one more finger on the canvas = Shift (proportional), two more = Shift + Alt (proportional, from the centre). touchNav counts those fingers into TMOD; every handler reads e.shiftKey / e.altKey, which read true on mouse and pointer events while TMOD says so. TMOD.sc = a scale handle is being dragged (set by the drags that scale) */
const TMOD={shift:0,alt:0,sc:0};
for(const k of['shift','alt']){const d=Object.getOwnPropertyDescriptor(MouseEvent.prototype,k+'Key');if(d&&d.get)Object.defineProperty(MouseEvent.prototype,k+'Key',{configurable:true,get(){return d.get.call(this)||!!TMOD[k]}})}
const tmScaling=()=>!!(TMOD.sc||(S.xg&&(S.xg.t=='c'||S.xg.t=='e')));
const fpsE=document.createElement('div');fpsE.id='fpsm';fpsE.hidden=true;fpsE.title='Frames per second the app is getting';(APP=='movie'?$('#mvs'):$('#stage')).appendChild(fpsE);
let FPSR=0;
const fpsShow=on=>{fpsE.hidden=!on;document.body.classList.toggle('fpson',!!on)},
fpsLoop=()=>{let n=0,t0=0;const f=t=>{if(!FPSM)return;FPSR=requestAnimationFrame(f);if(!t0){t0=t;return}n++;if(t-t0<500)return;const r=n*1000/(t-t0);n=0;t0=t;fpsE.className=r>=50?'ok':r>=30?'mid':'bad';fpsE.textContent=Math.round(r)+' fps'+(RS<1?' · '+Math.round(RS*100)+'%':'')/* the playback quality in use, so it is visible that the setting is applied */};cancelAnimationFrame(FPSR);FPSR=requestAnimationFrame(f)},
fpsSet=on=>{FPSM=on;if(on){fpsE.textContent='… fps';fpsE.className='ok';fpsShow(1);fpsLoop()}else{cancelAnimationFrame(FPSR);fpsShow(0)}};
document.addEventListener('visibilitychange',()=>{if(FPSM&&!document.hidden)fpsLoop()});
$('#s_fpsm').checked=FPSM;$('#s_fpsm').onchange=e=>{fpsSet(e.target.checked);try{localStorage.setItem('takure.fps2',FPSM?'1':'0')}catch(x){}};if(FPSM)fpsSet(1);
/* first and last frame to play */
function playRange(){const g=LSEL?selected():[];if(g.length>1||(g[0]&&g[0].c.cy)){const[a,b]=span(S.csel);return[a,b-1]}return[S.doc.start,S.doc.end]}
function play(){if(S.play){S.play=0;CAMT=null;bmFree();audioStop();cancelAnimationFrame(S.raf);rsApply();syncWork();render();tl();return ui()}cyDone();commitFloat();const[a,b]=playRange();if(S.cur<a||S.cur>b||(!S.loop&&S.cur==b)){S.cur=a;render();head(1)}S.play=1;if(rsApply())render();S.per=(b-a+1)*1000/S.doc.fps+400;S.wd=new Set();VFULL=0;WOK=!S.doc.layers.some(l=>l.vis&&l.type=='video');let last=performance.now(),acc=0,pt=last,ct=0,cg=CAMGAP;/* buffering: decode half a second of frames ahead of the playhead (wrapping when looping); playback and sound start once all frames are ready (12 s at most; pressing Play again cancels) */
const LAn=Math.max(4,Math.ceil(S.doc.fps/2)),wrap=n=>n>b?(S.loop?a+(n-a)%(b-a+1):-1):n,ahead=ms=>{let q=0;for(let k=0;k<=b-a&&q<LAn*2;k++){const n=wrap(S.cur+k);if(n<0)break;if(S.wd.has(n))continue;q++;for(const x of rasterSrcs(n)){img(x);bmLoad(x)}}if(ms){const dl=performance.now()+ms;for(let k=0;k<=b-a;k++){const n=wrap(S.cur+k);if(n<0)break;if(S.wd.has(n))continue;if(performance.now()>dl||!warmFrame(n))break}}},ready=()=>S.wd.size>=b-a+1;
const step=t=>{if(!S.play)return;ahead(0);acc+=t-last;last=t;const ms=1000/S.doc.fps,dt=t-pt;pt=t;/* the camera moves between two frames too, but each of those repaints draws every layer through the transform: no more often than CAMGAP, and when the screen already misses its beat (dt > 25 ms) the gap grows towards a whole frame, shrinking back 5% a tick once it keeps up */cg=dt>25?Math.min(ms,cg*1.25):Math.max(CAMGAP,cg*.95);if(acc>=ms){const k=Math.floor(acc/ms);acc-=k*ms;let n=S.cur+k;if(n>b){if(S.loop){n=a+(n-a)%(b-a+1);audioGo(n,null,null,null,1)}else{S.cur=b;render();head(1);return play()}}S.cur=n;CAMT=S.cur+acc/ms;render();head(1);ct=t}else if(t-ct>=cg&&(camRun()||kfRun())){CAMT=S.cur+acc/ms;render();ct=t}if(performance.now()-t<ms*.3)ahead(ms*.5);S.raf=requestAnimationFrame(step)};let sh=-1e9;const t0=performance.now(),wait=t=>{if(!S.play)return;ahead(12);if(t-t0>400&&t-sh>250){sh=t;note('Buffering '+S.wd.size+' / '+(b-a+1),600)}if(ready()||t-t0>12000){audioGo(S.cur,null,null,null,1);last=pt=performance.now();acc=0;S.raf=requestAnimationFrame(step)}else S.raf=requestAnimationFrame(wait)};S.raf=requestAnimationFrame(wait);ui()}
/* what is under p: a handle, the body (move), or the ring just outside a corner (rotate) */
function xfHit(p,Q,Z){Z=Z||S.z;if(xfOwn(Q)&&S.xf&&!S.xf.on){const c=xfPvPt(Q||S.xf.q,Q);if(Math.hypot(c[0]-p.x,c[1]-p.y)<=9/(Z||S.z))return{k:'pv'}}const hs=xfHandles(Q,Z),r=11/Z,H=[hs[8],...hs.slice(0,8)].find(h=>Math.hypot(h.p[0]-p.x,h.p[1]-p.y)<=r);if(H)return{k:H.t=='rot'?'rot':'h',H};
const q=Q||S.xf.q;cx.beginPath();q.forEach((a,i)=>i?cx.lineTo(a[0],a[1]):cx.moveTo(a[0],a[1]));cx.closePath();if(cx.isPointInPath(p.x,p.y))return{k:'mv'};
if(q.some(a=>Math.hypot(a[0]-p.x,a[1]-p.y)<=34/Z))return{k:'rot',H:{t:'rot',c:hs[8].c}};return null}
const ROTCUR=`url("data:image/svg+xml,${encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke-linecap='round' stroke-linejoin='round'><path d='M20 12a8 8 0 11-2.5-5.8M20 4v5h-5' stroke='#fff' stroke-width='4.5'/><path d='M20 12a8 8 0 11-2.5-5.8M20 4v5h-5' stroke='#000' stroke-width='2'/></svg>")}") 12 12, crosshair`;
/* TRANSFORM BOX RULE (see docs/Takure.md): everything that can be moved / scaled / rotated on a canvas uses xfHandles (where the
   handles are), drawXf (how they look), xfHit (what is under the pointer) and xfCursor (which cursor). No tool draws its own */
const xfCursor=h=>!h?'':h.k=='rot'?ROTCUR:h.k=='mv'?'move':h.k=='pv'?'crosshair':'pointer';
const xfCur=(p,Q,Z)=>xfCursor(xfHit(p,Q,Z));
/* the transform pivot (issue #141): S.xf.pv=[u,v] is its place in the box (bilinear, default centre [.5,.5]) so it follows every move / scale / rotation of the box; only the Transform tool's own box (S.xf.q) has one */
const xfOwn=Q=>!Q||(S.xf&&Q===S.xf.q);
function xfPt(q,u,v){return[0,1].map(k=>(1-v)*((1-u)*q[0][k]+u*q[1][k])+v*((1-u)*q[3][k]+u*q[2][k]))}
function xfUV(q,p){let u=.5,v=.5;for(let i=0;i<12;i++){const f=xfPt(q,u,v),r=[p[0]-f[0],p[1]-f[1]],du=[0,1].map(k=>(1-v)*(q[1][k]-q[0][k])+v*(q[2][k]-q[3][k])),dv=[0,1].map(k=>(1-u)*(q[3][k]-q[0][k])+u*(q[2][k]-q[1][k])),det=du[0]*dv[1]-du[1]*dv[0];if(Math.abs(det)<1e-9)break;u+=(r[0]*dv[1]-r[1]*dv[0])/det;v+=(du[0]*r[1]-du[1]*r[0])/det}return[clamp(u,-2,3),clamp(v,-2,3)]}
const xfPvPt=(q,Q)=>xfPt(q,...(xfOwn(Q)&&S.xf&&S.xf.pv||[.5,.5]));
function xfHandles(Q,Z){Z=Z||S.z;const q=Q||S.xf.q,m=j=>[(q[j][0]+q[(j+1)%4][0])/2,(q[j][1]+q[(j+1)%4][1])/2],c=xfPvPt(q,Q),m0=m(0);let nx=q[1][1]-q[0][1],ny=q[0][0]-q[1][0];const nl=Math.hypot(nx,ny)||1;nx/=nl;ny/=nl;if((m0[0]-c[0])*nx+(m0[1]-c[1])*ny<0){nx=-nx;ny=-ny}const d=26/Z;
return[...q.map((p,i)=>({t:'c',i,p})),...[0,1,2,3].map(j=>({t:'e',i:j,p:m(j)})),{t:'rot',p:[m0[0]+nx*d,m0[1]+ny*d],c}]}
function drawXf(cx,Q,Z){Z=Z||S.z;const q=Q||S.xf.q,r=5/Z;cx.save();cx.setLineDash([]);cx.lineWidth=1.5/Z;cx.strokeStyle='#4af';cx.fillStyle='#fff';cx.beginPath();q.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.stroke();
const hs=xfHandles(q,Z),m0=hs[4].p,rt=hs[8];cx.beginPath();cx.moveTo(m0[0],m0[1]);cx.lineTo(rt.p[0],rt.p[1]);cx.stroke();for(const h of hs){cx.beginPath();h.t=='rot'?cx.arc(h.p[0],h.p[1],r,0,7):cx.rect(h.p[0]-r,h.p[1]-r,2*r,2*r);cx.fill();cx.stroke()}
if(xfOwn(Q)&&S.xf&&!S.xf.on){const c=hs[8].c,R=6.5/Z;cx.beginPath();cx.arc(c[0],c[1],R,0,7);cx.moveTo(c[0]-R*1.7,c[1]);cx.lineTo(c[0]+R*1.7,c[1]);cx.moveTo(c[0],c[1]-R*1.7);cx.lineTo(c[0],c[1]+R*1.7);cx.lineWidth=3.5/Z;cx.strokeStyle='#fff';cx.stroke();cx.lineWidth=1.5/Z;cx.strokeStyle='#000';cx.stroke()}cx.restore()}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1],mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],slv=(a,b,d)=>{const det=a[0]*b[1]-a[1]*b[0]||1e-9;return[(d[0]*b[1]-d[1]*b[0])/det,(a[0]*d[1]-a[1]*d[0])/det]};
function scaleC(q,i,p,prop,ctr){const k=(i+2)%4,a=sub(q[(k+1)%4],q[k]),b=sub(q[(k+3)%4],q[k]),A=ctr?(ctr.length?ctr:mid(q[0],q[2])):q[k],co=slv(a,b,sub(q[i],A)),cn=slv(a,b,sub(p,A));let sx=cn[0]/co[0],sy=cn[1]/co[1];if(!isFinite(sx))sx=1;if(!isFinite(sy))sy=1;if(prop)sx=sy=(sx+sy)/2;
return q.map(P=>{const c=slv(a,b,sub(P,A));return[A[0]+a[0]*c[0]*sx+b[0]*c[1]*sy,A[1]+a[1]*c[0]*sx+b[1]*c[1]*sy]})}
function scaleE(q,j,p,prop,ctr){const mo=ctr?(ctr.length?ctr:mid(q[0],q[2])):mid(q[(j+2)%4],q[(j+3)%4]),w=sub(mid(q[j],q[(j+1)%4]),mo),ww=dot(w,w)||1e-9,s=dot(sub(p,mo),w)/ww;return q.map(P=>{const d=sub(P,mo);if(prop)return[mo[0]+d[0]*s,mo[1]+d[1]*s];const t=dot(d,w)/ww;return[P[0]+w[0]*(s-1)*t,P[1]+w[1]*(s-1)*t]})}
function shear(q,j,dx,dy){const j2=(j+1)%4,d=sub(q[j2],q[j]),l=Math.hypot(d[0],d[1])||1,u=[d[0]/l,d[1]/l],t=dx*u[0]+dy*u[1];return q.map((P,i)=>i==j||i==j2?[P[0]+u[0]*t,P[1]+u[1]*t]:P)}
/* video transform panel: px/py (pixels), rot (deg), sc (1 = 100%), fh / fv (flips) stored on each video clip */
function vxPaint(c,v,cx,cy,w,h,k,kx,ky){c.save();c.translate(cx+(k.px||0)*kx,cy+(k.py||0)*ky);if(k.rot)c.rotate(k.rot*Math.PI/180);const z=k.sc||1;c.scale(z*(k.fh?-1:1),z*(k.sy||1)*(k.fv?-1:1));c.drawImage(v,-w/2,-h/2,w,h);c.restore()}
I.vxr='M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8M3 3v5h5';
I.vxl='M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1';
const VX={f:['px','py','sc','sy','skx','sky','rot','op'],mk(host,get,push,done){const p=document.createElement('div');p.className='vxp';p.hidden=true;p.innerHTML='<label>X<input type="number" step="1" data-k="px"></label><label>Y<input type="number" step="1" data-k="py"></label><label>Scale<span class="kfx"> X</span> %<input type="number" step="1" min="1" data-k="sc"></label><button data-k="lk" class="kfo on" title="Keep the proportion of X and Y scale">'+ic('vxl')+'</button><label class="kfo">Scale Y %<input type="number" step="1" min="1" data-k="sy"></label><label class="kfo">Skew X °<input type="number" step="1" min="-80" max="80" data-k="skx"></label><label class="kfo">Skew Y °<input type="number" step="1" min="-80" max="80" data-k="sky"></label><label>Rotate °<input type="number" step="1" data-k="rot"></label><label class="kfo">Opacity %<input type="number" step="1" min="0" max="100" data-k="op"></label>'+[['fh','Flip horizontal'],['fv','Flip vertical'],['reset','Reset transform']].map(([k,t])=>`<button data-k="${k}" title="${t}">${ic(k=='reset'?'vxr':k)}</button>`).join('');
host.appendChild(p);p.addEventListener('pointerdown',e=>e.stopPropagation());p.addEventListener('dblclick',e=>e.stopPropagation());
/* top left of the view; moved below any open tool panel (brush panel) so they never overlap */
p.pos=()=>{const h=host.getBoundingClientRect();let t=8;for(const el of $$('#sub,#bp')){if(el.hidden||getComputedStyle(el).visibility=='hidden')continue;const r=el.getBoundingClientRect();if(r.width&&r.right>h.left&&r.left<h.right&&r.bottom>h.top&&r.top<h.bottom)t=Math.max(t,r.bottom-h.top+8)}p.style.top=t+'px'};
let pushed=0,tgt=null;
p.addEventListener('input',e=>{const i=e.target,k=i.dataset.k;if(!k||i.value==='')return;let v=+i.value;if(!isFinite(v))return;if(k=='sc'||k=='sy')v=Math.max(1,v)/100;if(k=='op')v=Math.min(100,Math.max(0,v))/100;if(k=='skx'||k=='sky')v=Math.min(80,Math.max(-80,v));const cs=get();if(!cs.length)return;if(!pushed||tgt!==cs[0]){pushed=1;tgt=cs[0];push()}const kf=p.classList.contains('kf'),ln=p.lk!==false;
for(const c of cs){const z=c.sc||1,y=z*(c.sy||1);/* kf: X scale is sc, Y scale is sc*sy; linked keeps the proportion, unlinked changes one axis only */if(kf&&k=='sc'&&!ln){c.sc=v;c.sy=y/v}else if(kf&&k=='sy'){if(ln)c.sc=z*v/y;else c.sy=v/z}else c[k]=v;if(c.sy!=null&&Math.abs(c.sy-1)<1e-4)delete c.sy;if(!c.skx)delete c.skx;if(!c.sky)delete c.sky}p.sg=null;done(0);p.upd()});
p.addEventListener('change',e=>{if(pushed){pushed=0;done(1)}});
p.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k,cs=get();if(k=='lk'){p.lk=p.lk===false;b.classList.toggle('on',p.lk!==false);return}if(!cs.length)return;pushed=0;push();if(k=='reset')for(const c of cs){delete c.px;delete c.py;delete c.rot;delete c.sc;delete c.sy;delete c.skx;delete c.sky;delete c.fh;delete c.fv}else{const on=!cs[0][k];for(const c of cs)c[k]=on?1:0}p.sg=null;done(1)});
p.upd=()=>{const cs=get();p.hidden=!cs.length;if(!cs.length)return;p.classList.toggle('cam',!!(window.camItem&&camItem()));p.classList.toggle('kf',!!(window.camItem&&camItem()&&L().type=='kf'));p.pos();const sg=cs.map(c=>VX.f.map(k=>c[k]||0).join()+(c.fh?1:0)+(c.fv?1:0)).join('|');if(p.sg==sg)return;p.sg=sg;for(const i of p.querySelectorAll('input')){if(i===document.activeElement)continue;const k=i.dataset.k,def=k=='sc'||k=='op'?1:0,vs=cs.map(c=>k=='sy'?(c.sc||1)*(c.sy||1):c[k]==null?def:c[k]),m=vs.every(v=>Math.abs(v-vs[0])<1e-9);i.value=m?Math.round((k=='sc'||k=='sy'||k=='op'?vs[0]*100:vs[0])*10)/10:'';i.placeholder=m?'':'—'}for(const k of['fh','fv'])p.querySelector(`[data-k=${k}]`).classList.toggle('on',cs.every(c=>c[k]))};return p}};
const VXS=VX.mk($('#stage'),()=>{const d=S.doc;if(!d)return[];const cm=camItem();if(cm)return[cm.c];const o=[];for(const l of d.layers)if(l.type=='video'&&!l.locked&&l.aclips)for(const c of l.aclips)if(S.asel.has(c.id))o.push(c);return o},()=>{snap();camEnsure()},k=>{render();if(k)change()});
/* on-canvas transform rectangle for selected videos (same handles as the Transform tool): drag body = move, corners / edges = scale (Shift = proportional), ring outside a corner / top handle = rotate. One clip: its own rectangle (scale x / y: sc, sy); several: one bounding rectangle, proportional only */
function vxDims(d,c){const a=(d.aud&&d.aud[c.src])||{},vw=a.w||d.w,vh=a.h||d.h,s=Math.min(d.w/vw,d.h/vh);return[vw*s,vh*s]}
function vxQ(c,w,h,ox,oy){const z=c.sc||1,hw=w*z/2,hh=h*z*(c.sy||1)/2,r=(c.rot||0)*Math.PI/180,co=Math.cos(r),si=Math.sin(r),cx=ox+(c.px||0),cy=oy+(c.py||0);const tx=Math.tan((c.skx||0)*Math.PI/180),ty=Math.tan((c.sky||0)*Math.PI/180);return[[-hw,-hh],[hw,-hh],[hw,hh],[-hw,hh]].map(([x,y])=>{const u=x+tx*y,v=y+ty*x;return[cx+u*co-v*si,cy+u*si+v*co]})}
function vxGroup(it){if(!it.length)return null;if(it.length==1)return it[0].q;const X=it.flatMap(i=>i.q.map(p=>p[0])),Y=it.flatMap(i=>i.q.map(p=>p[1])),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y);return[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]}
/* the camera key under the playhead, edited with the same box and panel as a video clip (the box is the camera frame). On a frame between two keys the box shows the pose in between; the first change there makes it a key (camEnsure, from push) */
function camItem(){const d=S.doc,l=d&&L();if(!isKL(l)||l.locked||!l.vis||S.play)return null;const T=camNow(),q=camAt(l,T);let k;if(q)k=q.cam;else{if(!S.cpose||S.cpose.t!=T||S.cpose.d!==d)S.cpose={t:T,d,c:poseOf(l,camOf(d,T,l)||CAM0)};k=S.cpose.c}const[cw,ch]=camSize(d,l);return{c:k,w:cw,h:ch,q:vxQ(k,cw,ch,CW()/2,CH()/2)}}
function camEnsure(){const l=L();if(!isKL(l)||!S.cpose||camAt(l,camNow()))return;const k={id:uid(),f:camKeyF(camNow()),cam:Object.assign(S.cpose.c,CAMNEW)};(l.keys||(l.keys=[])).push(k);S.ksel=new Set([k.id])}
/* a key on the camera row at frame T with the pose the camera has there; Delete removes the selected keys (or the one under the playhead) */
function camAdd(T){const l=L();if(l.locked)return note('Layer is locked');const o=l.keys.find(k=>Math.abs(k.f-T)<.02);if(o){S.ksel=new Set([o.id]);camGo(o.f);return note('There is already a key here')}snap();const k={id:uid(),f:camKeyF(T),cam:poseOf(l,camOf(S.doc,T,l)||CAM0)};Object.assign(k.cam,CAMNEW);l.keys.push(k);S.ksel=new Set([k.id]);S.cpose=null;S.cf=T;S.cur=Math.max(0,Math.round(T));change()}
/* key positions are in frames, like drawings, so changing the fps does not move them on the row: a position on the row (in frames, fractional) sticks to a whole frame only when within 5 px of it (Alt = never) */
const camSnap=(t,alt)=>{t=Math.max(-.5,t);const r=Math.round(t);return!alt&&Math.abs(t-r)*S.cw<5?r:t},camKeyF=fr=>Math.round(fr*1000)/1000
function camDel(){const l=L();if(l.locked)return note('Layer is locked');let ids=new Set([...S.ksel].filter(id=>l.keys.some(k=>k.id==id)));if(!ids.size){const o=camAt(l,camNow());if(o)ids=new Set([o.id])}if(!ids.size)return;snap();l.keys=l.keys.filter(k=>!ids.has(k.id));S.ksel=new Set();S.cpose=null;change()}
/* camera size: asked when the camera layer is made (default the canvas size) and from the layer's three dots menu; the camera frame at scale 100% is this size, and what it sees is fitted into the picture frame */
/* Edit camera (issue #99): a floating window with the depth scale FOV and the depth of each layer inside the camera layer, in timeline order. It opens at the centre of the canvas, is dragged by its title and never leaves the window; it sits above the other floating panels */
let CEP=null;const cepU=()=>+getComputedStyle(document.documentElement).getPropertyValue('--ui')||1;
function cepCam(){const d=S.doc;return d&&CEP&&d.layers.find(x=>x.id==CEP)}
function cepKeep(){const P=$('#cep');if(P.hidden)return;const u=cepU(),lim=P._lim==null?4:P._lim;let bot=innerHeight;if(!P._free){const sb=($('#stage')||document.body).getBoundingClientRect().bottom;if(sb-lim>=120)bot=sb}/* opens inside the canvas area (it scrolls); once dragged it may use the whole window */P.style.maxHeight=Math.max(80,(bot-lim-4)/u)+'px';const w=P.offsetWidth*u,h=P.offsetHeight*u;P.style.left=clamp(P._x==null?0:P._x,4,Math.max(4,innerWidth-w-4))+'px';P.style.top=clamp(P._y==null?0:P._y,lim,Math.max(lim,bot-h-4))+'px'}
function camEdit(id){const P=$('#cep');CEP=id;P._lim=null;P._free=0;P.hidden=false;cepRender();const u=cepU(),r=($('#stage')||document.body).getBoundingClientRect();P._x=r.left+r.width/2-P.offsetWidth*u/2;P._y=r.top+r.height/2-P.offsetHeight*u/2;cepAvoid(1);requestAnimationFrame(()=>requestAnimationFrame(()=>cepAvoid()));cepKeep()}
/* the camera key bar (it appears once the camera layer is the current one) is not covered when the window opens; dragging the window ends this */function cepAvoid(first){const P=$('#cep');if(P.hidden||P._free)return;const u=cepU(),w=P.offsetWidth*u,h=P.offsetHeight*u;let y=P._y,x=P._x;for(const v of $$('.vxp')){if(v.offsetParent===null)continue;const q=v.getBoundingClientRect();if(x<q.right&&x+w>q.left&&y<q.bottom&&y+h>q.top){P._lim=y=q.bottom+8}}P._y=y;cepKeep()}
/* put member layer id above (after=0) or below (after=1) member to in the camera's list, in the stack: the blocks stay right under the camera layer */
function cepMove(id,to,after){const d=S.doc,c=cepCam();if(!c||id==to)return;const roots=d.layers.filter(x=>x.p==c.id).reverse(),a=roots.find(x=>x.id==id),b=roots.find(x=>x.id==to);if(!a||!b)return;const list=roots.filter(x=>x!==a);list.splice(list.indexOf(b)+(after?1:0),0,a);if(list.every((x,i)=>x===roots[i]))return;snap();const blk=new Set(),parts=[];for(const m of list.slice().reverse())for(const x of kfDesc(d,m)){blk.add(x);parts.push(x)}const rest=d.layers.filter(x=>!blk.has(x));rest.splice(rest.indexOf(c),0,...parts);d.layers=rest;change()}
function cepClose(){const P=$('#cep');P.hidden=true;CEP=null}
function cepRender(){const P=$('#cep'),c=cepCam();if(P.hidden)return;if(!c)return cepClose();const d=S.doc,F=camFov(c),mem=d.layers.filter(x=>x.p==c.id).reverse();$('#cep_fr').value=Math.min(3000,F);if(document.activeElement!==$('#cep_f'))$('#cep_f').value=F;$('#cep_v').value=S.cv||0;
const row=(l,cam)=>{const z=l.z||0,col=l.color||'';return`<div class="cpr${cam?' cam':''}" data-l="${l.id}"${col?` style="--lc:${col}"`:''}><span class="cpn" title="${escH(l.name)}">${cam?'<span class="cpg"></span>':`<span class="cpg" title="Drag to reorder" data-g>${ic('grip')}</span>`}<span>${escH(l.name)}</span></span>${cam?'<span class="cpd">camera</span><span></span>':`<span class="cpd"><div class="bx" data-b="z" role="button" title="Drag to change, tap to type" aria-label="Depth of ${escH(l.name)}" style="--f:${clamp((z+F*.9)/(3.9*F),0,1)*100}%"><span>${Math.round(z)}</span></div></span><label class="cpk"><input type="checkbox" data-keep${l.keep?' checked':''} aria-label="Keep size of ${escH(l.name)}"></label>`}</div>`};
$('#cep_l').innerHTML=row(c,1)+(mem.length?mem.map(l=>row(l)).join(''):'<div class="cpe">Drag layers into the camera layer, or select them before adding it. Each gets its own depth here.</div>')}
{const P=$('#cep'),set=(l,k,v)=>{if(l[k]===v||!v&&!l[k])return;l[k]=v},edit=(fn)=>{const c=cepCam();if(!c)return;snap();fn(c);change();cepRender()};
P.querySelector('.cpx').onclick=cepClose;
$('#cep_v').onchange=()=>{if(S.play)return cepRender();commitFloat();S.cv=+$('#cep_v').value;render();ui()};
const fov=v=>edit(c=>{c.fov=clamp(Math.round(+v)||CAMFOV,50,100000)});
$('#cep_fr').onchange=e=>fov(e.target.value);$('#cep_f').onchange=e=>fov(e.target.value);$('#cep_fr').oninput=e=>{$('#cep_f').value=e.target.value};
$('#cep_l').addEventListener('change',e=>{const r=e.target.closest('.cpr'),l=r&&S.doc.layers.find(x=>x.id==r.dataset.l);if(!l)return;if(e.target.matches('[data-keep]'))edit(()=>{l.keep=e.target.checked?1:0})});
/* the scrub box: drag up or down, the same as the boiling values */
let CD=null;$('#cep_l').addEventListener('pointerdown',e=>{const w=e.target.closest('.bx'),r=w&&w.closest('.cpr'),l=r&&S.doc.layers.find(x=>x.id==r.dataset.l);if(!l||e.button||e.target.tagName=='INPUT')return;e.preventDefault();w.setPointerCapture(e.pointerId);CD={w,l,id:e.pointerId,y:e.clientY,o:l.z||0,m:0}});
$('#cep_l').addEventListener('pointermove',e=>{if(!CD||e.pointerId!=CD.id)return;const F=camFov(cepCam()),dy=CD.y-e.clientY;if(!CD.m){if(Math.abs(dy)<4)return;CD.m=1;snap()}const a=Math.abs(dy),v=clamp(Math.round(CD.o+Math.sign(dy)*a*(F/250)*(1+a/80)),Math.round(-F*.9),100000);CD.l.z=v;CD.w.style.setProperty('--f',clamp((v+F*.9)/(3.9*F),0,1)*100+'%');$('span',CD.w).textContent=v;S.doc.mod=Date.now();render()});
/* tap (no drag): type the value, like the brush size box in the tool options */
function cepType(w,l){const c=cepCam(),F=camFov(c),i=document.createElement('input');i.type='number';i.min=Math.round(-F*.9);i.value=Math.round(l.z||0);w.textContent='';w.appendChild(i);i.focus();i.select();let done=0;const fin=ok=>{if(done)return;done=1;const v=parseFloat(i.value);if(ok&&isFinite(v)&&Math.round(v)!=Math.round(l.z||0)){snap();l.z=clamp(Math.round(v),Math.round(-F*.9),100000);change()}cepRender()};i.onkeydown=e=>{if(e.key=='Enter')fin(1);else if(e.key=='Escape')fin(0)};i.onblur=()=>fin(1)}
const cdEnd=e=>{if(!CD||e.pointerId!=CD.id)return;const{m,w,l}=CD;CD=null;if(m)change();else if(e.type=='pointerup')cepType(w,l)};$('#cep_l').addEventListener('pointerup',cdEnd);$('#cep_l').addEventListener('pointercancel',cdEnd);
/* the handle: drag a layer up or down the list to reorder it (what is inside a keyframe layer goes with it) */
let RD=null;const rdMark=(r,a)=>{$$('#cep_l .dt,#cep_l .db').forEach(x=>x.classList.remove('dt','db'));if(r)r.classList.add(a?'db':'dt')};
$('#cep_l').addEventListener('pointerdown',e=>{const g=e.target.closest('[data-g]'),r=g&&g.closest('.cpr');if(!r||e.button)return;e.preventDefault();g.setPointerCapture(e.pointerId);RD={id:e.pointerId,row:r,m:0,to:null,after:0};r.classList.add('drag')});
$('#cep_l').addEventListener('pointermove',e=>{if(!RD||e.pointerId!=RD.id)return;RD.m=1;const rs=$$('#cep_l .cpr:not(.cam)'),y=e.clientY;let to=null,after=0;for(const r of rs){const q=r.getBoundingClientRect();if(y<q.top+q.height/2){to=r;after=0;break}to=r;after=1}RD.to=to===RD.row?null:to;RD.after=after;rdMark(RD.to,after)});
const rdEnd=e=>{if(!RD||e.pointerId!=RD.id)return;const x=RD;RD=null;rdMark(null);x.row.classList.remove('drag');if(e.type=='pointerup'&&x.m&&x.to)cepMove(x.row.dataset.l,x.to.dataset.l,x.after)};$('#cep_l').addEventListener('pointerup',rdEnd);$('#cep_l').addEventListener('pointercancel',rdEnd);
/* drag by the title */
let DG=null;$('.cph',P).addEventListener('pointerdown',e=>{if(e.button||e.target.closest('button,label,input'))return;e.preventDefault();P._lim=null;P._free=1;$('.cph',P).setPointerCapture(e.pointerId);DG={id:e.pointerId,x:e.clientX,y:e.clientY,px:P._x,py:P._y}});
$('.cph',P).addEventListener('pointermove',e=>{if(!DG||e.pointerId!=DG.id)return;P._x=DG.px+e.clientX-DG.x;P._y=DG.py+e.clientY-DG.y;cepKeep();P._x=parseFloat(P.style.left);P._y=parseFloat(P.style.top);DG.px=P._x;DG.py=P._y;DG.x=e.clientX;DG.y=e.clientY});
$('.cph',P).addEventListener('pointerup',()=>{DG=null});$('.cph',P).addEventListener('pointercancel',()=>{DG=null});
addEventListener('resize',cepKeep);if(window.visualViewport)visualViewport.addEventListener('resize',cepKeep);if(window.ResizeObserver)new ResizeObserver(cepKeep).observe(P)}
function camAsk(id){const d=S.doc,l=id&&d.layers.find(x=>x.id==id),[w,h]=l?camSize(d,l):[d.w,d.h];S.dcs=id||null;$('#dcs_t').textContent=l?'Camera size':'New camera';$('#dcs_ok').textContent=l?'OK':'Create';$('#dcs_w').value=w;$('#dcs_h').value=h;$('#dcs').returnValue='';$('#dcs').showModal();$('#dcs_w').select()}
$('#dcs').addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.tagName=='INPUT'){e.preventDefault();$('#dcs').close('ok')}});
$('#dcs').addEventListener('close',()=>{if($('#dcs').returnValue!='ok')return;const w=clamp(Math.round(+$('#dcs_w').value)||S.doc.w,16,8192),h=clamp(Math.round(+$('#dcs_h').value)||S.doc.h,16,8192),l=S.dcs&&S.doc.layers.find(x=>x.id==S.dcs);if(!l)return addLayer('camera',null,[w,h]);if(w==camSize(S.doc,l)[0]&&h==camSize(S.doc,l)[1])return;snap();l.cw=w;l.ch=h;change()});
/* the camera's path over the canvas (while the camera layer is the current one): a curve through the key positions with handles on the smooth keys, a square anchor on each key, the first camera frame in blue and the last in red. Anchors can be clicked (go to that key) and dragged (move that key); handles can be dragged. Right-click an anchor for the interpolation */
function camOv(o,dpr,w,h){const d=S.doc,l=d&&L();if(!isKL(l)||!l.vis||S.play)return;const ks=camKeys(l);if(!ks.length)return;const[cw,ch]=camSize(d,l),ox=CW()/2,oy=CH()/2,z=S.z,H=camHan(ks);
o.save();o.setTransform(dpr,0,0,dpr,0,0);o.translate(w/2+S.px,h/2+S.py);o.rotate((S.rot||0)*Math.PI/180);o.scale(S.flip?-z:z,z);o.translate(-ox,-oy);o.lineJoin='round';
const ax=k=>ox+(k.cam.px||0),ay=k=>oy+(k.cam.py||0),stroke=(col,wd,dash)=>{o.setLineDash(dash?[6/z,4/z]:[]);o.lineWidth=(wd+1)/z;o.strokeStyle='rgba(0,0,0,.5)';o.stroke();o.lineWidth=wd/z;o.strokeStyle=col;o.stroke();o.setLineDash([])};
for(let i=0;i<ks.length-1;i++){const a=ks[i],b=ks[i+1];o.beginPath();o.moveTo(ax(a),ay(a));o.bezierCurveTo(ax(a)+H[i][0],ay(a)+H[i][1],ax(b)-H[i+1][0],ay(b)-H[i+1][1],ax(b),ay(b));stroke('#ffd24a',1)}
const box=(k,col)=>{o.beginPath();vxQ(k.cam,cw,ch,ox,oy).forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.closePath();stroke(col,1)};
box(ks[0],'#3b9cff');if(ks.length>1)box(ks[ks.length-1],'#ff4d4d');
ks.forEach((k,i)=>{for(const hd of camHandles(ks,i,H)){o.beginPath();o.moveTo(ax(k),ay(k));o.lineTo(hd.x,hd.y);o.lineWidth=1/z;o.strokeStyle='rgba(255,210,74,.8)';o.stroke();o.beginPath();o.arc(hd.x,hd.y,3.5/z,0,7);o.fillStyle='#fff';o.fill();o.lineWidth=1/z;o.strokeStyle='#000';o.stroke()}});
for(const k of ks){const x=ax(k),y=ay(k),on=camAt(l,camNow())===k.c,r=(on?5:4)/z;o.fillStyle=on?'#ffd24a':'#fff';o.strokeStyle='#000';o.lineWidth=1/z;o.beginPath();o.rect(x-r,y-r,2*r,2*r);o.fill();o.stroke()}o.restore()}
/* Stage view: the camera frame at the playhead, over the whole stage */
function camBox(o,dpr,w,h){const d=S.doc,k=camOf(d,camNow());if(!k)return;const z=S.z,ox=CW()/2,oy=CH()/2;o.save();o.setTransform(dpr,0,0,dpr,0,0);o.translate(w/2+S.px,h/2+S.py);o.rotate((S.rot||0)*Math.PI/180);o.scale(S.flip?-z:z,z);o.translate(-ox,-oy);o.lineJoin='round';o.beginPath();vxQ(k,k.cw,k.ch,ox,oy).forEach((q,i)=>i?o.lineTo(q[0],q[1]):o.moveTo(q[0],q[1]));o.closePath();o.lineWidth=3/z;o.strokeStyle='rgba(0,0,0,.55)';o.stroke();o.lineWidth=1.5/z;o.strokeStyle='#ffd24a';o.stroke();o.restore()}
/* handle dots of key i: only the ones the path uses (the first key has no in handle, the last no out handle), none on linear and hold keys */
function camHandles(ks,i,H){const k=ks[i],m=k.cam.m;if(m=='linear'||!k.cam.h||!(H[i][0]||H[i][1]))return[];const x=CW()/2+(k.cam.px||0),y=CH()/2+(k.cam.py||0),o=[];if(i<ks.length-1)o.push({x:x+H[i][0],y:y+H[i][1],k,p:'out'});if(i>0)o.push({x:x-H[i][0],y:y-H[i][1],k,p:'in'});return o}
function camHit(p){const l=L();if(!isKL(l)||l.locked||!l.vis||S.play)return null;const ks=camKeys(l),H=camHan(ks);let hit=null;for(let i=0;i<ks.length;i++)for(const hd of camHandles(ks,i,H))if(Math.hypot(p.x-hd.x,p.y-hd.y)<=8/S.z)hit=hd;if(hit)return hit;
for(const k of ks)if(Math.hypot(p.x-(CW()/2+(k.cam.px||0)),p.y-(CH()/2+(k.cam.py||0)))<=11/S.z)hit={k,p:'key'};return hit}
function camAnchorDown(e){if(e.button)return false;const hit=camHit(P(e));if(!hit)return false;e.preventDefault();stage.setPointerCapture(e.pointerId);const p=P(e),k=hit.k,px=k.cam.px||0,py=k.cam.py||0,ox=CW()/2,oy=CH()/2;let m=0;
const mv=ev=>{const q=P(ev);if(!m){if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<3)return;m=1;snap()}
if(hit.p=='key'){const[dx,dy]=axisLock(Math.round(q.x-p.x),Math.round(q.y-p.y),ev.shiftKey);k.cam.px=px+dx;k.cam.py=py+dy}else{const sg=hit.p=='out'?1:-1;k.cam.h=[Math.round(sg*(q.x-ox-px)),Math.round(sg*(q.y-oy-py))]}render()},
end=()=>{stage.removeEventListener('pointermove',mv);stage.removeEventListener('pointerup',end);stage.removeEventListener('pointercancel',end);if(m){S.cpose=null;change()}else if(hit.p=='key'){camGo(k.s);S.ksel=new Set([k.c.id]);paintTL()}};
stage.addEventListener('pointermove',mv);stage.addEventListener('pointerup',end);stage.addEventListener('pointercancel',end);return true}
/* interpolation of camera keys: Linear (corner, constant speed to the next key) or Ease (curved path, gentle start and end). Handles switches the key's own handles on (shown on the canvas, drag them to bend the path) or off (back to the automatic curve) */
function camMarks(cams,get){const all=f=>cams.every(f);for(const[m,t,f]of[['linear','Linear',c=>c.m=='linear'],['ease','Ease',c=>c.m!='linear'],['ein','Ease in',c=>c.m!='linear'&&c.ei!==0],['eout','Ease out',c=>c.m!='linear'&&c.eo!==0],['handles','Handles',c=>c.m!='linear'&&!!c.h]])get('ci_'+m).textContent=(all(f)?'✓ ':'')+t}
/* go to another key of the camera: dir -1 previous, 1 next, -2 first, 2 last */
function camJump(dir){const d=S.doc,l=d&&(isKL(L())?L():camLayer(d));if(!l||S.play)return;const ks=camKeys(l);if(!ks.length)return note('No camera keys');const T=camNow(),e=.01;let k=dir==-2?ks[0]:dir==2?ks[ks.length-1]:dir<0?ks.filter(x=>x.s<T-e).pop():ks.find(x=>x.s>T+e);if(!k)return note(dir<0?'No previous camera key':'No next camera key');S.ksel=new Set([k.c.id]);if(L()===l)camGo(k.s);else{go(Math.round(k.s));paintTL(1)}}
/* camera view: the canvas shows what the camera sees at the playhead, also while paused and scrubbing. Drawing is off meanwhile */
function camView(){if(!S.doc||S.play)return;if(!S.cv&&!camLayer(S.doc))return note('No camera layer: add one first');commitFloat();S.cv=((S.cv||0)+1)%3;note(['Camera view off','Camera view','Stage view'][S.cv]);render();ui();cepRender()}
function camMode(cams,op){if(!cams.length)return;const ks=camKeys(L()),on=op=='handles'&&!cams.every(c=>c.m!='linear'&&c.h),off=(op=='ein'||op=='eout')&&cams.every(c=>c.m!='linear'&&c[op=='ein'?'ei':'eo']!==0);snap();for(const c of cams){if(op=='linear'){c.m='linear';delete c.h;delete c.ei;delete c.eo}else if(op=='ease'){delete c.m;delete c.h;Object.assign(c,CAMNEW)}else if(op=='ein'||op=='eout'){const p=op=='ein'?'ei':'eo';if(c.m=='linear')Object.assign(c,CAMNEW);delete c.m;if(off)c[p]=0;else delete c[p]}else{delete c.m;if(on)c.h=camAuto(ks,ks.findIndex(k=>k.cam===c)).map(Math.round);else delete c.h}}S.cpose=null;change()}
const VXE_S={ox:()=>CW()/2,oy:()=>CH()/2,z:()=>S.z,P:e=>P(e),push:()=>{snap();camEnsure()},live:()=>{const c=camItem();if(c&&L().type!='kf')delete c.c.sy;render()},done:()=>{S.cpose=null;change()},
/* Alt-drag: a copy of each clip stays behind, on the video layer just underneath (a new one when there is no room there) */
dup(list){const d=S.doc;for(const ly of[...d.layers]){const mine=list.filter(c=>ly.aclips&&ly.aclips.includes(c));if(!mine.length)continue;const cp=mine.map(c=>({...c,id:uid()})),i=d.layers.indexOf(ly),u=d.layers[i-1];
if(u&&u.type=='video'&&!u.locked&&u.vis&&cp.every(k=>u.aclips.every(o=>o.t>=k.t+k.d-1e-6||o.t+o.d<=k.t+1e-6)))u.aclips.push(...cp);else{const n=mkLayer(ly.name+' copy','video');n.op=ly.op;n.aclips=cp;d.layers.splice(i,0,n)}}tl()},
items(){const d=S.doc,l=d&&L();const cm=camItem();if(cm)return[cm];if(!l||l.type!='video'||S.play)return[];const o=[];for(const ly of d.layers){if(ly.type!='video'||ly.locked||!ly.vis||!ly.aclips)continue;const c=vclipAt(ly,S.cur/d.fps);if(c&&S.asel.has(c.id)){const[w,h]=vxDims(d,c);o.push({c,w,h,q:vxQ(c,w,h,CW()/2,CH()/2)})}}return o}};
const vxQS=()=>{const it=VXE_S.items();return it.length?vxGroup(it):null};
function vxCur(env,p){const it=env.items();return it.length?xfCur(p,vxGroup(it),env.z()):''}
/* moving with Shift held keeps to one axis: whichever has moved further */
const axisLock=(dx,dy,on)=>!on?[dx,dy]:Math.abs(dx)>=Math.abs(dy)?[dx,0]:[0,dy];
function vxDrag(env,e,el){const it=env.items();if(!it.length)return false;const p=env.P(e),q0=vxGroup(it),h=xfHit(p,q0,env.z());if(!h)return false;e.preventDefault();el.setPointerCapture(e.pointerId);el.style.cursor=xfCursor(h);
const r1=v=>Math.round(v*10)/10,r3=v=>Math.round(v*1000)/1000,ox=env.ox(),oy=env.oy(),multi=it.length>1,gc=[q0.reduce((a,b)=>a+b[0],0)/4,q0.reduce((a,b)=>a+b[1],0)/4],
ini=it.map(i=>({c:i.c,w:i.w,h:i.h,px:i.c.px||0,py:i.c.py||0,rot:i.c.rot||0,sc:i.c.sc||1,sy:i.c.sy||1})),g=h.k=='mv'?{t:'mv'}:{t:h.H.t,i:h.H.i,c:h.H.c,a0:h.H.c?Math.atan2(p.y-h.H.c[1],p.x-h.H.c[0]):0};let m=0;
if(g.t=='c'||g.t=='e')TMOD.sc=1;
const mv=ev=>{const pp=env.P(ev),[dx,dy]=axisLock(Math.round(pp.x-p.x),Math.round(pp.y-p.y),g.t=='mv'&&ev.shiftKey);if(!m){if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<3)return;m=1;env.push();if(g.t=='mv'&&(e.altKey||ev.altKey))env.dup(it.map(i=>i.c))}
if(g.t=='mv')for(const t of ini){t.c.px=t.px+dx;t.c.py=t.py+dy}
else if(g.t=='rot'){const an=Math.atan2(pp.y-g.c[1],pp.x-g.c[0])-g.a0,co=Math.cos(an),si=Math.sin(an);for(const t of ini){const x=ox+t.px-g.c[0],y=oy+t.py-g.c[1];t.c.px=r1(g.c[0]+x*co-y*si-ox);t.c.py=r1(g.c[1]+x*si+y*co-oy);let r=t.rot+an*180/Math.PI;r=((r+180)%360+360)%360-180;t.c.rot=r1(r)}}
else{const pr=multi||ev.shiftKey,q=g.t=='c'?scaleC(q0,g.i,[pp.x,pp.y],pr,ev.altKey):scaleE(q0,g.i,[pp.x,pp.y],pr,ev.altKey);
if(!multi){const t=ini[0],c=t.c,e1=[q[1][0]-q[0][0],q[1][1]-q[0][1]],e2=[q[3][0]-q[0][0],q[3][1]-q[0][1]],wd=Math.hypot(e1[0],e1[1]),ht=Math.hypot(e2[0],e2[1]);if(wd<2||ht<2)return;const kx=Math.hypot(1,Math.tan((c.sky||0)*Math.PI/180)),ky=Math.hypot(1,Math.tan((c.skx||0)*Math.PI/180)),sc=wd/kx/t.w,sy=ht/ky/t.h/sc;c.px=r1((q[0][0]+q[2][0])/2-ox);c.py=r1((q[0][1]+q[2][1])/2-oy);c.sc=r3(sc);if(Math.abs(sy-1)<.002)delete c.sy;else c.sy=r3(sy)}
else{const s=Math.hypot(q[1][0]-q[0][0],q[1][1]-q[0][1])/(Math.hypot(q0[1][0]-q0[0][0],q0[1][1]-q0[0][1])||1);if(s<.01)return;const g1=[(q[0][0]+q[2][0])/2,(q[0][1]+q[2][1])/2];for(const t of ini){t.c.px=r1(g1[0]+s*(ox+t.px-gc[0])-ox);t.c.py=r1(g1[1]+s*(oy+t.py-gc[1])-oy);t.c.sc=r3(t.sc*s)}}}
env.live()},end=()=>{TMOD.sc=0;el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',end);el.removeEventListener('pointercancel',end);if(m)env.done()};
el.addEventListener('pointermove',mv);el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);return true}
for(const b of $$('#sub,#bp')){new MutationObserver(()=>vxUpd()).observe(b,{attributes:true,attributeFilter:['hidden','style','class']});if(window.ResizeObserver)new ResizeObserver(()=>vxUpd()).observe(b)}
addEventListener('resize',()=>vxUpd());
function vxUpd(){try{VXS.upd();if(typeof VXM!='undefined')VXM.upd();if(MV.on)mvOv()}catch(e){}}
/* ---------- Keyboard shortcuts (Settings > Shortcuts): every key below can be changed, and a clash is reported before it is saved ---------- */
const SC_DEF=[['brush','Brush','Tools',['B']],['eraser','Eraser','Tools',['E']],['fill','Fill','Tools',['G']],['pick','Color picker','Tools',['I']],['select','Select','Tools',['S','M']],['xf','Transform','Tools',['T']],['node','Edit nodes (vector)','Tools',['N']],['rot','Rotate canvas','Tools',['R']],['zoom','Zoom','Tools',['Z']],['shfree','Brush / eraser shape: Freehand','Tools',['1']],['shline','Brush / eraser shape: Line','Tools',['2']],['shrect','Brush / eraser shape: Rectangle','Tools',['3']],['shell','Brush / eraser shape: Circle','Tools',['4']],['szdn','Smaller brush / eraser','Tools',['[']],['szup','Larger brush / eraser','Tools',[']']],['cursize','Brush / eraser size on cursor (cycle modes)','Tools',['CapsLock']],
['sl','Lasso select','Selection',[]],['sr','Rectangle select','Selection',[]],['se','Circle select','Selection',[]],['smn','New selection mode','Selection',[]],['sma','Add to selection mode','Selection',[]],['sms','Subtract from selection mode','Selection',[]],['selinv','Invert selection','Selection',[]],
['xfh','Flip horizontal','Transform',[]],['xfv','Flip vertical','Transform',[]],['xfp','Proportional scaling','Transform',[]],['xfr','Relative flip','Transform',[]],['xon','Scale mode','Transform',[]],['xos','Skew mode','Transform',[]],['xop','Perspective mode','Transform',[]],
['save','Save','File',['Ctrl+S']],['home','Projects','File',[]],['set','Settings','File',['K']],
['undo','Undo','Edit',['Ctrl+Z']],['redo','Redo','Edit',['Ctrl+Y','Ctrl+Shift+Z']],['cut','Cut selection','Edit',['Ctrl+X']],['copy','Copy selection','Edit',['Ctrl+C']],['xfsel','Transform selection','Edit',['Ctrl+T']],['selall','Select all','Edit',['Ctrl+A']],['del','Delete selection','Edit',['Delete','Backspace','X']],['desel','Apply and deselect','Edit',['D']],
['lr','Add raster layer','Layers',[]],['lv','Add vector layer','Layers',[]],['la','Add audio layer','Layers',[]],['lvid','Add video layer','Layers',[]],['lcam','Add camera layer','Layers',[]],['lkf','Add keyframe layer','Layers',[]],['lsc','Add scene layer (movie)','Layers',[]],['laup','Layer above','Layers',[]],['ladn','Layer below','Layers',[]],['lalock','Alpha lock','Layers',[]],['lalk','Lock layer','Layers',[]],['lavis','Layer visibility','Layers',[]],['laon','Layer onion skin','Layers',[]],
['play','Play / pause','Timeline',['Enter']],['prev','Previous frame','Timeline',['ArrowLeft']],['next','Next frame','Timeline',['ArrowRight']],['hup','Hold longer','Timeline',['=']],['cyc','Cycle frames','Timeline',[]],['cyedit','Edit cycle / done','Timeline',[]],['cybreak','Break cycle','Timeline',[]],['rev','Reverse frames','Timeline',[]],['hdn','Hold shorter','Timeline',['-']],['first','First frame','Timeline',[]],['last','Last frame','Timeline',[]],['gss','Go to selection start','Timeline',[]],['gse','Go to selection end','Timeline',[]],['fadd','New frame','Timeline',[]],['fdup','Duplicate frame','Timeline',[]],['fdel','Delete frame','Timeline',[]],['tadd','Insert time','Timeline',[]],['tdel','Remove time','Timeline',[]],['loop','Loop playback','Timeline',[]],['onionp','Onion skin panel','Timeline',['O']],['impi','Import image','Timeline',[]],['impa','Import audio','Timeline',[]],['impv','Import video','Timeline',[]],['slice','Slice audio at playhead','Timeline',['Shift+S']],['tzin','Zoom timeline in','Timeline',[]],['tzout','Zoom timeline out','Timeline',[]],['zall','Zoom timeline to all','Timeline',[]],['zsel','Zoom timeline to selection','Timeline',[]],
['clean','Clean screen','View',['F']],['fit','Fit to screen','View',['Shift+F']],['actual','Actual pixels','View',[]],['zin','Zoom in','View',['Ctrl+=']],['zout','Zoom out','View',['Ctrl+-']],['flip','Mirror view','View',['F2']],['flipv','Mirror view across the screen center','View',['Shift+F2']],['rrot','Reset canvas rotation','View',['Escape']],['cview','View: off, camera, stage','View',['V']],['kprev','Previous camera key','Timeline',['Shift+ArrowLeft']],['knext','Next camera key','Timeline',['Shift+ArrowRight']],['kfirst','First camera key','Timeline',[]],['klast','Last camera key','Timeline',[]]];
/* keys that cannot be reassigned: the system paste and the Space-to-pan hold */
const SC_FIX=[['Space','Pan canvas'],['Ctrl+V','Paste (center)'],['Ctrl+Shift+V','Paste in the same place']];
const SC_IDS=SC_DEF.map(a=>a[0]),SCN=Object.fromEntries(SC_DEF.map(a=>[a[0],a[1]])),SCD=Object.fromEntries(SC_DEF.map(a=>[a[0],a[3]])),SCK={};
for(const id of SC_IDS)SCK[id]=SCD[id].slice();
try{const o=JSON.parse(localStorage.getItem('takure.keys'));if(o&&typeof o=='object'){
/* Escape used to deselect; it now resets the canvas rotation, so it is dropped from a saved deselect unless the rotation key was set too */
if(Array.isArray(o.desel)&&o.desel.includes('Escape')&&!o.rrot){o.desel=o.desel.filter(x=>x!='Escape');if(!o.desel.length)delete o.desel}
const used=new Set(Object.values(o).flat());for(const id of SC_IDS)if(Array.isArray(o[id]))SCK[id]=[...new Set(o[id].filter(x=>typeof x=='string'&&x))].slice(0,3);else SCK[id]=SCK[id].filter(x=>!used.has(x))}}catch(x){}
const scSave=()=>{const o={};for(const id of SC_IDS)if(JSON.stringify(SCK[id])!=JSON.stringify(SCD[id]))o[id]=SCK[id];try{localStorage.setItem('takure.keys',JSON.stringify(o));localStorage.setItem('takure.keyscope',JSON.stringify(scScopes()))}catch(x){}};
/* a shortcut can be limited to one panel: it then works only while the pointer is over it, and wins there over an unlimited shortcut on the same key */
const SC_AREA={canvas:['Canvas','#stage,#mvs'],timeline:['Timeline','#tlw,#mvtl']},SCS={};
/* shortcuts that start out limited to a panel; '' in saved data means the person set it back to Anywhere */
const SC_SCOPE={desel:'canvas'},scDefScope=id=>{if(SC_SCOPE[id])SCS[id]=SC_SCOPE[id];else delete SCS[id]},scScopes=()=>{const o={...SCS};for(const id in SC_SCOPE)if(!o[id])o[id]='';return o};
const scScope=o=>{for(const id of SC_IDS){const v=o&&typeof o=='object'&&Object.hasOwn(o,id)?o[id]:SC_SCOPE[id];if(Object.hasOwn(SC_AREA,v))SCS[id]=v;else delete SCS[id]}};
scScope();
try{scScope(JSON.parse(localStorage.getItem('takure.keyscope')))}catch(x){}
const scOn=id=>!SCS[id]||[...document.querySelectorAll(SC_AREA[SCS[id]][1])].some(x=>x.matches(':hover')),scSame=(a,b)=>(SCS[a]||'')==(SCS[b]||'');
function scPick(c,has){const ids=SC_IDS.filter(k=>(!has||has(k))&&SCK[k].includes(c)&&scOn(k)),own=ids.filter(k=>SCS[k]);return own.length?own:ids}
/* typed boxes apply and finish on Enter, or on a press anywhere else: with a pen too, and on the canvas, where the browser would leave the box focused */
const SC_BOX='input:not([type]),input[type=text],input[type=number],input[type=search],input[type=password],textarea,[contenteditable="true"],[contenteditable=""],[contenteditable="plaintext-only"]';
addEventListener('pointerdown',e=>{const a=document.activeElement;if(!a||!a.matches||!a.matches(SC_BOX)||a.contains(e.target))return;const lb=e.target.closest&&e.target.closest('label');if(lb&&lb.control==a)return;a.blur()},true);
addEventListener('keydown',e=>{const a=e.target;if(e.key!='Enter'||e.isComposing||!a.matches||!a.matches(SC_BOX)||a.tagName=='TEXTAREA'||a.closest('dialog'))return;a.blur()});
/* one text form for every key press: Ctrl (also Cmd), Alt, Shift, then the key. + and = are the same key, so are - and _ */
function scKey(e){let k=e.key;if(!k||/^(Control|Shift|Alt|Meta|AltGraph|Dead|Unidentified)$/.test(k))return'';if(k==' ')k='Space';if(e.code=='BracketLeft')k='[';else if(e.code=='BracketRight')k=']';if(k=='+')k='=';else if(k=='_')k='-';if(k.length==1)k=k.toUpperCase();const sym=k.length==1&&!/[A-Z0-9]/.test(k);return((e.ctrlKey||e.metaKey)?'Ctrl+':'')+(e.altKey?'Alt+':'')+(e.shiftKey&&!sym?'Shift+':'')+k}
const SC_MAC=/Mac|iPhone|iPad/.test(navigator.platform||'');
function scFmt(c){const m=c.match(/^((?:Ctrl\+|Alt\+|Shift\+)*)(.+)$/),mods=(m[1].match(/[A-Za-z]+/g)||[]).map(x=>x=='Ctrl'?(SC_MAC?'⌘':'Ctrl'):x=='Alt'&&SC_MAC?'⌥':x),k={CapsLock:'Caps Lock',ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Escape:'Esc',Delete:'Del'}[m[2]]||m[2];return[...mods,k].join(' + ')}
/* what each shortcut does; e is the key event */
const scTool=t=>()=>tool(t),scShape=k=>()=>{if(S.tool=='brush'||S.tool=='eraser'){S.shape=k;shpUI()}};
function scSize(e,up){if(window.vecKey&&vecKey('sz',e,up))return;if(S.tool!='brush'&&S.tool!='eraser')return;e.preventDefault();const v=S.size;S.size=clamp(up?Math.max(v+1,Math.round(v*1.15)):Math.min(v-1,Math.round(v/1.15)),1,5000);renderBP()}
function scZoom(e,i){e.preventDefault();if($('dialog[open]'))return;const k=i?1.25:1/1.25;if($('#tlw').matches(':hover'))tlZoom(k);else zoomView(k)}
function scDel(e){window.vhideOff&&vhideOff();if(!S.asel.size&&window.vecKey&&vecKey('del',e))return;if(S.asel.size){e.preventDefault();audDel()}else if(L().locked)note('Layer is locked');else if((S.sel||S.tool=='xf')&&cyBlock())e.preventDefault();else if(S.tool=='xf'){if(S.xf&&S.xf.vec){e.preventDefault();vxfDelete()}else if(L().type=='raster'){e.preventDefault();CMA.del()}}else if(S.fl){S.fl=null;const f=fa(L(),S.cur);f.img=work.toDataURL();img(f.img);S.sel=null;change()}else if(S.sel&&L().type=='raster'){snap();const s=S.sel,f=ensure();clearSel();f.img=work.toDataURL();img(f.img);S.sel=null;change()}}
const scA=a=>e=>{e.preventDefault();act(a)},scMode=m=>e=>{e.preventDefault();S.sx=m;if(S.tool!='select')tool('select');ui()},scXf=a=>e=>{if(S.tool!='xf'||L().type!='raster')return;e.preventDefault();act(a)},scXo=m=>e=>{if(S.tool!='xf')return;e.preventDefault();S.xo=m;ui()};
function layTog(k){if(S.play||S.drawing)return;const l=L();if(!l||l.type=='audio'||(l.type=='video'&&k!='vis')||(k=='lock'&&l.type!='raster'))return;if(l.locked)return note('Layer is locked');commitFloat();snap();lySet(l,k=='lock'?'lock':k=='vis'?'eye':'onion');syncWork();change()}
function layGo(d){const ls=S.doc.layers,i=clamp(ls.indexOf(L())+d,0,ls.length-1);if(ls[i].id==S.lid)return;cfKeep();S.lid=ls[i].id;syncWork();render();paintTL()}
const SCF={brush:scTool('brush'),eraser:scTool('eraser'),fill:scTool('fill'),pick:scTool('pick'),select:scTool('select'),xf:scTool('xf'),node:scTool('node'),rot:scTool('rot'),zoom:scTool('zoom'),shfree:scShape('free'),shline:scShape('line'),shrect:scShape('rect'),shell:scShape('ellipse'),szdn:e=>scSize(e,0),szup:e=>scSize(e,1),
save:e=>{e.preventDefault();if(S.doc)saveNow()},undo:e=>{e.preventDefault();undo()},redo:e=>{e.preventDefault();redo()},
cut:e=>{if(window.vecKey&&vecKey('cut',e))return;if((S.tool=='select'||S.tool=='xf')&&L().type=='raster'&&(S.sel||S.fl||S.tool=='xf')){e.preventDefault();pxCopy(1)}},
copy:e=>{if(window.vecKey&&vecKey('copy',e))return;if((S.tool=='select'||S.tool=='xf')&&L().type=='raster'&&(S.sel||S.fl||S.tool=='xf')){e.preventDefault();pxCopy(0)}},
xfsel:e=>{if(S.tool=='select'&&L().type=='raster'){e.preventDefault();tool('xf')}},
selall:e=>{if(window.vecKey&&vecKey('selall',e))return;e.preventDefault();const l=L();if(S.drawing||S.play||!l||l.type!='raster'||!l.vis)return;if(S.tool=='xf')return CMA.all();if(S.tool!='select')tool('select');act('sa')},
del:scDel,cyc:e=>{e.preventDefault();cyMake()},cyedit:e=>{e.preventDefault();if(S.ce)cyDone();else cyEdit()},cybreak:e=>{e.preventDefault();cyBreak()},rev:e=>{e.preventDefault();framesReverse()},
desel:()=>{if($('#ws').classList.contains('clean'))return cleanScreen(0);if(window.vecKey&&vecKey('desel')){}else if(S.ce&&!S.sel&&!S.fl&&!S.xf)cyDone();else{commitFloat();if(S.sel)snap();S.sel=null;render()}},
cview:e=>{e.preventDefault();if(APP=='scene')camView()},kprev:e=>{e.preventDefault();if(APP=='scene')camJump(-1)},knext:e=>{e.preventDefault();if(APP=='scene')camJump(1)},kfirst:e=>{e.preventDefault();if(APP=='scene')camJump(-2)},klast:e=>{e.preventDefault();if(APP=='scene')camJump(2)},play:()=>play(),prev:()=>go(S.cur-1),next:()=>go(S.cur+1),hup:()=>holdSel(1),hdn:()=>holdSel(-1),slice:e=>{e.preventDefault();audSlice()},
clean:e=>{e.preventDefault();cleanScreen()},fit:e=>{e.preventDefault();fit()},actual:e=>{e.preventDefault();if(S.doc)zoomView(1/S.z)},zin:e=>scZoom(e,1),zout:e=>scZoom(e,0),flip:scA('flip'),flipv:e=>{e.preventDefault();if(!S.doc)return;S.flip^=1;S.rot=-(S.rot||0)||0;S.px=-S.px;view();ui()},rrot:e=>{if($('dialog[open]'))return;e.preventDefault();if(S.xf&&S.xf.on)return commitFloat();if($('#ws').classList.contains('clean'))return cleanScreen(0);if(S.rot)resetRot();else if(S.ce&&!S.sel&&!S.fl&&!S.xf&&!S.vs)cyDone()},
cursize:e=>{e.preventDefault();if(e.key=='CapsLock'&&!e.capsNew)return;curSet(((S.cs||0)+1)%3,1)},
sl:scA('sl'),sr:scA('sr'),se:scA('se'),smn:scMode('new'),sma:scMode('add'),sms:scMode('sub'),selinv:e=>{e.preventDefault();const l=L();if(!l||l.type!='raster')return;if(S.tool!='select')tool('select');act('si')},
xfh:scXf('fh'),xfv:scXf('fv'),xfp:scXf('pr'),xfr:scXf('fr'),xon:scXo('n'),xos:scXo('s'),xop:scXo('p'),
home:scA('home'),set:scA('set'),lr:scA('lr'),lv:scA('lv'),la:scA('la'),lvid:scA('lvid'),lcam:scA('lcam'),lkf:scA('lkf'),lsc:()=>{},laup:e=>{e.preventDefault();layGo(1)},ladn:e=>{e.preventDefault();layGo(-1)},lalock:e=>{e.preventDefault();layTog('lock')},lalk:e=>{e.preventDefault();if(S.play||S.drawing)return;const l=L();if(!l)return;if(!l.locked)commitFloat();snap();lySet(l,'llock');syncWork();change()},lavis:e=>{e.preventDefault();layTog('vis')},laon:e=>{e.preventDefault();layTog('onion')},
first:scA('first'),last:scA('last'),gss:scA('gss'),gse:scA('gse'),fadd:scA('fadd'),fdup:scA('fdup'),fdel:scA('fdel'),tadd:scA('tadd'),tdel:scA('tdel'),loop:scA('loop'),onionp:scA('onionp'),impi:scA('impi'),impa:scA('impa'),impv:scA('impv'),tzin:scA('tzin'),tzout:scA('tzout'),zall:scA('zall'),zsel:scA('zsel')};
const SCX={save:1,zin:1,zout:1};
let SCREC=null,SCPEND=null;
/* Caps Lock is a lock, not a held key: Windows fires keydown and keyup on every press, macOS only one of them, so a press counts when the lock state changed */
for(const t of['keydown','keyup'])addEventListener(t,e=>{if(e.key!='CapsLock')return;const on=e.getModifierState?e.getModifierState('CapsLock'):null;e.capsNew=on===null||S.cl===undefined||on!==S.cl;S.cl=on},true);
addEventListener('keyup',e=>{if(e.key=='CapsLock'&&SCK.cursize.includes('CapsLock')&&scOn('cursize')&&S.doc&&!$('#ws').hidden&&!$('dialog[open]')&&!/INPUT|TEXTAREA/.test(e.target.tagName))SCF.cursize(e)},true);
addEventListener('keydown',e=>{
if(SCREC){e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(e.key=='Escape'){scCancel();scRender();return}const c=scKey(e);if(!c)return;const r=SCREC;SCREC=null;scTry(r.id,r.i,c);return}
const c=scKey(e);if(!c)return;
/* a key can be shared ("Keep for both"): every action bound to it runs, in list order */
for(const id of scPick(c))scRun(id,e)},true);
function scRun(id,e){if(id=='save')return SCF.save(e);
if(!S.doc||$('#ws').hidden)return;
const t=e.target;
if(id=='selall'){if($('dialog[open]')||t.isContentEditable||t.tagName=='TEXTAREA'||(t.tagName=='INPUT'&&!/^(range|checkbox|radio|button)$/.test(t.type))||!stage.matches(':hover'))return}
else if(!SCX[id]&&($('#ds').open||$('#dl').open||/INPUT|TEXTAREA/.test(t.tagName)||t.isContentEditable))return;
SCF[id](e)}
/* pressed keys shown at the bottom right of the canvas (Settings > Appearance): half transparent chips that pile up and fade out */
{let on=0;try{on=+localStorage.getItem('takure.showkeys')||0}catch(e){}
$('#s_keys').checked=!!on;$('#s_keys').onchange=e=>{on=e.target.checked?1:0;try{localStorage.setItem('takure.showkeys',on)}catch(x){}if(!on)kv.textContent=''};
const kv=document.createElement('div');kv.id='keyviz';$('#stage').append(kv);
addEventListener('keydown',e=>{if(!on||e.repeat||$('#ws').hidden||$('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.target.isContentEditable||!e.key)return;
const c=scKey(e);if(!c)return;const t=scFmt(c);
show(t)},true);
const show=t=>{const d=document.createElement('span');d.textContent=t;kv.append(d);while(kv.children.length>6)kv.firstChild.remove();setTimeout(()=>d.classList.add('out'),1400);setTimeout(()=>d.remove(),1900)};
/* mouse clicks on the canvas, with the modifiers held */
$('#stage').addEventListener('pointerdown',e=>{if(!on||e.pointerType!='mouse'||e.button>2)return;show([e.ctrlKey||e.metaKey?(SC_MAC?'⌘':'Ctrl'):'',e.altKey?(SC_MAC?'⌥':'Alt'):'',e.shiftKey?'Shift':'',['Left','Middle','Right'][e.button]+' click'].filter(Boolean).join(' + '))},true)}
/* Left / Right step through frames only: the browser must not also scroll the timeline with them */
addEventListener('keydown',e=>{if((e.key!='ArrowLeft'&&e.key!='ArrowRight')||e.altKey||e.ctrlKey||e.metaKey||$('dialog[open]')||e.target.matches?.('input,textarea,select,[contenteditable=true],[role=tab]'))return;if(['#ws','#mv'].some(q=>$(q)&&!$(q).hidden))e.preventDefault()});
/* a timeline slider lets go of the keyboard after a press, so the arrows keep stepping frames */
addEventListener('pointerup',e=>{if(e.target.matches?.('#tb input[type=range],#mvb input[type=range]'))e.target.blur()});
/* tooltips show the current first shortcut */
function scTips(){for(const[sel,name,id]of[['#top [data-a=save]','Save','save'],['#top [data-a=brush]','Brush','brush'],['#top [data-a=eraser]','Eraser','eraser'],['#top [data-a=fill]','Fill','fill'],['#top [data-a=pick]','Color picker','pick'],['#top [data-a=select]','Select','select'],['#top [data-a=xf]','Transform','xf'],['#top [data-a=node]','Edit nodes','node'],['#top [data-a=zoom]','Zoom','zoom'],['#shmenu [data-sh=free]','Brush (freehand)','shfree'],['#shmenu [data-sh=line]','Line','shline'],['#shmenu [data-sh=rect]','Rectangle','shrect'],['#shmenu [data-sh=ellipse]','Circle','shell'],['#top [data-a=actual]','Actual pixels','actual'],['#top [data-a=undo]','Undo','undo'],['#top [data-a=redo]','Redo','redo'],['#top [data-a=rot]','Rotate view','rot'],['#top [data-a=zin]','Zoom in','zin'],['#top [data-a=zout]','Zoom out','zout'],['#top [data-a=fit]','Fit to screen','fit'],['#tb [data-a=play]','Play','play'],['#tb [data-a=slice]','Slice audio at playhead','slice'],['#top [data-a=flip]','Mirror view','flip'],['#top [data-a=home]','Projects','home'],['#top [data-a=set]','Settings','set'],['#sub [data-a=sl]','Lasso','sl'],['#sub [data-a=sr]','Rectangle','sr'],['#sub [data-a=se]','Circle','se'],['#sub [data-a=sa]','Select all','selall'],['#sub [data-a=si]','Invert selection','selinv'],['#sub [data-a=pr]','Proportional','xfp'],['#sub [data-a=fh]','Flip horizontal','xfh'],['#sub [data-a=fv]','Flip vertical','xfv'],['#sub [data-a=fr]','Relative flip','xfr'],['#tb [data-a=lr]','Add raster layer','lr'],['#tb [data-a=lv]','Add vector layer','lv'],['#tb [data-a=la]','Add audio layer','la'],['#tb [data-a=lvid]','Add video layer','lvid'],['#tb [data-a=lcam]','Add camera layer','lcam'],['#tb [data-a=impi]','Import image','impi'],['#tb [data-a=impv]','Import video','impv'],['#tb [data-a=impa]','Import audio','impa'],['#tb [data-a=fadd]','New frame','fadd'],['#tb [data-a=fdup]','Duplicate frame','fdup'],['#tb [data-a=fdel]','Delete frame','fdel'],['#tb [data-a=tadd]','Insert time','tadd'],['#tb [data-a=tdel]','Remove time','tdel'],['#tb [data-a=onionp]','Onion skin','onionp'],['#tb [data-a=first]','First frame','first'],['#tb [data-a=last]','Last frame','last'],['#tb [data-a=gss]','Go to selection start','gss'],['#tb [data-a=gse]','Go to selection end','gse'],['#tb [data-a=loop]','Loop','loop'],['#tb [data-a=tzout]','Zoom out timeline','tzout'],['#tb [data-a=tzin]','Zoom in timeline','tzin'],['#tb [data-a=zall]','Zoom all','zall'],['#tb [data-a=zsel]','Zoom to selection','zsel']]){const b=$(sel);if(b){const k=SCK[id][0];b.title=k?`${name} (${scFmt(k)})`:name}}try{mvTips()}catch(e){}}
scTips();
/* settings panel */
function scMsg(h,b){const m=$('#sc_msg');m.innerHTML=h?h+(b?'<div>'+b+'</div>':''):'';m.hidden=!h;if(h)m.scrollIntoView({block:'nearest'})}
function scCancel(){SCREC=null;SCPEND=null;scMsg()}
function scRender(){let g='',n=0;const q=($('#sc_q').value||'').trim().toLowerCase();$('#sc_list').innerHTML=SC_DEF.filter(([id])=>APP=='movie'?id in MVK:id!='lsc').map(([id,nm,grp])=>{const b=SCK[id];if(q&&!(nm+' '+grp+' '+b.map(scFmt).join(' ')).toLowerCase().includes(q))return'';n++;const t=SCPEND&&SCPEND.id==id?' tg':SCPEND&&SCPEND.o==id?' hl':'',rec=i=>SCREC&&SCREC.id==id&&SCREC.i==i;let k=b.map((c,i)=>`<span class="kg${SC_IDS.some(x=>x!=id&&SCK[x].includes(c)&&scSame(x,id))?' dup':''}"><button class="kb${rec(i)?' rec':''}" data-sc="rec" data-id="${id}" data-i="${i}">${rec(i)?'Press keys…':scFmt(c)}</button><button class="kx" data-sc="del" data-id="${id}" data-i="${i}" title="Remove">×</button></span>`).join('');if(!b.length)k=`<button class="kb no${rec(-1)?' rec':''}" data-sc="add" data-id="${id}">${rec(-1)?'Press keys…':'None'}</button>`;else if(b.length<3)k+=`<button class="ka" data-sc="add" data-id="${id}" title="Add another">${rec(-1)?'…':'+'}</button>`;if(JSON.stringify(b)!=JSON.stringify(SCD[id]))k+=`<button class="kr" data-sc="rst" data-id="${id}" title="Reset">↺</button>`;
const head=grp!=g?(g=grp,`<h4>${grp}</h4>`):'';return`${head}<div class="r${t}" data-id="${id}"><span>${nm}</span><span class="kc">${k}<select class="ksc" data-id="${id}" title="Where this shortcut works"><option value="">Anywhere</option>${Object.entries(SC_AREA).map(([v,a])=>`<option value="${v}"${SCS[id]==v?' selected':''}>${a[0]} only</option>`).join('')}</select></span></div>`}).join('')||'<p style="opacity:.6">No matching shortcuts</p>'}
function scAssign(id,i,c){const b=SCK[id];if(i<0||i>=b.length)b.push(c);else b[i]=c;SCK[id]=[...new Set(b)];scSave();scTips();scRender()}
/* a new key is checked against every other shortcut first; a clash is reported and nothing changes until the person agrees */
function scTry(id,i,c){const cur=SCK[id],f=SC_FIX.find(x=>x[0]==c),os=SC_IDS.filter(k=>k!=id&&SCK[k].includes(c)&&scSame(k,id)),o=os[0],names=os.map(k=>SCN[k]).join(', ');
if(cur.includes(c)){if(cur[i]==c)scMsg();else scMsg(`<span>${scFmt(c)} is already one of the shortcuts for ${SCN[id]}.</span>`);scRender();return}
if(f){scMsg(`<span><b>${scFmt(c)}</b> is reserved for ${f[1]} and can't be used for ${SCN[id]}.</span>`);scRender();return}
if(o){SCPEND={id,i,c,o};scMsg(`<span><b>${scFmt(c)}</b> is already used by <b>${names}</b>.</span>`,`<button data-sc="ok">Use it for ${SCN[id]}</button><button data-sc="no">Keep ${names}</button><button data-sc="both">Keep for both</button>`);scRender();return}
scMsg();scAssign(id,i,c)}
$('#sc_msg').onclick=e=>{const b=e.target.closest('[data-sc]');if(!b)return;if(b.dataset.sc=='ok'&&SCPEND){const{id,i,c,o}=SCPEND;SCPEND=null;const os=SC_IDS.filter(k=>k!=id&&SCK[k].includes(c)&&scSame(k,id));for(const k of os)SCK[k]=SCK[k].filter(x=>x!=c);scMsg(`<span>${scFmt(c)} moved from ${os.map(k=>SCN[k]).join(', ')} to ${SCN[id]}.</span>`);scAssign(id,i,c)}else if(b.dataset.sc=='both'&&SCPEND){const{id,i,c}=SCPEND;SCPEND=null;scMsg();scAssign(id,i,c)}else{SCPEND=null;scMsg();scRender()}};
$('#sc_list').onchange=e=>{const s=e.target.closest('select.ksc');if(!s)return;const id=s.dataset.id;if(s.value)SCS[id]=s.value;else delete SCS[id];SCPEND=null;scMsg();scSave();scRender()};
$('#sc_list').onclick=e=>{const b=e.target.closest('[data-sc]');if(!b)return;const id=b.dataset.id,i=+b.dataset.i,a=b.dataset.sc;SCPEND=null;scMsg();
if(a=='rec'||a=='add'){SCREC=SCREC&&SCREC.id==id&&SCREC.i==(a=='add'?-1:i)?null:{id,i:a=='add'?-1:i};scRender()}
else if(a=='del'){SCK[id].splice(i,1);scSave();scTips();scRender()}
else if(a=='rst'){const lost=[];for(const c of SCD[id])for(const k of SC_IDS)if(k!=id&&SCK[k].includes(c)&&(scDefScope(id),scSame(k,id))){SCK[k]=SCK[k].filter(x=>x!=c);lost.push(`${scFmt(c)} from ${SCN[k]}`)}scDefScope(id);SCK[id]=SCD[id].slice();scSave();scTips();if(lost.length)scMsg(`<span>${SCN[id]} is back to its default, so ${lost.join(', ')} was removed.</span>`);scRender()}};
/* export / import the whole shortcut set as a named .json file */
function scExport(){const nm=($('#sc_nm').value||'').trim()||'Takure shortcuts',keys={};for(const id of SC_IDS)keys[id]=SCK[id];const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({takure:'shortcuts',name:nm,keys,scope:scScopes()},null,1)],{type:'application/json'}));a.download=safe(nm)+'.takureks';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);$('#sc_xr').hidden=true}
$('#sc_exp').onclick=()=>{const r=$('#sc_xr');r.hidden=!r.hidden;if(!r.hidden){$('#sc_nm').focus();$('#sc_nm').select()}};$('#sc_sv').onclick=scExport;$('#sc_nm').onkeydown=e=>{if(e.key=='Enter')scExport();e.stopPropagation()};
$('#sc_imp').onclick=()=>$('#sc_f').click();
$('#sc_f').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const o=JSON.parse(await f.text());if(!o||o.takure!='shortcuts'||!o.keys||typeof o.keys!='object')throw 0;let n=0;for(const id of SC_IDS)if(Array.isArray(o.keys[id])){SCK[id]=[...new Set(o.keys[id].filter(x=>typeof x=='string'&&x))].slice(0,3);n++}scScope(o.scope);scSave();scTips();scRender();note('Imported '+(o.name?'"'+o.name+'"':'shortcuts'))}catch(x){note('Not a Takure shortcuts file')}};
$('#sc_q').oninput=scRender;$('#ds').addEventListener('close',()=>{$('#sc_q').value=''});$('#sc_all').onclick=()=>{for(const id of SC_IDS)SCK[id]=SCD[id].slice();scScope();scSave();scTips();scCancel();scRender()};
$('#ds').addEventListener('cancel',e=>{if(SCREC)e.preventDefault()});$('#ds').addEventListener('close',scCancel);
$('#ds nav').addEventListener('click',()=>{if(SCREC||SCPEND){scCancel();scRender()}});

addEventListener('keyup',e=>{if(e.key==' ')S.space=0});
const tlSet=tlFold($('#ws'),'takure.tlfold',v=>{if(!S.doc)return;if(v)selBarHide();else{tl();paintTL(1)}fit()});
let rs=null;$('#hdl').onpointerdown=e=>{rs={h:$('#tlw').offsetHeight,low:0};$('#hdl').setPointerCapture(e.pointerId)};
$('#hdl').onpointermove=e=>{if(!rs)return;const h=innerHeight-e.clientY;rs.low=h<48;$('#tlw').classList.toggle('going',rs.low);$('#tlw').style.height=clamp(h,60,innerHeight-160)+'px'};
$('#hdl').onpointerup=$('#hdl').onpointercancel=e=>{if(!rs)return;const d=rs;rs=null;$('#tlw').classList.remove('going');if(d.low&&e.type=='pointerup'){$('#tlw').style.height=d.h+'px';tlSet(1)}else fit()};
addEventListener('resize',()=>S.doc&&fit());
/* ---------- Project manager UI ---------- */
const fmtSize=b=>b<1024?b+' B':b<1048576?Math.round(b/1024)+' KB':(b/1048576).toFixed(1)+' MB';
function cardInfo(p){const mv=p.kind=='movie',sz=p.sz!=null?p.sz:(!Store.fs&&p.layers?new Blob([docJSON(p)]).size:null),n=p.n||(p.layers&&!mv?Math.max(1,...p.layers.map(l=>l.clips?l.clips.reduce((a,c)=>a+c.d,0):0)):0),len=p.len!=null&&mv?p.len:0,a=[];
if(mv){const t=Math.round(len);a.push(Math.floor(t/60)+':'+String(t%60).padStart(2,'0'))}else if(n)a.push(n+(n==1?' frame':' frames'));if(sz!=null)a.push(fmtSize(sz));return(p.locked?'🔒 ':'')+a.join(' · ')}
async function list(){const ps=ordSort((await Store.all()).filter(p=>(p.kind=='movie')==(APP=='movie')));$('#grid').className=HOME_VIEW=='list'?'ls':'';hvUpd();$('#grid').innerHTML=ps.map(p=>`<div class="card" draggable="true" data-id="${p.id}" data-k="${p.kind=='movie'?'movie':'scene'}">${p.thumb?`<img src="${p.thumb}" alt="" draggable="false">`:'<div class="ph ck"></div>'}<span class="kd" title="${p.kind=='movie'?'Movie':'Scene'}">${ic(p.kind=='movie'?'mov':'scn')}<b>${p.kind=='movie'?'M':'S'}</b></span><div class="ci"><div class="tx"><span class="nm" title="Rename">${p.name.replace(/</g,'&lt;')}</span><small>${new Date(p.mod).toLocaleDateString()} · ${p.w}×${p.h} · ${p.fps}fps<br>${cardInfo(p)}</small></div><button data-a="more" title="Options">${ic('more')}</button></div></div>`).join('')||'<small>Create a '+(APP=='movie'?'movie':'scene')+' with +, or Open file</small>'}
async function open(id){const d=await Store.get(id);if(!d)return;if((d.kind=='movie')!=(APP=='movie'))return toast(APP=='movie'?'This is a scene. It is in the scene library; edit it in Takure Animate.':'This is a movie. Open it in Takure Movie Maker.',3500);if(d.kind=='movie')return mvOpen(d);S.doc=mig2(migrate(d));window.pfLoad&&pfLoad();renderPal();S.cur=Math.max(0,Math.floor(+S.doc.cur)||0);S.lid=S.doc.layers.some(l=>l.id==S.doc.lid)?S.doc.lid:S.doc.layers[0].id;S.hist=[];S.redo=[];S.ce=null;S.csel=new Set();S.asel=new Set();S.sel=S.fl=null;S.tool='brush';S.sm='lasso';S.rot=0;S.flip=0;$('#home').hidden=true;$('#ws').hidden=false;$('#ws').classList.remove('clean');S.area='cv';sizeCv();syncWork();ui();fit();render();$('#tl').scrollLeft=0;tl();paintTL(1);audLoad();blobWarm()}
async function showHome(){S.cv=0;cepClose();$('#fm').hidden=true;if(S.play)play();commitFloat();clearTimeout(st);if(S.doc){window.pfStore&&pfStore();S.doc.lid=S.lid;S.doc.cur=S.cur;S.doc.thumb=thumbURL();await Store.put(S.doc)}S.doc=null;renderPal();$('#ws').hidden=true;{const q=$('#qm');if(q)q.hidden=true}$('#home').hidden=false;list()}
$$('dialog').forEach(d=>{d.addEventListener('click',e=>{const b=e.target.closest('button[value]');if(b)d.close(b.value)});d.addEventListener('submit',e=>e.preventDefault())});
$('#nw').innerHTML=ic('plus');function homeBar(){const b=$('#hdir');b.hidden=!Store.fs;b.textContent='Add folder'; b.title='Add folder'}
$('#hdir').onclick=async()=>{const n=await Store.importDir();if(n<0)return;await list();toast(n?`Added ${n} project${n>1?'s':''}`:'No .takure files found')};
$('#hopen').onclick=async()=>{if(!Store.fs)return $('#hfile').click();const id=await Store.openFile();if(id===null)return;await list();open(id)};
$('#hfile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const d=JSON.parse(await f.text(),safeJSON);if(!d||!d.layers||!d.w||!d.h)throw 0;if(!d.id||(await Store.all()).some(x=>x.id==d.id))d.id=uid();d.mod=Date.now();await Store.put(d);await list();open(d.id)}catch(x){toast("Couldn't open that file")}};
addEventListener('beforeunload',e=>{if(S.doc&&S.dirty){e.preventDefault();e.returnValue=''}});
$('#grid').addEventListener('click',e=>{const c=e.target.closest('.card');if(!c)return;if(e.target.closest('[data-a=more]')){openPM(c,e.target.closest('[data-a=more]'))}else if(!e.target.isContentEditable){clearTimeout(S.ct);if(e.target.closest('.nm'))S.ct=setTimeout(()=>open(c.dataset.id),260);else open(c.dataset.id)}});
function startCardRename(n){n.contentEditable=true;n.closest('.card').draggable=false;n.focus();{const r=document.createRange();r.selectNodeContents(n);const g=getSelection();g.removeAllRanges();g.addRange(r)}n.onkeydown=k=>{if(k.key=='Enter'){k.preventDefault();n.blur()}};n.onblur=async()=>{n.contentEditable=false;const p=await Store.get(n.closest('.card').dataset.id);if(p&&n.textContent.trim()){p.name=n.textContent.trim();p.mod=Date.now();await Store.put(p)}list()}}
$('#grid').addEventListener('dblclick',e=>{const n=e.target.closest('.nm');if(!n)return;clearTimeout(S.ct);startCardRename(n)});
$('#dc').onclose=async()=>{if($('#dc').returnValue=='ok'){await Store.del(S.del);list()}};
/* ---------- Project card menu ---------- */
let PM=null;
function openPM(c,b){PM=c.dataset.id;const m=$('#pm'),r=b.getBoundingClientRect();m.hidden=false;const w=m.offsetWidth,h=m.offsetHeight;m.style.left=Math.max(4,Math.min(r.right-w,innerWidth-w-4))+'px';m.style.top=(r.bottom+h+8>innerHeight?Math.max(4,r.top-h-2):r.bottom+2)+'px'}
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#pm,#grid [data-a=more]'))$('#pm').hidden=true});
addEventListener('keydown',e=>{if(e.key=='Escape')$('#pm').hidden=true});addEventListener('resize',()=>$('#pm').hidden=true);addEventListener('scroll',()=>$('#pm').hidden=true,true);
async function dupProject(id){const d=await Store.get(id);if(!d)return;const c=JSON.parse(JSON.stringify(d));c.id=uid();c.name=d.name+' copy';c.mod=Date.now();if(!await Store.create(c,c.name))return;await list();toast('Duplicated')}
$('#pm').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;$('#pm').hidden=true;const id=PM,k=b.dataset.p;
if(k=='del'){S.del=id;$('#dc').showModal()}else if(k=='rename'){const n=$(`#grid .card[data-id="${id}"] .nm`);if(n)startCardRename(n)}else if(k=='dup')dupProject(id);else if(k=='info')showInfo(id);else if(k=='exp')openExport(id)};
async function showInfo(id){const r=Store.reg.get(id),d=await Store.get(id)||(await Store.all()).find(x=>x.id==id);if(!d)return;let sz='';try{if(r)sz=(await r.fh.getFile()).size}catch(e){}
const esc=v=>String(v).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));const kb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB';
const loc=!Store.fs?'In this browser (Save downloads a copy)':r?((r.dir?esc(r.dir)+' / ':'')+esc(r.fh.name)+(r.dir?'':'<br><small style="opacity:.6">Browsers only reveal the file name, not the full folder path</small>')):'';
const rows=[['Name',esc(d.name)],['Type',d.kind=='movie'?'Movie':'Scene'],['File location',loc],['File size',sz?kb(sz):''],['Canvas',d.w+'×'+d.h+' px'],['FPS',d.fps],[d.kind=='movie'?'Tracks':'Layers',(d.kind=='movie'?d.tracks||[]:d.layers||[]).length],['Overscan',(d.bl||0)+' px'],['Last modified',new Date(d.mod).toLocaleString()],['Project ID',esc(d.id)]].filter(x=>x[1]!=='');
$('#dib').innerHTML=rows.map(x=>`<span style="opacity:.6">${x[0]}</span><span>${x[1]}</span>`).join('');$('#di').showModal()}
/* ---------- Export: project file, current frame (PNG), animated GIF, video (WebM) ---------- */
/* video formats come from the browser's own recorder (MediaRecorder): WebM nearly everywhere, MP4 (H.264) in Chrome 126+, Safari and recent Edge. The MP4 entry only shows where the browser can record it */
const VMT={webm:['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'],mp4:['video/mp4;codecs=avc1.640028','video/mp4;codecs=avc1','video/mp4;codecs=h264','video/mp4']},vidMime=f=>window.MediaRecorder?VMT[f].find(t=>MediaRecorder.isTypeSupported(t)):null;
const XF=[['takure','Project file (.takure)'],['png','Current frame (PNG)'],['gif','Animated GIF'],['webm','Video (WebM)'],...(vidMime('mp4')?[['mp4','Video (MP4)']]:[])],X={busy:0,abort:0};
const xpHTML=p=>`<label>Name<span class="xn"><input type="text" id="${p}n" maxlength="80" autocomplete="off" placeholder="File name"><button type="button" id="${p}b" hidden title="Choose the folder and name">Browse…</button></span></label><label>Format<select id="${p}f">${XF.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label><label>Scale<select id="${p}s"><option value="0.5">50%</option><option value="1" selected>100%</option><option value="2">200%</option></select></label><label id="${p}cl" hidden>Use camera<input type="checkbox" id="${p}c" checked></label><p><span id="${p}p"></span><button type="button" id="${p}g">Export</button></p>`;
/* the Use camera option shows for a scene that has a camera layer, in every format but the project file */
const xCam=(p,d)=>{const l=$('#'+p+'cl');l.dataset.has=d&&d.kind!='movie'&&d.layers.some(x=>x.type=='camera')?'1':'';l.hidden=!(l.dataset.has&&$('#'+p+'f').value!='takure')};
/* XOUT: where this export goes. name = the file name typed in the Export panel (empty: the project's name), h = a file picked with Browse (File System Access API), written instead of a download */
let XOUT={name:'',h:null};
function dlBlob(b,n){const o=XOUT,x=n.match(/\.[^.]+$/);if(o.h)return o.h.createWritable().then(async w=>{await w.write(b);await w.close()}).catch(()=>dlBlob0(b,n));if(o.name&&x)n=o.name+x[0];dlBlob0(b,n)}
function dlBlob0(b,n){const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
/* make sure every drawing is decoded before frames are rendered */
async function xPreload(d){if(S.doc)cyDone();texLoad(d);await Promise.all([...TXR.values()].map(e=>e.ready));for(const l of d.layers)if(l.type=='raster')for(const f of framesOf(l))if(f.img){let i=IC.get(f.img);if(!i){i=new Image();i.src=f.img;IC.set(f.img,i)}if(!(i.complete&&i.naturalWidth))try{await i.decode()}catch(e){}}}
/* GIF: median-cut palette per frame (index 0 is transparent when a frame has see-through pixels) + LZW */
function gifQuant(px,n){const h=new Map();let tr=0;
for(let i=0;i<n;i++){const o=i*4;if(px[o+3]<128){tr=1;continue}const r=px[o],g=px[o+1],b=px[o+2],k=(r>>2)<<12|(g>>2)<<6|b>>2,e=h.get(k);if(e){e[1]++;e[2]+=r;e[3]+=g;e[4]+=b}else h.set(k,[k,1,r,g,b])}
const off=tr?1:0,max=256-off,boxes=[[...h.values()]],ch=(e,c)=>c==0?e[0]>>12:c==1?(e[0]>>6)&63:e[0]&63;
while(boxes.length<max){let bi=-1,bl=1;for(let i=0;i<boxes.length;i++)if(boxes[i].length>bl){bl=boxes[i].length;bi=i}if(bi<0)break;const b=boxes[bi];let best=0,br=-1;
for(let c=0;c<3;c++){let lo=63,hi=0;for(const e of b){const v=ch(e,c);if(v<lo)lo=v;if(v>hi)hi=v}if(hi-lo>br){br=hi-lo;best=c}}
b.sort((x,y)=>ch(x,best)-ch(y,best));let tot=0;for(const e of b)tot+=e[1];let acc=0,cut=1;for(let i=0;i<b.length-1;i++){acc+=b[i][1];cut=i+1;if(acc*2>=tot)break}boxes.splice(bi,1,b.slice(0,cut),b.slice(cut))}
const bx=boxes.filter(b=>b.length),bits=Math.max(2,Math.ceil(Math.log2(Math.max(bx.length+off,2)))),pal=new Uint8Array(3<<bits),map=new Map();
bx.forEach((b,i)=>{let c=0,r=0,g=0,bl=0;for(const e of b){c+=e[1];r+=e[2];g+=e[3];bl+=e[4];map.set(e[0],i+off)}const o=(i+off)*3;pal[o]=Math.round(r/c);pal[o+1]=Math.round(g/c);pal[o+2]=Math.round(bl/c)});
const idx=new Uint8Array(n);for(let i=0;i<n;i++){const o=i*4;idx[i]=px[o+3]<128?0:map.get((px[o]>>2)<<12|(px[o+1]>>2)<<6|px[o+2]>>2)}
return{pal,idx,tr,bits}}
function gifLzw(px,mc){const cl=1<<mc,eoi=cl+1,out=[];let cur=0,nb=0,size=mc+1,next=eoi+1,dict=new Map();
const put=c=>{cur|=c<<nb;nb+=size;while(nb>=8){out.push(cur&255);cur>>>=8;nb-=8}};
put(cl);let p=px[0];
for(let i=1;i<px.length;i++){const k=px[i],key=p*256+k,c=dict.get(key);if(c!==undefined){p=c;continue}
put(p);if(next==4096){put(cl);dict.clear();size=mc+1;next=eoi+1}else{if(next>=(1<<size))size++;dict.set(key,next++)}p=k}
put(p);put(eoi);if(nb>0)out.push(cur&255);
const res=new Uint8Array(out.length+Math.ceil(out.length/255)+1);let o=0;for(let i=0;i<out.length;i+=255){const n=Math.min(255,out.length-i);res[o++]=n;res.set(out.slice(i,i+n),o);o+=n}return res}
async function runExport(getDoc,fmt,sc,say,cam){X.busy=1;X.abort=0;XCAM=cam!==false;
try{say('Preparing…');const r=await getDoc();if(!r)throw 'Nothing to export';const[d,cur]=r,name=safe(d.name);
if(fmt=='takure'){dlBlob(docBlob(d),name+'.takure');say('Exported');return}
if(d.kind=='movie'){await mvRunExport(d,fmt,sc,say);return}
await xPreload(d);
const W=Math.max(1,Math.round(d.w*sc)),H=Math.max(1,Math.round(d.h*sc)),s0=d.start,T=Math.max(1,d.end-d.start+1),fps=d.fps||12,le=n=>[n&255,n>>8&255];
const fc=document.createElement('canvas');fc.width=d.w;fc.height=d.h;const fx=fc.getContext('2d',{willReadFrequently:true}),oc=document.createElement('canvas');oc.width=W;oc.height=H;const ox=oc.getContext('2d',{willReadFrequently:true});
const frame=(t,bg)=>{const q=S.doc;S.doc=d;try{paint(fx,t,0,'c')}finally{S.doc=q}ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,W,H);if(bg){ox.fillStyle=bg;ox.fillRect(0,0,W,H)}ox.drawImage(fc,0,0,W,H)};
const tick=()=>new Promise(r=>setTimeout(r)),chk=()=>{if(X.abort)throw 'Cancelled'};
if(fmt=='png'){await xVid(d,(cur==null?s0:cur)/fps);frame(cur==null?s0:cur,0);const b=await new Promise(r=>oc.toBlob(r,'image/png'));dlBlob(b,name+'.png');say('Exported');return}
if(fmt=='gif'){const fr=[];let prev=null;
for(let i=0;i<T;i++){chk();await xVid(d,(s0+i)/fps);frame(s0+i,0);const px=ox.getImageData(0,0,W,H).data;
if(prev){let same=true;for(let k=0;k<px.length;k++)if(px[k]!==prev[k]){same=false;break}if(same)continue}
prev=px;const q=gifQuant(px,W*H),mc=q.bits,dat=gifLzw(q.idx,mc);
fr.push({t:i,tr:q.tr,parts:[Uint8Array.of(0x2C,0,0,0,0,...le(W),...le(H),0x80|(q.bits-1)),q.pal,Uint8Array.of(mc),dat]});
say(`Frame ${i+1} of ${T}`);if(i%3==2)await tick()}
const out=[Uint8Array.of(71,73,70,56,57,97,...le(W),...le(H),0,0,0),Uint8Array.of(0x21,0xFF,11,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0)];
fr.forEach((f,i)=>{const nx=i+1<fr.length?fr[i+1].t:T,dl=Math.max(2,Math.round(nx*100/fps)-Math.round(f.t*100/fps));out.push(Uint8Array.of(0x21,0xF9,4,8|f.tr,...le(dl),0,0),...f.parts)});out.push(Uint8Array.of(59));
dlBlob(new Blob(out,{type:'image/gif'}),name+'.gif');say('Exported');return}
if(fmt=='webm'||fmt=='mp4'){if(!window.MediaRecorder||!oc.captureStream)throw 'Video export is not supported in this browser';
const mt=vidMime(fmt);if(!mt)throw 'Video export is not supported in this browser';
await audPrep(d);const bg=d.bg?0:'#ffffff',st=audStream(oc.captureStream(0),d),tk=st.getVideoTracks()[0],rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:Math.round(clamp(W*H*fps*.15,2e6,4e7))}),parts=[];
rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};const fin=new Promise(r=>rec.onstop=r),req=()=>tk.requestFrame&&tk.requestFrame(),wait=t=>new Promise(r=>setTimeout(r,Math.max(0,t-performance.now())));
await xVid(d,s0/fps);frame(s0,bg);rec.start();audRun(d,s0);const t0=performance.now();
try{for(let i=0;i<T;i++){chk();await xVid(d,(s0+i)/fps);frame(s0+i,bg);req();say(`Recording ${Math.round(i/T*100)}%`);await wait(t0+(i+1)*1000/fps)}req()}finally{if(rec.state!='inactive')rec.stop();audioStop()}
await fin;chk();dlBlob(new Blob(parts,{type:'video/'+fmt}),name+'.'+fmt);say('Exported')}
}catch(e){say(typeof e=='string'?e:"Couldn't export");if(typeof e!='string')console.error(e)}finally{X.busy=0;XCAM=true}}
/* Export pauses playback (the export draws the frames itself) */
const xStop=()=>{if(S.play)play();if(MV.on&&MV.play&&typeof mvStop=='function')mvStop()};
const XEXT={takure:['.takure','Takure project','application/octet-stream'],png:['.png','PNG image','image/png'],gif:['.gif','GIF animation','image/gif'],webm:['.webm','WebM video','video/webm'],mp4:['.mp4','MP4 video','video/mp4']};
function xBind(p,getDoc){const f=$('#'+p+'f'),sc=$('#'+p+'s'),g=$('#'+p+'g'),o=$('#'+p+'p'),n=$('#'+p+'n'),br=$('#'+p+'b');const cl=$('#'+p+'cl'),cc=$('#'+p+'c');let h=null;
if(window.showSaveFilePicker)br.hidden=false;n.oninput=()=>{h=null};
f.onchange=()=>{sc.disabled=f.value=='takure';cl.hidden=!(cl.dataset.has&&f.value!='takure');h=null};
br.onclick=async()=>{const[e,t,m]=XEXT[f.value]||XEXT.png;try{h=await showSaveFilePicker({id:'takure-export',suggestedName:safe(n.value.trim()||n.placeholder||'Untitled')+e,types:[{description:t,accept:{[m]:[e]}}]});n.value=h.name.replace(/\.[^.]+$/,'')}catch(x){h=null}};
g.onclick=async()=>{if(X.busy)return;xStop();g.disabled=true;XOUT={name:n.value.trim()?safe(n.value.trim()):'',h};try{await runExport(getDoc,f.value,+sc.value,t=>o.textContent=t,cl.hidden?true:cc.checked)}finally{XOUT={name:'',h:null};g.disabled=false}}}
/* the project's name is the placeholder of the Name field until one is typed */
const xPh=(p,name)=>{const n=$('#'+p+'n');if(n)n.placeholder=name||'File name'};
$('#dx_b').innerHTML=xpHTML('dx_');$('#s_xp').innerHTML=xpHTML('sx_');
xBind('dx_',async()=>{const d=await Store.get(S.xid);return d?[mig2(migrate(d)),null]:null});
xBind('sx_',async()=>{if(!S.doc&&MV.on&&MV.d){await mvSave();return[MV.d,MV.T]}if(!S.doc)return null;commitFloat();return[S.doc,S.cur]});
function openExport(id,k){S.xid=id;const mk=(k||(($('#grid .card[data-id="'+id+'"]')||{dataset:{}}).dataset.k))=='movie',fo=$('#dx_f');[...fo.options].forEach(o=>{o.hidden=o.disabled=mk&&o.value=='gif'});if(fo.selectedOptions[0]&&fo.selectedOptions[0].disabled)fo.value='takure';const n=$(`#grid .card[data-id="${id}"] .nm`);$('#dx_t').textContent='Export'+(n?' “'+n.textContent+'”':'');xPh('dx_',n&&n.textContent);$('#dx_n').value='';$('#dx_p').textContent='';$('#dx_s').disabled=$('#dx_f').value=='takure';$('#dx_g').disabled=false;xCam('dx_',null);Store.get(id).then(d=>{if(d&&S.xid==id)xCam('dx_',d)}).catch(()=>{});$('#dx').showModal()}
$('#dx').addEventListener('close',()=>{X.abort=1});$('#ds').addEventListener('close',()=>{X.abort=1});

/* ---------- Scenes + movies: home library (type icons, drag order, list / grid) and the movie editor ---------- */
Object.assign(I,{scn:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-4.5 4 3.5 3-2.5 6 4"/>',mov:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',vgrid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',vlist:'M4 6h16M4 12h16M4 18h16',chl:'M15 6l-6 6 6 6',chr:'M9 6l6 6-6 6'});I.act='<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M7 10l2-1.2V16M14 11.2v.01M14 14.8v.01"/>';
let HOME_VIEW='grid',HOME_ORD=[];try{HOME_VIEW=localStorage.getItem('takure.hview')=='list'?'list':'grid';HOME_ORD=JSON.parse(localStorage.getItem('takure.order')||'[]')}catch(e){}
const nsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const ordSort=ps=>ps.sort((a,b)=>{const i=HOME_ORD.indexOf(a.id),j=HOME_ORD.indexOf(b.id);return i<0&&j<0?b.mod-a.mod:i<0?-1:j<0?1:i-j});
function hvUpd(){const b=$('#hv');b.innerHTML=ic(HOME_VIEW=='list'?'vgrid':'vlist');b.title=HOME_VIEW=='list'?'Grid view':'List view'}
$('#hv').onclick=()=>{HOME_VIEW=HOME_VIEW=='list'?'grid':'list';nsSet('takure.hview',HOME_VIEW);list()};
let DG=null;const GR=$('#grid');
GR.addEventListener('dragstart',e=>{const c=e.target.closest('.card');if(!c||!c.draggable)return e.preventDefault();DG=c;c.classList.add('dg');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',c.dataset.id)});
GR.addEventListener('dragover',e=>{if(!DG)return;e.preventDefault();const c=e.target.closest('.card');if(!c||c==DG)return;const r=c.getBoundingClientRect(),af=HOME_VIEW=='list'?e.clientY>r.top+r.height/2:e.clientX>r.left+r.width/2;c.parentNode.insertBefore(DG,af?c.nextSibling:c)});
GR.addEventListener('dragend',()=>{if(!DG)return;DG.classList.remove('dg');DG=null;HOME_ORD=$$('#grid .card').map(c=>c.dataset.id);nsSet('takure.order',JSON.stringify(HOME_ORD))});

/* middle mouse button pans the toolbars (their scroll bars are hidden) */
{let D=null;document.addEventListener('pointerdown',e=>{if(e.button!=1)return;const el=e.target.closest('#top,#tb,#mvb,#sub');if(!el)return;e.preventDefault();D={el,x:e.clientX,y:e.clientY,sl:el.scrollLeft,st:el.scrollTop};el.classList.add('mpan');try{el.setPointerCapture(e.pointerId)}catch(x){}});
document.addEventListener('pointermove',e=>{if(!D)return;D.el.scrollLeft=D.sl-(e.clientX-D.x);D.el.scrollTop=D.st-(e.clientY-D.y)});
for(const t of['pointerup','pointercancel'])document.addEventListener(t,()=>{if(D){D.el.classList.remove('mpan');D=null}});
document.addEventListener('mousedown',e=>{if(e.button==1&&e.target.closest('#top,#tb,#mvb,#sub'))e.preventDefault()})}
