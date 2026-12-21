'use strict';
/* Takure Paint, part 1: utilities, state, storage, gallery, view, compositing, history, layers, panels, input.
   Takure Paint is its own app: it does not use takure-core.* . The other parts (takure-paint-*.js) load after this file. */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const cx=(c,o)=>c.getContext('2d',o);
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function h(tag,at,...kids){const e=document.createElement(tag);for(const k in at||{}){const v=at[k];if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.slice(0,2)==='on')e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}for(const c of kids.flat())if(c!=null)e.append(c.nodeType?c:document.createTextNode(c));return e}
const IC={paint:'<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',vmore:'<g fill="currentColor" stroke="none"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></g>',vgrid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',vlist:'<path d="M4 6h16M4 12h16M4 18h16"/>',set:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',gallery:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
actions:'<path d="M14.7 6.3a4 4 0 0 0-5 5L3.5 17.5a2 2 0 0 0 3 3l6.2-6.2a4 4 0 0 0 5-5l-2.5 2.5-2.2-.6-.6-2.2z"/>',
adjust:'<path d="M4 20L16 8"/><path d="M14 6l4 4"/><path d="M18 3v3M16.5 4.5h3M6 5v2M5 6h2M20 14v2M19 15h2"/>',
sel:'<rect x="3.5" y="3.5" width="17" height="17" rx="2" stroke-dasharray="3 3"/>',
xf:'<path d="M5 3l14 8-6 2-2 6z"/>',
brush:'<path d="M18.5 3.5l2 2-9 9-3-3z"/><path d="M8.5 11.5c-3 0-5 2-5 5 0 2-1 3-2 4 4 1 9 0 9-4"/>',
smudge:'<path d="M9 21c-3-2-4-5-2-8l2-3c1-1 2 0 2 1v2l2-4c1-1 3 0 2 2l-1 3 3-3c1-1 3 0 2 2l-2 4c-1 3-3 6-8 6z"/>',
erase:'<path d="M3 17l9-9 6 6-6 6H7z"/><path d="M9 21h11"/>',
layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',redo:'<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
fill:'<path d="M5 11l7-7 7 7-6 6a2 2 0 0 1-3 0z"/><path d="M20 15c1 2 2 3 2 4a2 2 0 0 1-4 0c0-1 1-2 2-4z"/>',
pick:'<path d="M20 4a2.8 2.8 0 0 0-4 0l-3 3-1-1-2 2 6 6 2-2-1-1 3-3a2.8 2.8 0 0 0 0-4z"/><path d="M11 10l-7 7v3h3l7-7"/>',
text:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',plus:'<path d="M12 5v14M5 12h14"/>',
trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
close:'<path d="M6 6l12 12M18 6L6 18"/>',check:'<path d="M5 12l5 5 9-10"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
grip:'<path d="M5 9h14M5 15h14"/>',imp:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',ref:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-4.5 4 3.5 3-2.5 6 4"/>',
flipH:'<path d="M12 3v18"/><path d="M8 7L3 17h5zM16 7l5 10h-5z"/>',flipV:'<path d="M3 12h18"/><path d="M7 8l10 0-5-5zM7 16h10l-5 5z"/>',
inv:'<path d="M4 12h16M12 4v16" stroke-dasharray="2 3"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${IC[n]||''}</svg>`;
const BLEND=[['Normal','source-over','N'],['Multiply','multiply','M'],['Darken','darken','D'],['Color burn','color-burn','CB'],['Lighten','lighten','L'],['Screen','screen','S'],['Color dodge','color-dodge','CD'],['Add','lighter','A'],['Overlay','overlay','O'],['Soft light','soft-light','SL'],['Hard light','hard-light','HL'],['Difference','difference','Df'],['Exclusion','exclusion','Ex'],['Hue','hue','H'],['Saturation','saturation','Sa'],['Color','color','C'],['Luminosity','luminosity','Lu']];
const bmShort=v=>(BLEND.find(b=>b[1]===v)||BLEND[0])[2];
function note(m,ms=2200){const t=h('div',{},m);$('#toast').append(t);setTimeout(()=>t.remove(),ms)}
/* ---------- settings ---------- */
const SET0={finger:true,gestures:true,rh:false,curve:1,pickLayer:false,qs:true,qsMs:600,erHold:150,ring:true,theme:'dark'};
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const P={doc:null,tool:'brush',view:{x:0,y:0,z:1,r:0},set:{...SET0,...lsGet('takure.paint.set',{})},hist:[],hi:0,need:1,ovn:1,live:null,sel:null,editMask:false,penSeen:false,hov:null,space:false,gest:null,scr:{},clipb:null,col:{h:.58,s:.65,b:.85},colHist:lsGet('takure.paint.colhist',[])};
try{const th=localStorage.getItem('takure.theme');if(th==='light'||th==='dark')P.set.theme=th}catch(e){}
const T={}; /* tool objects: T.name={down,move,up,cancel,over,enter,leave,bar,cursor} */
function saveSet(){lsSet('takure.paint.set',P.set);try{localStorage.setItem('takure.theme',P.set.theme)}catch(e){}applySet()}
function applySet(){document.documentElement.dataset.theme=P.set.theme==='light'?'light':'dark';document.body.classList.toggle('rh',!!P.set.rh);P.bgc=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()||'#1a1a1c';P.need=1}
/* ---------- storage (IndexedDB, own database) ---------- */
const DB={db:null,mem:new Map(),async open(){if(this.db||this.fail)return this.db;try{this.db=await new Promise((ok,no)=>{const r=indexedDB.open('takure-paint',1);r.onupgradeneeded=()=>r.result.createObjectStore('art',{keyPath:'id'});r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}catch(e){this.fail=1;note('Storage is not available: artworks stay in memory until the page closes',4000)}return this.db},
async tx(m,fn){const d=await this.open();if(!d)return fn(null);return new Promise((ok,no)=>{const t=d.transaction('art',m),s=t.objectStore('art');let res;const rq=fn(s);if(rq)rq.onsuccess=()=>res=rq.result;t.oncomplete=()=>ok(res);t.onerror=()=>no(t.error);t.onabort=()=>no(t.error)})},
async all(){if(this.fail)return[...this.mem.values()];return await this.tx('readonly',s=>s.getAll())||[]},
async get(id){if(this.fail)return this.mem.get(id);return this.tx('readonly',s=>s.get(id))},
async put(r){if(this.fail){this.mem.set(r.id,r);return}return this.tx('readwrite',s=>s.put(r))},
async del(id){if(this.fail){this.mem.delete(id);return}return this.tx('readwrite',s=>s.delete(id))}};
const toBlob=(c,t='image/png',q)=>new Promise(r=>c.toBlob(r,t,q));
const fromBlob=async(b,w,hh)=>{const bm=await createImageBitmap(b);const c=mk(w||bm.width,hh||bm.height);cx(c).drawImage(bm,0,0);bm.close&&bm.close();return c};
/* ---------- document model ---------- */
const maxLayers=d=>clamp(Math.floor(120e6/(d.w*d.h)),2,100);
function newLayer(d,name){return{id:uid(),name:name||'Layer',cv:mk(d.w,d.h),vis:true,op:1,blend:'source-over',lock:false,clip:false,mask:null,maskOn:true,ref:false,txt:null,blob:null,mblob:null,dirty:true}}
function makeDoc(o){const d={id:uid(),name:o.name||'Untitled',w:o.w,h:o.h,bg:o.bg||'#ffffff',bgOn:true,layers:[],act:0,created:Date.now(),mod:Date.now(),sels:[],pal:null};d.layers.push(newLayer(d,'Layer 1'));d.guide=guideDef(d);return d}
const layerMeta=l=>({id:l.id,name:l.name,vis:l.vis,op:l.op,blend:l.blend,lock:l.lock,clip:l.clip,maskOn:l.maskOn,ref:l.ref,txt:l.txt})
async function serialize(d){for(const l of d.layers){if(l.dirty||!l.blob){l.blob=await toBlob(l.cv);l.dirty=false}if(l.mask&&(l.mdirty||!l.mblob)){l.mblob=await toBlob(l.mask);l.mdirty=false}if(!l.mask)l.mblob=null}
 const sels=[];for(const s of d.sels){if(!s.blob)s.blob=await toBlob(s.cv);sels.push({name:s.name,blob:s.blob})}
 const th=await thumb(d);
 return{id:d.id,name:d.name,w:d.w,h:d.h,bg:d.bg,bgOn:d.bgOn,act:d.act,created:d.created,mod:d.mod,guide:d.guide,pal:d.pal,thumb:th,sels,layers:d.layers.map(l=>({...layerMeta(l),png:l.blob,mask:l.mblob}))}}
async function hydrate(r){const d={id:r.id,name:r.name,w:r.w,h:r.h,bg:r.bg,bgOn:r.bgOn,act:r.act||0,created:r.created,mod:r.mod,layers:[],sels:[],guide:r.guide,pal:r.pal};
 for(const m of r.layers){const l=newLayer(d,m.name);Object.assign(l,{id:m.id,vis:m.vis,op:m.op,blend:m.blend,lock:m.lock,clip:m.clip,maskOn:m.maskOn,ref:m.ref,txt:m.txt});l.cv=await fromBlob(m.png,d.w,d.h);l.blob=m.png;l.dirty=false;if(m.mask){l.mask=await fromBlob(m.mask,d.w,d.h);l.mblob=m.mask}d.layers.push(l)}
 for(const s of r.sels||[])d.sels.push({name:s.name,cv:await fromBlob(s.blob,d.w,d.h),blob:s.blob});
 if(!d.layers.length)d.layers.push(newLayer(d,'Layer 1'));d.act=clamp(d.act,0,d.layers.length-1);if(!d.guide)d.guide=guideDef(d);return d}
async function thumb(d){const s=Math.min(1,320/Math.max(d.w,d.h)),c=mk(d.w*s,d.h*s),x=cx(c);const f=mk(d.w,d.h);composeTo(cx(f),d,{exp:true});x.imageSmoothingQuality='high';x.drawImage(f,0,0,c.width,c.height);return toBlob(c,'image/png')}
let saveT=0,saving=false;
function changed(){if(!P.doc)return;P.doc.mod=Date.now();P.unsaved=true;clearTimeout(saveT);saveT=setTimeout(saveNow,1500)}
async function saveNow(){clearTimeout(saveT);if(!P.doc||!P.unsaved||saving)return;saving=true;P.unsaved=false;try{await DB.put(await serialize(P.doc))}catch(e){P.unsaved=true;note('Could not save: '+(e&&e.message||e),4000)}saving=false;if(P.unsaved)saveT=setTimeout(saveNow,500)}
addEventListener('pagehide',()=>{saveNow()});document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});
/* ---------- gallery ---------- */
let HV='grid',ORD=[],GURL=[];try{HV=localStorage.getItem('takure.hview')=='list'?'list':'grid';ORD=JSON.parse(localStorage.getItem('takure.paint.order')||'[]')}catch(e){}
const nsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function hvUpd(){const b=$('#hv');b.innerHTML=ic(HV=='list'?'vgrid':'vlist');b.title=HV=='list'?'Grid view':'List view'}
async function gallery(){const g=$('#grid');GURL.forEach(u=>URL.revokeObjectURL(u));GURL=[];const all=await DB.all();
 all.sort((a,b)=>{const i=ORD.indexOf(a.id),j=ORD.indexOf(b.id);return i<0&&j<0?b.mod-a.mod:i<0?-1:j<0?1:i-j});
 g.className=HV=='list'?'ls':'';hvUpd();
 g.innerHTML=all.map(r=>{const u=r.thumb?URL.createObjectURL(r.thumb):'';if(u)GURL.push(u);
  return `<div class="card" draggable="true" data-id="${r.id}">${u?`<img src="${u}" alt="" draggable="false">`:'<div class="ph ck"></div>'}<span class="kd" title="Painting">${ic('paint')}<b>P</b></span><div class="ci"><div class="tx"><span class="nm" title="Rename">${esc(r.name)}</span><small>${new Date(r.mod).toLocaleDateString()} · ${r.w}×${r.h}<br>${r.layers.length} layer${r.layers.length==1?'':'s'}</small></div><button data-a="more" title="Options">${ic('vmore')}</button></div></div>`}).join('')||'<small>Create a canvas with +, or Import</small>'}
let DG=null,CT=0;
function homeInit(){const G=$('#grid');$('#nw').innerHTML=ic('plus');$('#nw').onclick=newDialog;$('#hopen').onclick=()=>pickFile('.tkpaint,image/*',importFile);$('#hset').innerHTML=ic('set');$('#hset').onclick=settingsDialog;
 $('#hv').onclick=()=>{HV=HV=='list'?'grid':'list';nsSet('takure.hview',HV);gallery()};
 G.addEventListener('dragstart',e=>{const c=e.target.closest('.card');if(!c||!c.draggable)return e.preventDefault();DG=c;c.classList.add('dg');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',c.dataset.id)});
 G.addEventListener('dragover',e=>{if(!DG)return;e.preventDefault();const c=e.target.closest('.card');if(!c||c==DG)return;const r=c.getBoundingClientRect(),af=HV=='list'?e.clientY>r.top+r.height/2:e.clientX>r.left+r.width/2;c.parentNode.insertBefore(DG,af?c.nextSibling:c)});
 G.addEventListener('dragend',()=>{if(!DG)return;DG.classList.remove('dg');DG=null;ORD=$$('#grid .card').map(c=>c.dataset.id);nsSet('takure.paint.order',JSON.stringify(ORD))});
 G.addEventListener('click',async e=>{const c=e.target.closest('.card');if(!c||e.target.isContentEditable)return;const id=c.dataset.id,m=e.target.closest('[data-a=more]');
  if(m){const r=await DB.get(id);if(r)cardMenu(m,r)}else if(e.target.closest('.nm')){clearTimeout(CT);CT=setTimeout(()=>openId(id),260)}else openId(id)});
 G.addEventListener('dblclick',e=>{const n=e.target.closest('.nm');if(!n)return;clearTimeout(CT);const c=n.closest('.card');n.contentEditable=true;c.draggable=false;n.focus();const rg=document.createRange();rg.selectNodeContents(n);const sl=getSelection();sl.removeAllRanges();sl.addRange(rg);
  n.onkeydown=k=>{if(k.key=='Enter'){k.preventDefault();n.blur()}};n.onblur=async()=>{n.contentEditable=false;const r=await DB.get(c.dataset.id),t=n.textContent.trim();if(r&&t&&t!==r.name){r.name=t;r.mod=Date.now();await DB.put(r)}gallery()}})}
function cardMenu(a,r){menu(a,[['Rename',()=>rename(r)],['Duplicate',()=>dupArt(r)],['Show details',()=>artInfo(r)],['Export PNG',async()=>{try{dl(await composeBlob(await hydrate(r)),r.name+'.png')}catch(e){note('Could not export')}}],['Export .tkpaint',async()=>dl(await tkpBlob(r),r.name+'.tkpaint')],['Remove',()=>delArt(r)]])}
function artInfo(r){const row=(a,b)=>h('div',{},`${a}: ${b}`);dialog(r.name,[row('Size',`${r.w} x ${r.h} px (${(r.w*r.h/1e6).toFixed(1)} megapixels)`),row('Layers',r.layers.length),row('Created',new Date(r.created||r.mod).toLocaleString()),row('Modified',new Date(r.mod).toLocaleString())])}
async function settingsDialog(){const d=$('#dlg');d.innerHTML='';const close=()=>{d.hidden=true;d.innerHTML=''};const S2=P.set,sv=()=>{saveSet();applySet()};
 const chk=(t,k)=>h('label',{},t,h('input',{type:'checkbox',checked:!!S2[k],onchange:e=>{S2[k]=e.target.checked;sv()}}));
 const sel=(t,opts,get,set)=>h('label',{},t,h('select',{onchange:e=>set(e.target.value)},opts.map(([n,v])=>h('option',{value:v,selected:String(get())===String(v)},n))));
 let use='…';try{const e=await navigator.storage.estimate();use=`${(e.usage/1048576).toFixed(0)} MB of ${(e.quota/1073741824).toFixed(1)} GB`}catch(x){use='unknown'}
 const link=(t,u,b)=>h('p',{},h('span',{},t),h('button',{class:'tx',type:'button',onclick:()=>{const a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener noreferrer';document.body.appendChild(a);a.click();a.remove()}},b));
 const secs={General:[chk('Right-hand interface','rh'),chk('Brush cursor ring','ring'),chk('QuickShape (hold at the end of a stroke)','qs'),h('label',{},'QuickShape hold',h('span',{class:'pvr'},h('input',{type:'range',min:200,max:1500,step:50,value:S2.qsMs,oninput:e=>{S2.qsMs=+e.target.value;e.target.nextSibling.textContent=S2.qsMs+' ms';saveSet()}}),h('b',{style:'font-weight:400;min-width:52px;text-align:right'},S2.qsMs+' ms'))),h('p',{},h('span',{},'Autosave'),h('span',{},'On')),h('p',{},h('span',{},'Storage'),h('span',{},use))],
  'Pen & touch':[chk('Draw with finger','finger'),chk('Multi-touch gestures','gestures'),sel('Hold a finger to erase',[['Off',0],['Instant (0.15 s)',150],['Short hold (0.4 s)',400],['Medium hold (0.7 s)',700],['Long hold (1 s)',1000]],()=>S2.erHold,v=>{S2.erHold=+v;saveSet()}),sel('Pressure',[['Soft',.6],['Default',1],['Firm',1.6]],()=>S2.curve,v=>{S2.curve=+v;saveSet()}),chk('Eyedropper samples the active layer only','pickLayer'),h('p',{class:'hint'},'Two-finger tap undoes, three-finger tap redoes, four-finger tap hides the interface. Keep one finger still on the canvas for the hold time, then draw with another finger to erase until you lift the first.')],
  Appearance:[sel('Theme',[['Dark','dark'],['Light','light']],()=>S2.theme,v=>{S2.theme=v;sv()})],
  About:[h('p',{},h('span',{},'App'),h('span',{},'Takure Paint (experimental)')),h('p',{},'An experimental painting app that runs in your browser on computers, tablets and phones, with mouse, pen or touch.'),link('User manual','https://evitto.github.io/Takure/manual/','Open'),link('Support Takure','https://ko-fi.com/voidclaw_','Donate'),h('p',{},h('span',{},'Created by'),h('span',{},h('a',{href:'https://www.instagram.com/_voidclaw/',target:'_blank',rel:'noopener'},'_voidclaw')))]};
 const nav=h('nav'),body=h('div',{class:'sb'});const sec=h('section');let cur='General';
 const draw=()=>{nav.innerHTML='';for(const k in secs)nav.append(h('button',{class:k===cur?'on':'',onclick:()=>{cur=k;draw()}},k));sec.innerHTML='';sec.append(...secs[cur])};
 body.append(nav,sec);draw();d.append(h('div',{class:'box set'},h('header',{},'Settings',h('button',{onclick:close},'Close')),body));d.hidden=false;d.onpointerdown=e=>{if(e.target===d)close()}}
async function rename(r){const n=await ask('Rename artwork',r.name);if(n){r.name=n;await DB.put(r);gallery()}}
async function dupArt(r){const c={...r,id:uid(),name:r.name+' copy',mod:Date.now(),created:Date.now()};await DB.put(c);gallery()}
async function delArt(r){if(await confirmBox('Delete "'+r.name+'"? This cannot be undone.','Delete')){await DB.del(r.id);gallery()}}
function menu(anchor,items){closePop('menu');const r=anchor.getBoundingClientRect();const m=pop('menu',null,b=>{items.forEach(([t,f,on])=>b.append(h('button',{class:'li'+(on?' on':''),onclick:()=>{closePop('menu');f()}},t)))},{left:Math.min(r.left,innerWidth-190),top:r.bottom+4,w:180});return m}
function newDialog(){const pre=[['Screen',innerWidth*devicePixelRatio|0,innerHeight*devicePixelRatio|0],['Square 2048',2048,2048],['HD 1920 x 1080',1920,1080],['4K 3840 x 2160',3840,2160],['A4 2480 x 3508',2480,3508],['Square 1024',1024,1024]];
 const nm=h('input',{value:'Untitled'}),w=h('input',{type:'number',value:2048,min:16,max:8192}),hh=h('input',{type:'number',value:2048,min:16,max:8192}),bg=h('input',{type:'color',value:'#ffffff'}),info=h('div',{class:'hint'});
 const upd=()=>{const W=+w.value||0,H=+hh.value||0;info.textContent=W&&H?`${W*H>67e6?'Large canvas. ':''}About ${maxLayers({w:W,h:H})} layers fit in memory.`:''};w.oninput=hh.oninput=upd;upd();
 dialog('New canvas',[h('div',{class:'row'},h('label',{},'Name'),nm),h('div',{class:'sws'},pre.map(([n,a,b])=>h('button',{class:'bt sm',onclick:()=>{w.value=Math.min(8192,a);hh.value=Math.min(8192,b);upd()}},n))),h('div',{class:'gr'},h('div',{class:'row'},h('label',{style:'width:auto'},'Width'),w),h('div',{class:'row'},h('label',{style:'width:auto'},'Height'),hh)),h('div',{class:'row'},h('label',{},'Background'),bg),info],
 [{t:'Cancel'},{t:'Create',pri:1,cb:()=>{const W=clamp(+w.value|0,16,8192),H=clamp(+hh.value|0,16,8192);openDoc(makeDoc({name:nm.value||'Untitled',w:W,h:H,bg:bg.value}))}}])}
/* ---------- dialogs, popovers, controls ---------- */
function dialog(title,body,btns){const d=$('#dlg');d.innerHTML='';const close=()=>{d.hidden=true;d.innerHTML=''};const ft=h('div',{class:'ft'},(btns||[{t:'Close'}]).map(b=>h('button',{class:'bt'+(b.pri?' pri':''),onclick:()=>{const r=b.cb?b.cb():undefined;if(r!==false)close()}},b.t)));
 d.append(h('div',{class:'box'},h('h2',{},title),h('div',{class:'bd'},body),ft));d.hidden=false;d.onpointerdown=e=>{if(e.target===d)close()};const i=$('input',d);i&&i.focus();return close}
function ask(title,val){return new Promise(ok=>{const i=h('input',{value:val||''});i.onkeydown=e=>{if(e.key==='Enter'){$('.bt.pri',$('#dlg'))?.click()}};const c=dialog(title,[i],[{t:'Cancel',cb:()=>ok(null)},{t:'OK',pri:1,cb:()=>ok(i.value.trim()||null)}]);i.select()})}
function confirmBox(msg,yes){return new Promise(ok=>dialog('Please confirm',[h('div',{},msg)],[{t:'Cancel',cb:()=>ok(false)},{t:yes||'OK',pri:1,cb:()=>ok(true)}]))}
function pop(id,title,build,o={}){closePop(id);const e=h('div',{class:'pop',id:'pop-'+id});if(o.w)e.style.width=o.w+'px';for(const k of['left','right','top','bottom'])if(o[k]!=null)e.style[k]=o[k]+'px';
 const SD={layers:'r',colour:'r',guide:'r',fxp:'r',brushes:'l',studio:'l'}[id];/* small screens: left panels hug the left tool bar, right panels hug the right edge, both narrower than the screen */
 if(SD&&innerWidth<=700){const W=Math.min(o.w||320,SD=='l'?innerWidth-72:Math.min(innerWidth-20,260));e.style.width=W+'px';e.style.left=e.style.right='';if(SD=='l')e.style.left='62px';else e.style.right='10px'}
 if(o.top!=null)e.style.maxHeight=`calc(100vh - ${o.top}px - 10px)`;
 if(title)e.append(h('h3',{},title,h('button',{class:'x',html:ic('close'),onclick:()=>closePop(id)})));const bd=h('div',{class:'bd'});e.append(bd);if(o.flat){bd.style.padding='0';bd.style.gap='0'}if(o.row){bd.style.flexDirection='row';bd.style.padding='0'}build(bd,e);$('#pops').append(e);e.onpointerdown=ev=>ev.stopPropagation();return e}
function closePop(id){const e=$('#pop-'+id);if(e){e.remove();(PH[id]||{}).close?.()}}
const PH={};/* panel hooks: PH.id={close,refresh} */
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.pop,.tb,#bar,.vs,#dlg,.bt,.li'))for(const id of['menu','actions','adjust'])closePop(id)});
function slider(label,min,max,step,val,on,fmt,end){const v=h('span',{class:'v'}),i=h('input',{type:'range',min,max,step,value:val});const f=fmt||(x=>Math.round(x*100)/100);v.textContent=f(+val);i.oninput=()=>{v.textContent=f(+i.value);on(+i.value)};if(end)i.onchange=()=>end(+i.value);return h('div',{class:'row'},h('label',{},label),i,v)}
function vslider(get,set,fmt){const w=h('div',{class:'vs'}),f=h('i'),k=h('b'),pv=h('div',{class:'pv'});w.append(f,k,pv);
 const draw=()=>{const v=get();f.style.height=v*100+'%';k.style.bottom=`calc(${v*100}% - ${v*26}px + 0px)`;k.style.bottom=v*(w.clientHeight-26||144)+'px';pv.textContent=fmt(v)};
 const mv=e=>{const r=w.getBoundingClientRect();set(clamp(1-(e.clientY-r.top)/r.height,0,1));draw()};
 w.onpointerdown=e=>{w.setPointerCapture(e.pointerId);w.classList.add('drag');mv(e)};w.onpointermove=e=>{if(w.classList.contains('drag'))mv(e)};w.onpointerup=w.onpointercancel=()=>w.classList.remove('drag');w.draw=draw;return w}
/* ---------- history ---------- */
function hpush(en){P.hist.length=P.hi;P.hist.push(en);P.hi=P.hist.length;let sum=0;for(let i=P.hist.length-1;i>=0;i--){sum+=P.hist[i].sz||0;if(sum>360e6||P.hist.length-i>120){P.hist.splice(0,i+1);break}}P.hi=P.hist.length;uiTop()}
function undo(){if(P.live){const t=T[P.tool];if(t&&t.undo)t.undo();return}if(P.hi>0){P.hist[--P.hi].u();afterHist()}}
function redo(){if(P.live)return;if(P.hi<P.hist.length){P.hist[P.hi++].r();afterHist()}}
function afterHist(){changed();inval();refresh();uiTop()}
const crop=(c,r)=>{const o=mk(r.w,r.h);cx(o).drawImage(c,r.x,r.y,r.w,r.h,0,0,r.w,r.h);return o};
const put=(t,im,r)=>{const x=cx(t);x.save();x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(r.x,r.y,r.w,r.h);x.drawImage(im,r.x,r.y);x.restore()};
const copyOf=c=>{const o=mk(c.width,c.height);cx(o).drawImage(c,0,0);return o};
function markDirty(t){const d=P.doc;for(const l of d.layers){if(l.cv===t)l.dirty=true;if(l.mask===t)l.mdirty=true}}
function hpx(target,before,rect,isCrop){const r=rect||{x:0,y:0,w:target.width,h:target.height};r.x=Math.max(0,r.x|0);r.y=Math.max(0,r.y|0);r.w=Math.min(target.width-r.x,Math.ceil(r.w));r.h=Math.min(target.height-r.y,Math.ceil(r.h));if(r.w<=0||r.h<=0)return;
 const bf=isCrop?before:crop(before,r);let af=null;markDirty(target);hpush({sz:r.w*r.h*8,u(){if(!af)af=crop(target,r);put(target,bf,r);markDirty(target)},r(){put(target,af,r);markDirty(target)}})}
const layerTarget=()=>{const l=P.doc.layers[P.doc.act];return P.editMask&&l.mask?l.mask:l.cv};
const actL=()=>P.doc.layers[P.doc.act];
function pixOp(fn,rect){const t=layerTarget(),b=copyOf(t);fn(cx(t),t);hpx(t,b,rect);changed();inval();refresh()}
/* structure history: layer list, order and properties */
const propsOf=l=>({name:l.name,vis:l.vis,op:l.op,blend:l.blend,lock:l.lock,clip:l.clip,maskOn:l.maskOn,ref:l.ref,mask:l.mask,txt:l.txt?{...l.txt}:null});
const sSnap=()=>({L:P.doc.layers.slice(),p:P.doc.layers.map(propsOf),act:P.doc.act});
function sApply(s){const d=P.doc;d.layers=s.L.slice();s.L.forEach((l,i)=>Object.assign(l,s.p[i],{txt:s.p[i].txt?{...s.p[i].txt}:null,dirty:true,mdirty:true}));d.act=s.act;P.editMask=P.editMask&&!!actL().mask}
function sOp(fn){const a=sSnap();fn();const b=sSnap();hpush({sz:0,u(){sApply(a)},r(){sApply(b)}});changed();inval();refresh()}
/* ---------- compositing ---------- */
function S(i){const d=P.doc;let c=P.scr[i];if(!c||c.width!==d.w||c.height!==d.h)c=P.scr[i]=mk(d.w,d.h);return c}
function liveCanvas(base,lv,slot){const c=S(slot),x=cx(c);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);x.drawImage(base,0,0);lv.apply(x,slot);return c}
function layerImage(d,l,slot){let src=l.cv,m=l.mask&&l.maskOn?l.mask:null;const lv=P.live&&P.live.layer===l&&d===P.doc?P.live:null;
 if(lv&&!lv.direct){if(lv.onMask){if(l.mask)m=liveCanvas(l.mask,lv,slot*2)}else src=liveCanvas(l.cv,lv,slot*2)}
 if(m){const c=S(slot*2+1),x=cx(c);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,c.width,c.height);x.drawImage(src,0,0);x.globalCompositeOperation='destination-in';x.drawImage(m,0,0);x.globalCompositeOperation='source-over';return c}
 return src}
function composeTo(ctx,d,o={}){const c=ctx;c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,d.w,d.h);if(d.bgOn){c.fillStyle=d.bg;c.fillRect(0,0,d.w,d.h)}
 const L=d.layers;for(let i=0;i<L.length;i++){const l=L[i];let j=i;while(j+1<L.length&&L[j+1].clip)j++;const group=j>i;
  const skip=!l.vis||(o.exp&&l.ref);if(skip){i=j;continue}
  const base=layerImage(d,l,0);
  if(!group){c.globalAlpha=l.op;c.globalCompositeOperation=l.blend;c.drawImage(base,0,0)}
  else{const G=S(4),g=cx(G);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,d.w,d.h);g.drawImage(base,0,0);
   for(let k=i+1;k<=j;k++){const q=L[k];if(!q.vis||(o.exp&&q.ref))continue;const im=layerImage(d,q,1),H=S(5),hx=cx(H);hx.globalCompositeOperation='source-over';hx.globalAlpha=1;hx.clearRect(0,0,d.w,d.h);hx.drawImage(im,0,0);hx.globalCompositeOperation='destination-in';hx.drawImage(base,0,0);hx.globalCompositeOperation='source-over';/* clipped to the base layer's alpha */
    g.globalAlpha=q.op;g.globalCompositeOperation=q.blend;g.drawImage(H,0,0)}
   c.globalAlpha=l.op;c.globalCompositeOperation=l.blend;c.drawImage(G,0,0)}
  i=j}
 c.globalAlpha=1;c.globalCompositeOperation='source-over'}
async function composeBlob(d,type='image/png',q){const c=mk(d.w,d.h);if(d===P.doc&&P.live)throw new Error('busy');const sv=P.doc;P.doc=d;try{composeTo(cx(c),d,{exp:true})}finally{P.doc=sv}return toBlob(c,type,q)}
/* ---------- view ---------- */
const cv=$('#cv'),ov=$('#ov'),vx=cx(cv),ox=cx(ov);let DPR=1,VW=0,VH=0;
function resize(){DPR=Math.min(devicePixelRatio||1,2);const r=$('#stage').getBoundingClientRect();VW=r.width;VH=r.height;cv.width=ov.width=Math.max(1,Math.round(VW*DPR));cv.height=ov.height=Math.max(1,Math.round(VH*DPR));inval()}
function inval(){P.need=1;P.ovn=1}
function s2d(sx,sy){const V=P.view,dx=sx-V.x,dy=sy-V.y,c=Math.cos(-V.r),s=Math.sin(-V.r);return[(dx*c-dy*s)/V.z,(dx*s+dy*c)/V.z]}
function d2s(x,y){const V=P.view,c=Math.cos(V.r),s=Math.sin(V.r);return[V.x+(x*c-y*s)*V.z,V.y+(x*s+y*c)*V.z]}
function zoomAt(sx,sy,f){const V=P.view,[dx,dy]=s2d(sx,sy);V.z=clamp(V.z*f,.02,64);const c=Math.cos(V.r),s=Math.sin(V.r);V.x=sx-(dx*c-dy*s)*V.z;V.y=sy-(dx*s+dy*c)*V.z;inval()}
function fit(){const d=P.doc,V=P.view;V.r=0;V.z=Math.min((VW-120)/d.w,(VH-150)/d.h);if(!(V.z>0))V.z=.25;V.x=VW/2-d.w*V.z/2;V.y=VH/2-d.h*V.z/2+10;inval()}
function pixels11(){const V=P.view;const[cxs,cys]=s2d(VW/2,VH/2);V.z=1;const c=Math.cos(V.r),s=Math.sin(V.r);V.x=VW/2-(cxs*c-cys*s);V.y=VH/2-(cxs*s+cys*c);inval()}
function paintView(){const d=P.doc,V=P.view,c=vx;c.setTransform(1,0,0,1,0,0);c.fillStyle=P.bgc||'#1a1a1c';c.fillRect(0,0,cv.width,cv.height);
 c.setTransform(DPR,0,0,DPR,0,0);c.translate(V.x,V.y);c.rotate(V.r);c.scale(V.z,V.z);
 c.save();c.shadowColor='#0007';c.shadowBlur=18/V.z*DPR;c.fillStyle='#000';c.fillRect(0,0,d.w,d.h);c.restore();
 if(!d.bgOn){const t=checker();c.fillStyle=c.createPattern(t,'repeat');c.save();c.scale(1/V.z,1/V.z);c.fillRect(0,0,d.w*V.z,d.h*V.z);c.restore()}
 c.imageSmoothingEnabled=V.z<2;c.imageSmoothingQuality='high';c.drawImage(P.out,0,0)}
let chk=null;function checker(){if(chk)return chk;chk=mk(16,16);const x=cx(chk);x.fillStyle='#fff';x.fillRect(0,0,16,16);x.fillStyle='#d0d0d4';x.fillRect(0,0,8,8);x.fillRect(8,8,8,8);return chk}
function frame(){requestAnimationFrame(frame);if(!P.doc||$('#ws').hidden)return;
 if(P.need){P.need=0;composeTo(P.octx,P.doc);paintView();P.ovn=1}
 if(P.ovn){P.ovn=0;drawOverlay()}}
function drawOverlay(){const V=P.view,c=ox;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,ov.width,ov.height);c.setTransform(DPR,0,0,DPR,0,0);
 c.save();c.translate(V.x,V.y);c.rotate(V.r);c.scale(V.z,V.z);if(window.drawGuide)drawGuide(c);if(window.drawSel)drawSel(c);const t=T[P.tool];t&&t.over&&t.over(c);c.restore();
 const t2=T[P.tool];t2&&t2.overScreen&&t2.overScreen(c);if(window.drawRing)drawRing(c)}
/* ---------- document open / close ---------- */
async function openId(id){const r=await DB.get(id);if(!r)return;note('Opening…',900);openDoc(await hydrate(r),true)}
function openDoc(d,saved){P.doc=d;P.out=mk(d.w,d.h);P.octx=cx(P.out);P.scr={};P.hist=[];P.hi=0;P.sel=null;P.editMask=false;P.live=null;P.unsaved=!saved;$('#home').hidden=true;$('#ws').hidden=false;resize();fit();buildUI();setTool('brush');inval();if(!saved)saveNow();history.replaceState(null,'','#'+d.id)}
async function closeDoc(){if(P.live)return;for(const id of['layers','colour','brushes','menu','actions','adjust','lopt','guide','ref','studio','fxp'])closePop(id);await saveNow();P.doc=null;P.scr={};P.out=null;$('#ws').hidden=true;$('#home').hidden=false;history.replaceState(null,'','#');gallery()}
/* ---------- layers ---------- */
const ensureRoom=()=>{if(P.doc.layers.length>=maxLayers(P.doc)){note('This canvas size allows at most '+maxLayers(P.doc)+' layers');return false}return true};
function addLayer(name,cvIn){if(!ensureRoom())return null;let n;sOp(()=>{const d=P.doc,l=newLayer(d,name||'Layer '+(d.layers.length+1));if(cvIn)cx(l.cv).drawImage(cvIn,0,0);d.layers.splice(d.act+1,0,l);d.act=d.act+1;n=l});return n}
function delLayer(){const d=P.doc;sOp(()=>{if(d.layers.length===1){const l=d.layers[0];const b=copyOf(l.cv);cx(l.cv).clearRect(0,0,d.w,d.h);l.dirty=true;hpx(l.cv,b);return}d.layers.splice(d.act,1);d.act=Math.min(d.act,d.layers.length-1)})}
function dupLayer(){if(!ensureRoom())return;sOp(()=>{const d=P.doc,o=actL(),l=newLayer(d,o.name+' copy');cx(l.cv).drawImage(o.cv,0,0);Object.assign(l,{vis:o.vis,op:o.op,blend:o.blend,lock:o.lock,clip:o.clip,ref:o.ref,maskOn:o.maskOn,txt:o.txt?{...o.txt}:null});if(o.mask)l.mask=copyOf(o.mask);d.layers.splice(d.act+1,0,l);d.act++})}
function mergeDown(){const d=P.doc;if(d.act<1)return note('There is no layer below');const a=d.layers[d.act],b=d.layers[d.act-1];const bb=copyOf(b.cv);sOp(()=>{const g=mk(d.w,d.h),x=cx(g);x.drawImage(layerImage(d,b,0),0,0);const m=layerImage(d,a,1);x.globalAlpha=a.op;x.globalCompositeOperation=a.blend;x.drawImage(m,0,0);const bx=cx(b.cv);bx.clearRect(0,0,d.w,d.h);bx.drawImage(g,0,0);b.mask=null;b.txt=null;b.dirty=true;d.layers.splice(d.act,1);d.act--});hpx(b.cv,bb);mergeTop(2)}
function moveLayer(from,to){if(from===to)return;sOp(()=>{const d=P.doc,[l]=d.layers.splice(from,1);d.layers.splice(to,0,l);d.act=to})}
function propEdit(l,fn){sOp(()=>fn(l))}
function layerOpts(){const l=actL(),d=P.doc;closePop('lopt');const r=$('#pop-layers')?.getBoundingClientRect();
 pop('lopt',l.name,b=>{b.style.gap='4px';
  b.append(slider('Opacity',0,1,.01,l.op,v=>{l.op=v;inval()},v=>Math.round(v*100)+'%',()=>{}),
  h('div',{class:'row'},h('label',{},'Blend mode'),h('select',{style:'flex:1',onchange:e=>propEdit(l,x=>x.blend=e.target.value)},BLEND.map(([n,v])=>h('option',{value:v,selected:v===l.blend},n)))));
  let oop=l.op;const rg=$('input[type=range]',b);rg.onpointerdown=()=>oop=l.op;rg.onchange=()=>{const nv=l.op;l.op=oop;sOp(()=>l.op=nv)};
  const it=(t,f,on)=>b.append(h('button',{class:'li'+(on?' on':''),onclick:()=>{f();layerOpts();refresh()}},t,on?h('span',{class:'r',html:ic('check')}):''));
  it('Rename',async()=>{closePop('lopt');const n=await ask('Layer name',l.name);if(n)propEdit(l,x=>x.name=n)});
  if(l.txt)it('Edit text',()=>{closePop('lopt');textDialog(l)});it('Select contents',()=>selFromLayer());it('Copy',()=>{P.clipb=copyOf(selectedPixels(l.cv));note('Copied')});
  it('Fill layer',()=>fillLayerCol());
  it('Clear',()=>clearLayer());
  it('Alpha lock',()=>propEdit(l,x=>x.lock=!x.lock),l.lock);
  it('Clipping mask',()=>propEdit(l,x=>x.clip=!x.clip),l.clip);
  it('Reference layer',()=>propEdit(l,x=>x.ref=!x.ref),l.ref);
  if(!l.mask)it('Add mask',()=>sOp(()=>{l.mask=mk(d.w,d.h);const x=cx(l.mask);x.fillStyle='#fff';x.fillRect(0,0,d.w,d.h);l.maskOn=true;l.mdirty=true;P.editMask=true}));
  else{it('Edit mask (paint white to show, black to hide)',()=>{P.editMask=!P.editMask},P.editMask);it('Mask on',()=>propEdit(l,x=>x.maskOn=!x.maskOn),l.maskOn);it('Invert mask',()=>pixOp(x=>{const m=l.mask,c=copyOf(m);x.clearRect(0,0,d.w,d.h);x.fillStyle='#fff';x.fillRect(0,0,d.w,d.h);x.globalCompositeOperation='destination-out';x.drawImage(c,0,0)}));it('Apply mask',()=>{const b0=copyOf(l.cv);sOp(()=>{const x=cx(l.cv);x.globalCompositeOperation='destination-in';x.drawImage(l.mask,0,0);x.globalCompositeOperation='source-over';l.mask=null;P.editMask=false;l.dirty=true});hpx(l.cv,b0);mergeTop(2)});it('Remove mask',()=>sOp(()=>{l.mask=null;P.editMask=false}))}
  it('Invert colours',()=>pixOp(x=>{x.save();const c=copyOf(l.cv);x.globalCompositeOperation='difference';x.fillStyle='#fff';x.fillRect(0,0,d.w,d.h);x.globalCompositeOperation='destination-in';x.drawImage(c,0,0);x.restore()}));
  it('Flip horizontal',()=>flipLayer(1));it('Flip vertical',()=>flipLayer(0));it('Duplicate',()=>dupLayer());it('Merge down',()=>mergeDown());it('Delete',()=>delLayer())},
  {right:r?innerWidth-r.left+8:330,top:r?r.top:64,w:290})}
function flipLayer(hz){pixOp((x,t)=>{const c=copyOf(t);x.save();x.clearRect(0,0,t.width,t.height);hz?x.setTransform(-1,0,0,1,t.width,0):x.setTransform(1,0,0,-1,0,t.height);x.drawImage(c,0,0);x.restore()})}
function clearLayer(){const t=layerTarget();pixOp(x=>{if(P.sel){const c=copyOf(P.sel.cv);x.save();x.globalCompositeOperation='destination-out';x.drawImage(c,0,0);x.restore()}else x.clearRect(0,0,t.width,t.height)})}
function layersPanel(){const d=P.doc;
 pop('layers','Layers',(b,e)=>{b.style.padding='6px';b.style.gap='3px';b.id='lyl';e.querySelector('h3').insertBefore(h('button',{class:'tb',style:'width:28px;height:28px;margin-left:auto',title:'New layer',html:ic('plus'),onclick:()=>addLayer()}),e.querySelector('h3 .x'));e.querySelector('h3 .x').style.marginLeft='0';fillLayers()},{right:290,top:64,w:290});PH.layers={refresh:fillLayers}}
function fillLayers(){const b=$('#lyl');if(!b)return;const d=P.doc;b.innerHTML='';
 for(let i=d.layers.length-1;i>=0;i--){const l=d.layers[i],t=mk(46,34),tx=cx(t),s=Math.min(46/d.w,34/d.h);tx.imageSmoothingQuality='high';tx.drawImage(l.cv,(46-d.w*s)/2,(34-d.h*s)/2,d.w*s,d.h*s);
  const row=h('div',{class:'ly'+(i===d.act?' on':'')+(l.clip?' cl':''),'data-i':i,onclick:e=>{if(e.target.closest('input,.grip'))return;if(i===d.act)layerOpts();else{d.act=i;P.editMask=false;closePop('lopt');refresh()}}},t,
   h('div',{class:'nm'},l.name,l.mask?h('span',{class:'tg'},P.editMask&&i===d.act?'  [mask*]':'  [mask]'):'',l.lock?h('span',{class:'tg'},'  [α]'):'',l.ref?h('span',{class:'tg'},'  [ref]'):''),h('span',{class:'bm'},bmShort(l.blend)),
   h('input',{type:'checkbox',checked:l.vis,title:'Visible',onchange:e=>propEdit(l,x=>x.vis=e.target.checked)}),
   h('span',{class:'grip',html:ic('grip'),style:'cursor:grab;touch-action:none',onpointerdown:e=>dragLayer(e,i,row)}));b.append(row)}
 const bg=h('div',{class:'ly'},h('div',{class:'sw',style:'width:46px;height:34px;background:'+d.bg}),h('div',{class:'nm'},'Background colour'),h('input',{type:'color',value:d.bg,style:'width:30px;height:24px',oninput:e=>{d.bg=e.target.value;inval()},onchange:()=>changed()}),h('input',{type:'checkbox',checked:d.bgOn,onchange:e=>{d.bgOn=e.target.checked;inval();changed()}}));b.append(bg)}
function dragLayer(e,from,row){e.preventDefault();const b=$('#lyl');const g=e.currentTarget;g.setPointerCapture(e.pointerId);let to=from;const mv=ev=>{const el=document.elementFromPoint(ev.clientX,ev.clientY);const r=el&&el.closest('.ly[data-i]');$$('.ly.dr',b).forEach(x=>x.classList.remove('dr'));if(r){to=+r.dataset.i;r.classList.add('dr')}};
 const up=()=>{g.removeEventListener('pointermove',mv);g.removeEventListener('pointerup',up);$$('.ly.dr',b).forEach(x=>x.classList.remove('dr'));if(to!==from)moveLayer(from,to)};g.addEventListener('pointermove',mv);g.addEventListener('pointerup',up)}
/* ---------- top bar, sidebar ---------- */
const TOOLS=[['brush','brush','Brush (B)'],['smudge','smudge','Smudge (S)'],['erase','erase','Eraser (E)'],['fill','fill','ColorDrop fill (G)'],['pick','pick','Eyedropper (I)']];
function buildUI(){const tl=$('#tl'),tr=$('#tr');tl.innerHTML=tr.innerHTML='';
 const B=(id,icn,title,f)=>h('button',{class:'tb',id,title,html:ic(icn),onclick:f});
 tl.append(B('bGal','gallery','Gallery',closeDoc),B('bAct','actions','Actions',()=>actionsMenu()),B('bAdj','adjust','Adjustments',()=>adjustMenu()),B('bSel','sel','Selection (M)',()=>setTool('sel')),B('bXf','xf','Transform (V)',()=>setTool('xf')));
 for(const[n,i,t]of TOOLS)tr.append(B('b_'+n,i,t,()=>{if(P.tool===n&&['brush','smudge','erase'].includes(n))brushesPanel();else setTool(n)}));
 tr.append(B('bLay','layers','Layers (L)',()=>$('#pop-layers')?closePop('layers'):layersPanel()),h('button',{class:'tb',id:'bCol',title:'Colour (C)',onclick:()=>$('#pop-colour')?closePop('colour'):colourPanel()},h('div',{class:'cs'})));
 const sd=$('#side');sd.innerHTML='';P.sz=vslider(()=>sizeV(),v=>setSizeV(v),v=>'Size '+sizePx(v)+' px');P.opS=vslider(()=>opV(),v=>setOpV(v),v=>'Opacity '+Math.round(v*100)+'%');
 sd.append(P.sz,P.opS,h('button',{class:'tb',id:'bUndo',title:'Undo (Ctrl+Z)',html:ic('undo'),onclick:undo}),h('button',{class:'tb',id:'bRedo',title:'Redo (Ctrl+Shift+Z)',html:ic('redo'),onclick:redo}));
 refresh();if(window.initColorDrop)initColorDrop()}
function uiTop(){const u=$('#bUndo'),r=$('#bRedo');if(u){u.style.opacity=P.hi>0?1:.35;r.style.opacity=P.hi<P.hist.length?1:.35}}
function refresh(){if(!P.doc)return;const cs=$('#bCol .cs');if(cs)cs.style.background=colHex();for(const[n]of TOOLS){const b=$('#b_'+n);b&&b.classList.toggle('on',P.tool===n)}$('#bSel')?.classList.toggle('on',P.tool==='sel');$('#bXf')?.classList.toggle('on',P.tool==='xf');
 P.sz&&P.sz.draw&&P.sz.draw();P.opS&&P.opS.draw&&P.opS.draw();uiTop();for(const k in PH)PH[k].refresh&&$('#pop-'+k)&&PH[k].refresh()}
function setTool(n){if(P.live&&(P.live.modal||active))return;const o=T[P.tool];if(o&&o.leave)o.leave();P.tool=n;P.editMask=P.editMask;const t=T[n];const bar=$('#bar');bar.innerHTML='';bar.hidden=true;if(t&&t.enter)t.enter();if(t&&t.bar){t.bar(bar);bar.hidden=false}ov.style.cursor=(t&&t.cursor)||'crosshair';refresh();inval()}
/* ---------- input ---------- */
const ptr=new Map();let tempTool=null,active=null,gestInfo=null;
/* ?touchdebug in the address shows the latest pointer events and the touch state on screen, to see what a device really sends */
if(/[?&]touchdebug/.test(location.search)){const d=document.createElement('pre'),Lg=[];d.style.cssText='position:fixed;left:6px;top:56px;z-index:99999;margin:0;padding:6px;background:#000c;color:#0f0;font:11px/1.3 monospace;pointer-events:none;white-space:pre';document.body.appendChild(d);
const show=()=>{d.textContent=Lg.join('\n')+'\nptr='+[...ptr].map(([i,q])=>i+':'+q.type+(q.hold?':hold':'')+':'+(Math.hypot(q.x-q.x0,q.y-q.y0)|0)).join(' ')+' active='+(active&&active.type||'')};
for(const t of['pointerdown','pointerup','pointercancel','pointerover'])addEventListener(t,e=>{Lg.push((e.timeStamp%100000|0)+' '+t.slice(7)+' '+e.pointerType+' #'+e.pointerId+(e.isPrimary?'*':'')+' b'+e.buttons+' p'+(e.pressure||0).toFixed(2));if(Lg.length>14)Lg.shift();setTimeout(show,0)},true)}
function evPt(e){const R=ov.getBoundingClientRect(),sx=e.clientX-R.left,sy=e.clientY-R.top,[x,y]=s2d(sx,sy);let p=e.pressure;if(e.pointerType==='mouse')p=.7;else if(!(p>0))p=e.buttons?.5:0;p=Math.pow(clamp(p,0,1),P.set.curve||1);return{x,y,sx,sy,p,tx:e.tiltX||0,ty:e.tiltY||0,t:e.timeStamp,type:e.pointerType,alt:e.altKey,shift:e.shiftKey,ctrl:e.ctrlKey||e.metaKey,e}}
function cancelStroke(){const t=T[active];if(t&&t.cancel)t.cancel();active=null;if(tempTool){const tt=tempTool;tempTool=null;P.tool=tt;}}
ov.addEventListener('pointerdown',e=>{if(!P.doc)return;ov.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t0:performance.now(),type:e.pointerType});if(e.pointerType==='pen')P.penSeen=true;
 const touches=[...ptr.values()].filter(p=>p.type==='touch');
 /* hold a finger to erase: one finger resting still for the hold time (its dot or stroke is taken back), then another finger draws, and its strokes erase until the held finger lifts */
 let he=false;if(e.pointerType==='touch'&&P.set.finger&&P.set.erHold>0&&!P.gest&&!P.pan&&['brush','smudge','erase'].includes(P.tool)){const others=[...ptr.entries()].filter(([id,q])=>id!==e.pointerId&&q.type==='touch').map(x=>x[1]);let h=others.find(q=>q.hold);
  if(!h&&others.length===1){const q=others[0];if(Math.hypot(q.x-q.x0,q.y-q.y0)<12&&performance.now()-q.t0>=P.set.erHold){if(active)cancelStroke();q.hold=true;h=q}}
  he=!!h&&!active}
 /* pen with a finger resting on the canvas: the pen erases (no wait; the finger may be a one-finger pan that has not moved). The finger is then ignored until it lifts */
 if(e.pointerType==='pen'&&P.set.erHold>0&&!P.pan&&['brush','smudge','erase'].includes(P.tool)&&(touches.length&&touches.every(q=>q.hold||Math.hypot(q.x-q.x0,q.y-q.y0)<12)||!touches.length&&performance.now()-(P.rc||0)<250)){if(active)cancelStroke();for(const q of touches)q.hold=true;P.gest=null;he=true}
 if(!he&&e.pointerType==='touch'&&touches.length>=2&&P.set.gestures){if(active)cancelStroke();startGest();return}
 if(P.gest)return;
 if(P.live&&P.live.modal)return;
 if(P.guideEdit&&window.guideDown&&guideDown(evPt(e))){active='_guide';return}
 if(e.pointerType==='touch'&&!P.set.finger){startGest(1);return}
 if(e.button===1||P.space){panDrag(e);return}
 let name=P.tool;if(e.pointerType==='pen'&&(e.buttons&32)&&['brush','smudge'].includes(name))name='erase';else if(e.altKey&&['brush','smudge','erase','fill'].includes(name))name='pick';
 if(he){if(['brush','smudge'].includes(name))name='erase';else if(name==='erase')name='brush';const hq=[...ptr.values()].find(q=>q.hold);if(!hq||!hq.noted){if(hq)hq.noted=1;note('Temporary '+(name==='erase'?'Eraser':'Brush'),1200)}}
 if(name!==P.tool){tempTool=P.tool;P.tool=name}
 active=P.tool;const t=T[active];if(t&&t.down)t.down(evPt(e))});
