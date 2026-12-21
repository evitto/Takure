/* Shared look settings (issue #110): preset theme, accent colour, UI size. Loaded first on every page; saved in this browser. */
(function(){
const K={theme:'takure.theme',preset:'takure.preset',accent:'takure.accent',ui:'takure.ui'};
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
st.textContent='html[data-ui] #ds,html[data-ui] #dlg>.box,html[data-ui] #top,html[data-ui] #sub,html[data-ui] #side,html[data-ui] #home{zoom:var(--ui)}'+
 'html[data-ui] #home{height:calc(100vh/var(--ui))}html[data-ui] body.tkhome{zoom:var(--ui);min-height:calc(100vh/var(--ui))}'+
 'html[data-ui] #ds{max-width:calc(100vw/var(--ui));max-height:calc(94vh/var(--ui))}html[data-ui] #dlg>.box{max-height:calc(94vh/var(--ui));max-width:calc(100vw/var(--ui))}'+
 'html[data-ui] #sub{top:calc(48px/var(--ui));left:calc(8px/var(--ui));max-width:calc((100vw - 16px)/var(--ui));max-height:calc((100vh - 56px)/var(--ui));overflow-y:auto}'+
 '@media(max-width:599px){html[data-ui] #home,html[data-ui] body.tkhome{zoom:1!important;height:100%!important;min-height:0!important}}'+
 'input[type=range],input[type=checkbox],input[type=radio]{accent-color:var(--tk,auto)}';
document.head.appendChild(st);
const T={presets:PRE,
 /* the size really used: never so big that the tool panels no longer fit the window (short or narrow screens get less) */
 eff(u){return Math.round(Math.max(1,Math.min(u/100,innerHeight/560,innerWidth/340))*100)/100},
 get(){let p=ls(K.preset,'');if(!PRE[p])p=ls(K.theme,'dark')=='light'?'light':'dark';const a=ls(K.accent,'');return{preset:p,accent:a===''?null:+a,ui:Math.min(150,Math.max(80,+ls(K.ui,100)||100))}},
 apply(){const s=T.get(),P=PRE[s.preset],r=document.documentElement,sty=r.style;
  r.dataset.theme=P.b;r.dataset.preset=s.preset;for(const v of VARS)sty.removeProperty(v);
  for(const v in P.v)sty.setProperty(v,P.v[v]);
  if(s.accent!=null){const l=P.b=='light'?42:66;sty.setProperty('--tk','hsl('+s.accent+',85%,'+l+'%)');sty.setProperty('--sel','hsl('+s.accent+',80%,58%)')}
  if(s.ui!=100){r.dataset.ui='1';sty.setProperty('--ui',String(T.eff(s.ui)))}else delete r.dataset.ui;
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=P.v['--p']||(P.b=='light'?'#ffffff':'#232325');
  dispatchEvent(new Event('tkthemechange'))},
 set(o){if(o.preset!=null){put(K.preset,o.preset);put(K.theme,PRE[o.preset].b)}
  if('accent' in o)put(K.accent,o.accent==null?'':o.accent);if(o.ui!=null)put(K.ui,o.ui);T.apply()},
 /* builds the Theme settings controls; works in any page */
 ui(){const e=(t,c,h)=>{const n=document.createElement(t);if(c)n.className=c;if(h!=null)n.innerHTML=h;return n};
  const box=e('div','tkth');const s=T.get();
  const row=(t,el)=>{const l=e('label','',t);l.append(el);return l};
  const pr=e('select');pr.innerHTML=Object.keys(PRE).map(k=>'<option value="'+k+'">'+PRE[k].n+'</option>').join('');pr.value=s.preset;pr.onchange=()=>T.set({preset:pr.value});
  const hue=e('input');hue.type='range';hue.min=0;hue.max=360;hue.value=s.accent==null?210:s.accent;
  hue.style.cssText='background:linear-gradient(90deg,#f44,#fd4,#4f4,#4ff,#44f,#f4f,#f44);height:6px;border-radius:3px;-webkit-appearance:none;appearance:none';
  hue.oninput=()=>T.set({accent:+hue.value});
  const rs=e('button','tx','Reset');rs.type='button';rs.onclick=()=>{T.set({accent:null});hue.value=210};
  const w=e('span','pvr');w.append(hue,rs);
  const ui=e('input');ui.type='range';ui.min=80;ui.max=150;ui.step=5;ui.value=s.ui;const un=e('b','',s.ui+'%');
  ui.onchange=()=>T.set({ui:+ui.value});ui.oninput=()=>un.textContent=ui.value+'%';
  const u=e('span','pvr');u.append(ui,un);
  box.append(row('Preset',pr),row('Accent color',w),row('Interface size',u));
  const n=e('p','tkn','Interface size scales the toolbars, menus and dialogs. The canvas and timeline keep their size.');n.style.cssText='font-size:12px;opacity:.7;margin:4px 0 0';box.append(n);return box}};
window.TKTheme=T;T.apply();addEventListener('DOMContentLoaded',()=>T.apply());let e0=0;addEventListener('resize',()=>{const e=T.eff(T.get().ui);if(e!=e0){e0=e;T.apply()}});
})();
