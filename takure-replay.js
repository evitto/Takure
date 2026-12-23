/* Takure Animate: Replay (issue #156). Loaded by takure-animate.html only, after takure-core.js.
   Records what the user sees as small events inside the project (doc.rp), plays them back at a fixed framing (whole canvas, no zoom / pan / rotation / mirror) and exports an MP4.
   Only commits are recorded: a changed region of a drawing as a WebP crop, layer / canvas changes as small JSON, and playhead moves. No video is stored.
   Event = [ms since the previous event, kind, ...]:  I fid x y w h url full | X fid | L layer (object, no picture data) | O [layer ids] | D {w,h,bg,fps,bl,start,end,n} | C frame */
(()=>{
const CAP=1200,/* longest pause kept in a replay (ms) */FPS=30,AUTO=60000;
const strip=(k,v)=>k=='img'&&typeof v=='string'?1:v,lj=l=>JSON.stringify(l,strip);
const props=d=>JSON.stringify({w:d.w,h:d.h,bg:d.bg,fps:d.fps,bl:d.bl,start:d.start,end:d.end,n:d.n});
const rasterFrames=d=>d.layers.filter(l=>l.type=='raster').flatMap(framesOf);
const cvOf=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const dec=async s=>{const i=new Image();i.src=s;await i.decode();const c=cvOf(i.naturalWidth,i.naturalHeight);c.getContext('2d').drawImage(i,0,0);return c};
/* ---------- recording ---------- */
let rec=null;
const on=()=>!!(S.doc&&S.doc.rp&&S.doc.rp.on);
function base(){const d=S.doc;rec={id:d.id,im:new Map(),ls:new Map(d.layers.map(l=>[l.id,lj(l)])),ord:d.layers.map(l=>l.id).join(),pr:props(d),cur:S.cur,t:Date.now(),q:0,full:0,tm:0,pre:new Set(d.rp.s0.ids)};for(const f of rasterFrames(d))if(f.img)rec.im.set(f.id,f.img)}
function rpStart(){const d=S.doc;d.rp={v:1,on:1,t0:Date.now(),s0:{d:JSON.parse(props(d)),L:d.layers.map(l=>JSON.parse(lj(l))),ids:rasterFrames(d).map(f=>f.id),c:S.cur},ev:[],b:{}};base();save()}
function rpStop(){if(S.doc)delete S.doc.rp;rec=null;save()}
/* the part of b that differs from a (same size), as [x,y,w,h]; null = identical, 'full' = other size */
function diff(a,b){if(a.width!=b.width||a.height!=b.height)return'full';const w=a.width,h=a.height,p=new Uint32Array(a.getContext('2d').getImageData(0,0,w,h).data.buffer),q=new Uint32Array(b.getContext('2d').getImageData(0,0,w,h).data.buffer);let x0=w,y0=h,x1=-1,y1=-1;for(let y=0;y<h;y++){const o=y*w;for(let x=0;x<w;x++)if(p[o+x]!==q[o+x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y}}return x1<0?null:[x0,y0,x1-x0+1,y1-y0+1]}
const crop=(c,r)=>{const k=cvOf(r[2],r[3]);k.getContext('2d').drawImage(c,r[0],r[1],r[2],r[3],0,0,r[2],r[3]);return k.toDataURL('image/webp',.85)};
async function run(){const d=S.doc,rp=d&&d.rp;if(!d||!rec||rec.id!==d.id||!rp||!rp.on)return;const full=rec.full;rec.full=0;const out=[],cur=S.cur;
let frames=null;
if(full){const pr=props(d);if(pr!==rec.pr){out.push(['D',JSON.parse(pr)]);rec.pr=pr}
const ids=new Set();for(const l of d.layers){ids.add(l.id);const j=lj(l);if(rec.ls.get(l.id)!==j){out.push(['L',JSON.parse(j)]);rec.ls.set(l.id,j)}}for(const id of[...rec.ls.keys()])if(!ids.has(id))rec.ls.delete(id);
const ord=d.layers.map(l=>l.id).join();if(ord!==rec.ord){out.push(['O',d.layers.map(l=>l.id)]);rec.ord=ord}
frames=rasterFrames(d).map(f=>[f.id,f.img])}
if(frames){const seen=new Set(),keep=(id,a)=>{if(a&&rec.pre.has(id)&&!(id in rp.b))rp.b[id]=a};
for(const[id,s]of frames){seen.add(id);const a=rec.im.get(id);if(a===s||(!a&&!s))continue;
if(!s){keep(id,a);out.push(['X',id]);rec.im.delete(id);continue}
const nw=await dec(s);let r=a?diff(await dec(a),nw):'full';rec.im.set(id,s);if(!r)continue;keep(id,a);
if(r=='full')out.push(['I',id,0,0,nw.width,nw.height,nw.toDataURL('image/webp',.85),1]);else out.push(['I',id,r[0],r[1],r[2],r[3],crop(nw,r),0])}
for(const[id,a]of[...rec.im])if(!seen.has(id)){keep(id,a);rec.im.delete(id)}}
if(cur!==rec.cur){out.push(['C',cur]);rec.cur=cur}
if(!S.doc||S.doc.id!==rec.id||S.doc.rp!==rp||!rp.on)return;
const now=Date.now();let dt=Math.min(now-rec.t,6e5);rec.t=now;for(const e of out){rp.ev.push([dt,...e]);dt=0}
if(out.length)save()}
async function commit(){if(!rec)return;if(rec.q){rec.again=1;return}rec.q=1;try{do{rec.again=0;await run()}while(rec.again)}catch(e){console.error('replay',e)}finally{rec.q=0}}
const later=()=>{if(rec&&!rec.tm)rec.tm=setTimeout(()=>{if(rec)rec.tm=0;commit()},0)};
/* hooks used by the core: save() (every committed change, undo and redo) and renderNow() (playhead moves) */
window.rpSave=()=>{if(!on())return;if(!rec||rec.id!==S.doc.id)base();rec.full=1;later()};
window.rpNav=()=>{if(!rec||rec.id!==S.doc.id||!on()||S.cur===rec.cur)return;later()};
/* a project that was opened with recording on keeps recording */
setInterval(()=>{if(on()&&(!rec||rec.id!==S.doc.id))base()},1000);
const rpSize=()=>{const rp=S.doc&&S.doc.rp;if(!rp)return 0;let n=JSON.stringify(rp.s0).length;for(const e of rp.ev){n+=24;for(const x of e)if(typeof x=='string')n+=x.length;else if(Array.isArray(x))n+=x.length*4;else if(x&&typeof x=='object')n+=JSON.stringify(x).length}for(const k in rp.b)n+=rp.b[k].length;return n};
const fmtSize=n=>n<1e3?n+' B':n<1e6?(n/1e3).toFixed(1)+' KB':(n/1e6).toFixed(1)+' MB';
/* ---------- playback ---------- */
let R=null;
const reset=()=>{const rp=R.rp,s=rp.s0.d;R.doc={...s,layers:[],aud:R.live.aud,pal:R.live.pal};R.lj=new Map();R.cv=new Map();R.i=0;R.cur=rp.s0.c!=null?rp.s0.c:s.start||0;R.tok++;for(const j of rp.s0.L)upsert(j)};
function upsert(j){let l;try{l=JSON.parse(typeof j=='string'?j:JSON.stringify(j))}catch(e){return}for(const f of framesOf(l))if(f.img)f.img='rp:'+f.id;const k=R.doc.layers.findIndex(x=>x.id==l.id);if(k<0)R.doc.layers.push(l);else R.doc.layers[k]=l}
const liveFrame=id=>{for(const f of rasterFrames(R.live))if(f.id==id)return f;return null};
async function initOf(id){let c=R.in.get(id);if(c!==undefined&&c!==0)return c;const s=R.rp.b[id]||(liveFrame(id)||{}).img;c=s?await dec(s):null;R.in.set(id,c);R.dirty=1;if(!playing)requestAnimationFrame(()=>{if(R&&R.dirty&&!busy){R.dirty=0;drawTo(q('#rp_cv'))}});return c}
function rimg(s){if(typeof s!='string'||s.slice(0,3)!='rp:')return null;const id=s.slice(3);if(R.cv.has(id))return R.cv.get(id);const c=R.in.get(id);if(c===undefined){R.in.set(id,0);initOf(id)}return c||null}
async function apply(e,bm){const k=e[1];
if(k=='I'){const id=e[2],[x,y,w,h]=[e[3],e[4],e[5],e[6]];let c;if(e[8]){c=cvOf(w,h)}else{c=R.cv.get(id);if(!c){const o=await initOf(id);c=cvOf(o?o.width:w,o?o.height:h);if(o)c.getContext('2d').drawImage(o,0,0)}}
const g=c.getContext('2d');g.clearRect(x,y,w,h);g.drawImage(bm,x,y);R.cv.set(id,c)}
else if(k=='X')R.cv.set(e[2],null);
else if(k=='L')upsert(e[2]);
else if(k=='O'){const ids=e[2],m=new Map(R.doc.layers.map(l=>[l.id,l]));R.doc.layers=ids.map(i=>m.get(i)).filter(Boolean)}
else if(k=='D')Object.assign(R.doc,e[2]);
else if(k=='C')R.cur=e[2]}
const bmp=u=>fetch(u).then(r=>r.blob()).then(createImageBitmap);
async function stepTo(k){const tok=R.tok;while(R.i<k&&R.tok==tok){const end=Math.min(k,R.i+24),es=R.rp.ev.slice(R.i,end),bms=await Promise.all(es.map(e=>e[1]=='I'?bmp(e[7]):null));if(R.tok!=tok)return;for(let j=0;j<es.length;j++){await apply(es[j],bms[j]);if(bms[j])bms[j].close()}R.i=end}}
const idxAt=t=>{let lo=0,hi=R.T.length;while(lo<hi){const m=lo+hi>>1;if(R.T[m]<=t)lo=m+1;else hi=m}return lo};
function drawTo(c){const d=R.doc,q=S.doc,qi=window.img,qx=XCAM;if(!d)return;if(c.width!=d.w||c.height!=d.h){c.width=d.w;c.height=d.h}S.doc=d;window.img=rimg;XCAM=false;try{paint(c.getContext('2d'),R.cur,0,'c')}catch(e){console.error('replay',e)}finally{S.doc=q;window.img=qi;XCAM=qx}}
/* ---------- dialog ---------- */
const ST='#rpd{width:min(900px,96vw);padding:0}#rpd header{display:flex;justify-content:space-between;align-items:center;padding:8px 8px 8px 14px;border-bottom:1px solid var(--b);color:var(--a);font-weight:600}#rpd .rpv{display:flex;justify-content:center;align-items:center;padding:10px;background:repeating-conic-gradient(#8884 0 25%,#0000 0 50%) 0 0/16px 16px}#rpd canvas{max-width:100%;max-height:56vh;background:#0000;box-shadow:0 0 0 1px var(--b)}#rpd .rpc{display:flex;gap:8px;align-items:center;padding:8px 12px;flex-wrap:wrap}#rpd .rpc input[type=range]{flex:1;min-width:120px}#rpd .rpc span{min-width:92px;font-variant-numeric:tabular-nums}#rpd .rpm{padding:0 14px 10px;min-height:1.4em;opacity:.8}';
document.head.insertAdjacentHTML('beforeend','<style>'+ST+'</style>');
document.body.insertAdjacentHTML('beforeend','<dialog id="rpd"><header>Replay<button id="rp_x">Close</button></header><div class="rpv"><canvas id="rp_cv"></canvas></div><div class="rpc"><button id="rp_p" class="tx">Play</button><input type="range" id="rp_s" min="0" max="1000" value="0"><span id="rp_t">0:00 / 0:00</span><select id="rp_sp" title="Speed"><option value="0">Auto (about 1 min)</option><option value="1">1×</option><option value="2">2×</option><option value="4">4×</option><option value="8">8×</option><option value="16">16×</option><option value="32">32×</option><option value="64">64×</option></select><button id="rp_e" class="tx">Export MP4</button></div><p class="rpm" id="rp_m"></p></dialog>');
document.querySelector('#ds nav [data-s=Export]').insertAdjacentHTML('beforebegin','<button data-s="Replay">Replay</button>');
document.querySelector('#ds [data-p=Export]').insertAdjacentHTML('beforebegin','<section data-p="Replay" hidden><label>Record progress<input type="checkbox" id="s_rp"></label><p class="hint">Records every change on the canvas, frame and layer switches, resizing and overscan, as small steps saved in this project (not a video). Zoom, pan and rotation are not recorded. Turning it off erases the recording; turning it on again starts a new one.</p><p><span>Recording size</span><span id="s_rpz">-</span></p><p><span>Replay</span><button type="button" class="tx" id="s_rpo">Open</button></p></section>');
const q=s=>document.querySelector(s);
function rpUi(){const d=S.doc,on_=on();q('#s_rp').disabled=!d;q('#s_rp').checked=on_;q('#s_rpo').disabled=!on_||!d.rp.ev.length;q('#s_rpz').textContent=d?(d.rp?fmtSize(rpSize()):'Not recording'):'Open a project first'}
const oS=window.openSettings;window.openSettings=function(){oS.apply(this,arguments);rpUi()};
setInterval(()=>{if(q('#ds').open&&q('#ds [data-p=Replay]:not([hidden])'))rpUi()},1500);
q('#s_rp').onchange=e=>{if(!S.doc)return;if(e.target.checked){rpStart();toast('Recording progress')}else{if(S.doc.rp&&S.doc.rp.ev.length&&!confirm('Turn off progress recording? This erases the recording so far. Turning it on again starts a new one.')){e.target.checked=true;return}rpStop()}rpUi()};
const fmtT=ms=>{const s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const sp=()=>{const v=+q('#rp_sp').value;return v||Math.max(1,R.total/AUTO)};
let raf=0,last=0,playing=false;
function label(){const s=sp();q('#rp_t').textContent=fmtT(R.vt/s)+' / '+fmtT(R.total/s);q('#rp_s').value=R.total?Math.round(R.vt/R.total*1000):0;q('#rp_p').textContent=playing?'Pause':'Play'}
let busy=false;
async function goTo(t){if(busy){R.want=t;return}busy=true;try{do{const tt=R.want!=null?R.want:t;R.want=null;R.vt=Math.max(0,Math.min(R.total,tt));const k=idxAt(R.vt);if(k<R.i)reset();await stepTo(k);t=R.vt}while(R.want!=null)}finally{busy=false}if(!R)return;drawTo(q('#rp_cv'));label()}
function loop(now){raf=0;if(!playing||!R)return;const dt=Math.min(100,now-last);last=now;if(!busy){const t=R.vt+dt*sp();if(t>=R.total){playing=false;goTo(R.total)}else goTo(t)}if(R.dirty&&!busy){R.dirty=0;drawTo(q('#rp_cv'))}if(playing)raf=requestAnimationFrame(loop)}
function play(on_){playing=on_;if(on_){if(R.vt>=R.total)goTo(0);last=performance.now();raf||(raf=requestAnimationFrame(loop))}label()}
function open_(){const d=S.doc;if(!d||!d.rp)return;const rp=d.rp;R={rp,live:d,in:new Map(),tok:0,dirty:0,want:null,vt:0};let t=0;R.T=rp.ev.map(e=>t+=Math.min(e[0],CAP));R.total=t+(rp.ev.length?800:0);reset();q('#ds').close();q('#rp_m').textContent='';q('#rpd').showModal();q('#rp_e').disabled=false;goTo(0)}
q('#s_rpo').onclick=open_;q('#rp_p').onclick=()=>R&&play(!playing);q('#rp_s').oninput=e=>{if(!R)return;const t=+e.target.value/1000*R.total;play(false);return goTo(t)};q('#rp_sp').onchange=()=>{R&&label()};
q('#rp_x').onclick=()=>{if(R&&R.exp){R.exp.stop=1;return}q('#rpd').close()};q('#rpd').addEventListener('close',()=>{playing=false;if(R)R.tok++;R=null;openSettings();setTab('Replay')});
/* ---------- MP4 export ---------- */
q('#rp_e').onclick=async()=>{if(!R||R.exp)return;const mt=vidMime('mp4');if(!window.MediaRecorder||!mt)return q('#rp_m').textContent='MP4 export is not supported in this browser';
play(false);const d0=R.doc,k=Math.min(1,1920/Math.max(d0.w,d0.h)),W=Math.max(2,Math.round(d0.w*k/2)*2),H=Math.max(2,Math.round(d0.h*k/2)*2),oc=cvOf(W,H),ox=oc.getContext('2d'),fc=cvOf(d0.w,d0.h),bg=d0.bg?0:'#ffffff',ex=R.exp={stop:0},s=sp(),step=1000/FPS*s,n=Math.ceil(R.total/step);
const shot=()=>{drawTo(fc);ox.setTransform(1,0,0,1,0,0);ox.clearRect(0,0,W,H);if(bg){ox.fillStyle=bg;ox.fillRect(0,0,W,H)}ox.drawImage(fc,0,0,W,H)};
q('#rp_e').disabled=true;q('#rp_x').textContent='Cancel';const parts=[];let rc;
try{const st=oc.captureStream(0),tk=st.getVideoTracks()[0];rc=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:Math.round(Math.max(2e6,Math.min(2e7,W*H*FPS*.12)))});rc.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};const fin=new Promise(r=>rc.onstop=r),wait=t=>new Promise(r=>setTimeout(r,Math.max(0,t-performance.now())));
reset();await stepTo(0);shot();rc.start();const t0=performance.now();
for(let i=0;i<n&&!ex.stop;i++){R.vt=Math.min(R.total,i*step);await stepTo(idxAt(R.vt));shot();tk.requestFrame&&tk.requestFrame();q('#rp_m').textContent='Recording '+Math.round(i/n*100)+'%';await wait(t0+(i+1)*1000/FPS)}
tk.requestFrame&&tk.requestFrame();if(rc.state!='inactive')rc.stop();await fin;
if(ex.stop)q('#rp_m').textContent='Cancelled';else{dlBlob(new Blob(parts,{type:'video/mp4'}),safe(S.doc.name)+' replay.mp4');q('#rp_m').textContent='Exported'}}
catch(e){console.error('replay',e);q('#rp_m').textContent="Couldn't export";if(rc&&rc.state!='inactive')rc.stop()}
finally{R&&(R.exp=null);q('#rp_e').disabled=false;q('#rp_x').textContent='Close';if(R)goTo(R.vt)}};
})();