ov.addEventListener('pointermove',e=>{const p=ptr.get(e.pointerId);if(p){p.x=e.clientX;p.y=e.clientY;if(p.hold)return}
 if(P.gest){gestMove();return}
 if(P.pan){panMove(e);return}
 const R=ov.getBoundingClientRect();P.hov={sx:e.clientX-R.left,sy:e.clientY-R.top,type:e.pointerType};
 if(active){const t=T[active];if(t&&t.move){const evs=(e.getCoalescedEvents&&e.getCoalescedEvents())||[];if(evs.length>1)for(const ev of evs)t.move(evPt(ev));else t.move(evPt(e))}}else if(window.drawRing)P.ovn=1;
 if(!active&&T[P.tool]&&T[P.tool].hover)T[P.tool].hover(evPt(e))});
function endPtr(e){const p=ptr.get(e.pointerId);ptr.delete(e.pointerId);if(e.type==='pointercancel'&&p&&p.type==='touch'&&Math.hypot(p.x-p.x0,p.y-p.y0)<12&&performance.now()-p.t0>=100)P.rc=performance.now();if(p&&p.hold)return;
 if(P.gest){const left=[...ptr.values()].filter(q=>q.type==='touch').length;const g=P.gest;if(g.tap&&p&&p.type==='touch'){const dt=performance.now()-g.t0,mv=Math.hypot(p.x-p.x0,p.y-p.y0);if(dt>350||mv>14||(p.moved))g.tap=false}
  if(left===0){const g2=P.gest;P.gest=null;if(g2.tap&&!g2.single&&e.type==='pointerup'){if(g2.max===2)undo();else if(g2.max===3)redo();else if(g2.max===4)toggleUI()}}return}
 if(P.pan){if(!ptr.size)P.pan=null;return}
 if(active){const t=T[active];if(e.type==='pointercancel'){t&&t.cancel&&t.cancel()}else t&&t.up&&t.up(evPt(e));active=null;if(tempTool){P.tool=tempTool;tempTool=null}}}
