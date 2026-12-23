/* Shared look settings (issue #110): preset theme, accent colour, UI size. Loaded first on every page; saved in this browser. */
(function(){
const K={theme:'takure.theme',preset:'takure.preset',accent:'takure.accent',ui:'takure.ui',wrap:'takure.wrap',wt:'takure.wraptop',wl:'takure.wraptl'};
const PRE={
 dark:{n:'Dark',b:'dark',v:{}},
 light:{n:'Light',b:'light',v:{}},
 dirty:{n:'Dirty white',b:'light',v:{'--bg':'#ebe8e0','--p':'#f6f3ec','--b':'#cfcabe','--t':'#5b574d','--a':'#1d1b16','--h':'#e0dccf'}},
 midnight:{n:'Midnight',b:'dark',v:{'--bg':'#12151c','--p':'#1a1e28','--b':'#2e3442','--t':'#aab2c5','--a':'#eef1f8','--h':'#272d3b'}},
 mocha:{n:'Mocha',b:'dark',v:{'--bg':'#1d1917','--p':'#26211e','--b':'#3d3530','--t':'#bdb3aa','--a':'#f3ece4','--h':'#352e29'}},
 black:{n:'Black',b:'dark',v:{'--bg':'#000','--p':'#0b0b0c','--b':'#26262a','--t':'#b0b0b5','--a':'#fff','--h':'#1c1c1f'}}};
const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:v}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const VARS=['--bg','--p','--b','--t','--a','--h','--tk','--sel','--ui'];
const st=document.createElement('style');st.id='tkth';
st.textContent='html,body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=button]):not([type=file]),textarea,[contenteditable=true],[contenteditable=""],[contenteditable=plaintext-only],.tkselect,.tkselect *{-webkit-user-select:text;user-select:text}'+
'html[data-ui] #ds,html[data-ui] #dlg>.box,html[data-ui] #top,html[data-ui] #side,html[data-ui] #home{zoom:var(--ui)}'+
 'html[data-ui] #home{height:calc(100vh/var(--ui))}html[data-ui] body.tkhome{zoom:var(--ui);min-height:calc(100vh/var(--ui))}'+
 'html[data-ui] #ds{max-width:calc(100vw/var(--ui));max-height:calc(94vh/var(--ui))}html[data-ui] #dlg>.box{max-height:calc(94vh/var(--ui));max-width:calc(100vw/var(--ui))}'+
 'html[data-ui] #sub,html[data-ui] #bp,html[data-ui] #boil,html[data-ui] #np,html[data-ui] #pp,html[data-ui] #fm,html[data-ui] #pm,html[data-ui] #cp,html[data-ui] #lm,html[data-ui] #am,html[data-ui] #cm,html[data-ui] #tm,html[data-ui] #om,html[data-ui] #xmenu{transform:scale(var(--ui));transform-origin:0 0}'+
 'html[data-ui] #bp{top:calc(var(--tbh,40px)*var(--ui) + 56px)}'+
 '@media (max-width:820px){html[data-wrap-top] #top,html[data-wrap-top] #mvt{flex-wrap:wrap;height:auto;min-height:40px;overflow:visible;padding-top:3px;padding-bottom:3px;row-gap:2px}html[data-wrap-tl] #tb,html[data-wrap-tl] #mvb{flex-wrap:wrap;overflow:visible;row-gap:2px}}'+
 'html[data-ui] #boil{transform-origin:100% 0}html[data-ui] .vxp{transform:scale(var(--ui));transform-origin:0 0;max-width:calc((100% - 16px)/var(--ui))}'+
 'html[data-ui] #tb{zoom:var(--ui)}html[data-ui] #sd{zoom:var(--ui);max-width:calc(96%/var(--ui))}html[data-ui] #tlw{--ctlh:calc(26px*var(--ui))}'+
 'html[data-ui] .ctl,html[data-ui] .lane,html[data-ui] .cells i,html[data-ui] .ctl.aud,html[data-ui] .lane.aud{height:var(--ctlh)}'+
 'html[data-ui] .cells i{line-height:var(--ctlh);font-size:calc(10px*var(--ui))}html[data-ui] .ctl{font-size:calc(12px*var(--ui))}html[data-ui] .ctl button,html[data-ui] .ctl .grip,html[data-ui] .ctl .ty,html[data-ui] .ctl .ch{zoom:calc(1 + (var(--ui) - 1)*.5)}'+
 'html[data-ui] #sub{max-width:calc((100vw - 16px)/var(--ui));max-height:calc((100vh - 56px)/var(--ui));overflow-y:auto}'+
 '@media(max-width:599px){html[data-ui] #home,html[data-ui] body.tkhome{zoom:1!important;height:100%!important;min-height:0!important}}'+
 'input[type=range],input[type=checkbox],input[type=radio]{accent-color:var(--tk,auto)}';
document.head.appendChild(st);
const T={presets:PRE,
 /* the size really used: never so big that the tool panels no longer fit the window (short or narrow screens get less) */
 eff(u){u/=100;return Math.round((u<=1?u:Math.max(1,Math.min(u,innerHeight/560,innerWidth/340)))*100)/100},
 get(){let p=ls(K.preset,'');if(!PRE[p])p=ls(K.theme,'dark')=='light'?'light':'dark';const a=ls(K.accent,'');return{preset:p,accent:a===''?null:+a,ui:Math.min(150,Math.max(80,+ls(K.ui,100)||100)),wt:ls(K.wt,ls(K.wrap,''))=='1',wl:ls(K.wl,ls(K.wrap,''))=='1'}},
 apply(){const s=T.get(),P=PRE[s.preset],r=document.documentElement,sty=r.style;
  r.dataset.theme=P.b;r.dataset.preset=s.preset;for(const v of VARS)sty.removeProperty(v);
  for(const v in P.v)sty.setProperty(v,P.v[v]);
  if(s.accent!=null){const l=P.b=='light'?42:66;sty.setProperty('--tk','hsl('+s.accent+',85%,'+l+'%)');sty.setProperty('--sel','hsl('+s.accent+',80%,58%)')}
  if(s.wt)r.dataset.wrapTop='1';else{delete r.dataset.wrapTop;sty.removeProperty('--tbh')}
  if(s.wl)r.dataset.wrapTl='1';else delete r.dataset.wrapTl;
  if(s.ui!=100||s.wt||s.wl){r.dataset.ui='1';sty.setProperty('--ui',String(T.eff(s.ui)))}else delete r.dataset.ui;
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=P.v['--p']||(P.b=='light'?'#ffffff':'#232325');
  dispatchEvent(new Event('tkthemechange'))},
 set(o){if(o.preset!=null){put(K.preset,o.preset);put(K.theme,PRE[o.preset].b)}
  if('accent' in o)put(K.accent,o.accent==null?'':o.accent);if(o.ui!=null)put(K.ui,o.ui);if('wt' in o)put(K.wt,o.wt?'1':'');if('wl' in o)put(K.wl,o.wl?'1':'');T.apply()},
 /* builds the settings controls; works in any page. part: 'theme' (preset + accent), 'size' (interface size), none = both */
 ui(part){const e=(t,c,h)=>{const n=document.createElement(t);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n};
  const box=e('div','tkth');const s=T.get();
  const row=(t,el)=>{const l=e('label','',t);l.append(el);return l};
  const pr=e('select');pr.innerHTML=Object.keys(PRE).map(k=>'<option value="'+k+'">'+PRE[k].n+'</option>').join('');pr.value=s.preset;pr.onchange=()=>T.set({preset:pr.value});
  const hue=e('input');hue.type='range';hue.min=0;hue.max=360;hue.value=s.accent==null?210:s.accent;
  hue.style.cssText='background:linear-gradient(90deg,#f44,#fd4,#4f4,#4ff,#44f,#f4f,#f44);height:6px;border-radius:3px;-webkit-appearance:none;appearance:none';
  hue.oninput=()=>T.set({accent:+hue.value});
  const rs=e('button','tx','Reset');rs.type='button';rs.onclick=()=>{T.set({accent:null});hue.value=210};
  const w=e('span','pvr');w.append(hue,rs);
  const ui=e('select');ui.innerHTML=[80,90,100,110,125,150].map(v=>'<option value="'+v+'">'+v+'%</option>').join('');ui.value=String(s.ui);if(ui.value!=String(s.ui)){const o=e('option',0,s.ui+'%');o.value=s.ui;ui.append(o);ui.value=String(s.ui)}
  ui.onchange=()=>T.set({ui:+ui.value});
  const u=ui;
  if(part!='size')box.append(row('Preset',pr),row('Accent color',w));
  if(part!='theme'){box.append(row('Interface size',u));
  for(const[k,t]of[['wt','Wrap top toolbar'],['wl','Wrap timeline toolbar']]){const c=e('input');c.type='checkbox';c.checked=s[k];c.onchange=()=>T.set({[k]:c.checked});box.append(row(t,c))}}return box}};

/* floating panels are scaled with a transform (their left/top stay in window pixels); keep them inside the window after they open or move */
const PAN='#bp,#boil,#np,#pp,#fm,#pm,#cp,#lm,#am,#cm,#tm,#om,#xmenu';let busy=0;
function fit(el){if(busy||!document.documentElement.dataset.ui||el.hidden)return;const c=getComputedStyle(el);if(c.display=='none'||c.position!='fixed')return;
 const r=el.getBoundingClientRect();if(!r.width)return;const W=innerWidth,H=innerHeight,u=+getComputedStyle(document.documentElement).getPropertyValue('--ui')||1;
 busy=1;try{if(r.height>H-8){el.style.maxHeight=(H-8)/u+'px';el.style.overflowY='auto'}
  const r2=el.getBoundingClientRect();let dx=0,dy=0;if(r2.right>W-2)dx=W-2-r2.right;if(r2.left+dx<2)dx=2-r2.left;if(r2.bottom>H-2)dy=H-2-r2.bottom;if(r2.top+dy<2)dy=2-r2.top;
  if(dx)el.style.left=(parseFloat(c.left)||r2.left)+dx+'px';if(dy)el.style.top=(parseFloat(c.top)||r2.top)+dy+'px'}finally{busy=0}}
function watch(){new MutationObserver(l=>{if(busy)return;const seen=new Set();for(const m of l){const e=m.target;if(e.nodeType==1&&e.matches&&e.matches(PAN))seen.add(e)}seen.forEach(fit)}).observe(document.body,{attributes:true,attributeFilter:['style','hidden','class'],subtree:true,childList:false});
 addEventListener('resize',()=>document.querySelectorAll(PAN).forEach(fit))}
if(document.body)watch();else addEventListener('DOMContentLoaded',watch);
/* with wrapping on, the top toolbar can be several rows tall: panels under it follow its height */
function tbh(){const t=document.querySelector('#top,#mvt'),r=document.documentElement;if(!t||!r.dataset.wrapTop)return;const u=+getComputedStyle(r).getPropertyValue('--ui')||1,h=Math.round(t.getBoundingClientRect().height/u*10)/10,o=r.style.getPropertyValue('--tbh');if(o!=h+'px'){r.style.setProperty('--tbh',h+'px');dispatchEvent(new Event('tkthemechange'))}}
addEventListener('DOMContentLoaded',()=>{const t=document.querySelector('#top,#mvt');if(t&&window.ResizeObserver)new ResizeObserver(tbh).observe(t);addEventListener('resize',tbh)});
/* the page itself never pinch-zooms (only the canvas does, with its own gesture): iOS gesture events, two-finger touches outside the canvas, and ctrl + wheel / trackpad pinch */
for(const t of['gesturestart','gesturechange','gestureend'])document.addEventListener(t,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1&&e.cancelable)e.preventDefault()},{passive:false});
addEventListener('wheel',e=>{if(e.ctrlKey&&!e.defaultPrevented)e.preventDefault()},{passive:false});
/* touch: a long press (450 ms, finger still) is a right click, in every app. Safari on iPad never sends contextmenu for touch, and where a browser does send it the native one wins. Not started on inputs or on the timeline start / end flags (they have their own hold), nor when a second finger lands or the finger moves. A page can set window.TKLongSkip(e) to opt a spot out (Animate: the canvas while a finger could be drawing or resting for the erase hold). */
(function(){let t=0,id=0,x0=0,y0=0,nat=0;const off=()=>{clearTimeout(t);t=0};
addEventListener('contextmenu',e=>{if(e.isTrusted)nat=Date.now()},true);
addEventListener('pointerdown',e=>{off();if(e.pointerType!='touch'||!e.isPrimary)return;const g=e.target;if(!g.closest||g.closest('input,select,textarea,[contenteditable],.rg,.mrg,#ldp')||window.TKLongSkip&&window.TKLongSkip(e))return;
 id=e.pointerId;x0=e.clientX;y0=e.clientY;const t0=Date.now();
 t=setTimeout(()=>{t=0;if(nat>=t0)return;const el=document.elementFromPoint(x0,y0)||g;if(window.TKLongHit&&window.TKLongHit({target:g}))window.TKLongAbort(g,id);if(!el.dispatchEvent(new MouseEvent('contextmenu',{bubbles:true,cancelable:true,composed:true,clientX:x0,clientY:y0,button:2,view:window})))navigator.vibrate&&navigator.vibrate(12)},450)},true);
addEventListener('pointermove',e=>{if(t&&e.pointerId==id&&Math.hypot(e.clientX-x0,e.clientY-y0)>8)off()},true);
for(const k of['pointerup','pointercancel'])addEventListener(k,off,true)})();
/* like a desktop app: only text boxes and editable text can be selected */document.addEventListener('selectstart',e=>{const t=e.target,n=t&&(t.nodeType==3?t.parentElement:t);if(n&&n.closest&&n.closest('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=button]):not([type=file]),textarea,[contenteditable=true],[contenteditable=""],[contenteditable=plaintext-only],.tkselect'))return;e.preventDefault()},true);
window.TKTheme=T;T.apply();addEventListener('DOMContentLoaded',()=>T.apply());let e0=0;addEventListener('resize',()=>{const e=T.eff(T.get().ui);if(e!=e0){e0=e;T.apply()}});
})();