ov.addEventListener('pointerup',endPtr);ov.addEventListener('pointercancel',endPtr);
ov.addEventListener('pointerleave',()=>{P.hov=null;P.ovn=1});
ov.addEventListener('wheel',e=>{e.preventDefault();const R=ov.getBoundingClientRect();if(e.altKey){P.view.r+=e.deltaY*.002;const sx=e.clientX-R.left,sy=e.clientY-R.top;inval();return}const f=Math.exp(-e.deltaY*(e.ctrlKey?.01:.0015)*(e.deltaMode?30:1));zoomAt(e.clientX-R.left,e.clientY-R.top,f)},{passive:false});
ov.addEventListener('contextmenu',e=>e.preventDefault());
function panDrag(e){P.pan={x:e.clientX,y:e.clientY}}
function panMove(e){P.view.x+=e.clientX-P.pan.x;P.view.y+=e.clientY-P.pan.y;P.pan.x=e.clientX;P.pan.y=e.clientY;inval()}
function startGest(single){const ts=[...ptr.values()].filter(p=>p.type==='touch');const g=P.gest={t0:performance.now(),tap:true,max:ts.length,single:!!single,v0:{...P.view}};g.ref=gestRef();const[dx,dy]=s2d(g.ref.cx,g.ref.cy);g.d0=[dx,dy]}
function gestRef(){const ts=[...ptr.values()].filter(p=>p.type==='touch'),R=ov.getBoundingClientRect();if(ts.length===1)return{cx:ts[0].x-R.left,cy:ts[0].y-R.top,d:1,a:0};const a=ts[0],b=ts[1];return{cx:(a.x+b.x)/2-R.left,cy:(a.y+b.y)/2-R.top,d:Math.hypot(a.x-b.x,a.y-b.y)||1,a:Math.atan2(b.y-a.y,b.x-a.x)}}
function gestMove(){const g=P.gest,ts=[...ptr.values()].filter(p=>p.type==='touch');g.max=Math.max(g.max,ts.length);if(ts.length<g.max&&g.max>=2&&ts.length<2)return;const cur=gestRef();for(const p of ts)if(Math.hypot(p.x-p.x0,p.y-p.y0)>14)g.tap=false;
 if(g.tap)return;const V=P.view,v0=g.v0;const ref=g.ref;V.z=clamp(v0.z*cur.d/ref.d,.02,64);V.r=v0.r+(cur.a-ref.a);if(Math.abs(Math.sin(V.r*2))<.07&&Math.abs(cur.a-ref.a)>0)V.r=Math.round(V.r/(Math.PI/2))*Math.PI/2;
 const c=Math.cos(V.r),s=Math.sin(V.r),[dx,dy]=g.d0;V.x=cur.cx-(dx*c-dy*s)*V.z;V.y=cur.cy-(dx*s+dy*c)*V.z;inval()}
function toggleUI(){const hid=$('#top').hidden=!$('#top').hidden;$('#side').hidden=hid;if(hid)$$('.pop').forEach(p=>p.remove())}
addEventListener('keydown',e=>{if(!P.doc||$('#ws').hidden||!$('#dlg').hidden)return;const el=document.activeElement;if(el&&/INPUT|TEXTAREA|SELECT/.test(el.tagName)&&el.type!=='range'&&el.type!=='checkbox')return;const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
 if(k===' '){P.space=true;e.preventDefault();ov.style.cursor='grab';return}
 if(mod&&k==='z'){e.preventDefault();e.shiftKey?redo():undo();return}if(mod&&k==='y'){e.preventDefault();redo();return}
 if(mod&&k==='a'){e.preventDefault();if(window.selAll)selAll();return}if(mod&&k==='d'){e.preventDefault();if(window.selClear)selClear();return}
 if(mod&&k==='c'){e.preventDefault();if(window.copySel)copySel(false);return}if(mod&&k==='x'){e.preventDefault();if(window.copySel)copySel(true);return}if(mod&&k==='v'){e.preventDefault();if(window.pasteClip)pasteClip();return}
 if(mod&&k==='j'){e.preventDefault();dupLayer();return}if(mod&&k==='s'){e.preventDefault();saveNow().then(()=>note('Saved'));return}
 if(mod)return;
 if(k==='escape'){const t=T[P.tool];t&&t.esc&&t.esc();return}
 if(k==='enter'){const t=T[P.tool];t&&t.enter2&&t.enter2();return}
 if(k==='delete'||k==='backspace'){clearLayer();return}
 const map={b:'brush',e:'erase',s:'smudge',g:'fill',i:'pick',m:'sel',v:'xf'};if(map[k]){setTool(map[k]);return}
 if(k==='['||k===']'){setSizeV(clamp(sizeV()+(k===']'?.02:-.02),0,1));refresh();return}
 if(k==='l'){$('#pop-layers')?closePop('layers'):layersPanel();return}if(k==='c'){$('#pop-colour')?closePop('colour'):colourPanel();return}
 if(k==='f'){fit();return}if(k==='1'){pixels11();return}if(k==='tab'){e.preventDefault();toggleUI()}});
addEventListener('keyup',e=>{if(e.key===' '){P.space=false;const t=T[P.tool];ov.style.cursor=(t&&t.cursor)||'crosshair'}});
addEventListener('resize',()=>{if(P.doc)resize()});
addEventListener('beforeunload',e=>{if(P.unsaved){saveNow()}});
/* ---------- boot ---------- */
function boot(){applySet();homeInit();gallery();frame();
 const id=location.hash.slice(1);if(id)openId(id).catch(()=>{})}
function pickFile(accept,cb,multi){const f=$('#file');f.accept=accept;f.multiple=!!multi;f.value='';f.onchange=()=>{const fs=[...f.files];if(fs.length)cb(multi?fs:fs[0])};f.click()}
function dl(blob,name){const a=h('a',{href:URL.createObjectURL(blob),download:name.replace(/[^\w .-]+/g,'_')});document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
window.addEventListener('DOMContentLoaded',boot);
window.__P=P;
