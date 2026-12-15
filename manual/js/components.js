/* Turns the short markup used in content/*.js into working parts:
   data-shot, data-compare, data-gallery, <kbd>, <dfn>, .tutorial, data-shortcuts, data-glossary */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(tag,cls,html)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const src=n=>'assets/screens/'+n+'.webp';
const store={get(k,d){try{return JSON.parse(localStorage.getItem('takure-guide.'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('takure-guide.'+k,JSON.stringify(v))}catch(e){}}};
const say=m=>{const l=$('#live');l.textContent='';setTimeout(()=>l.textContent=m,30)};

/* screenshots */
function shotButton(name,alt){const s=(SHOTS.size[name]||[16,10]),b=el('button','shot');b.type='button';b.setAttribute('aria-label','Enlarge picture: '+alt);
  b.innerHTML=`<img src="${src(name)}" alt="${esc(alt)}" width="${s[0]}" height="${s[1]}" loading="lazy">`;b.dataset.full=src(name);b.dataset.cap=alt;return b}
function shot(d){const name=d.dataset.shot,cap=d.dataset.cap||'',f=el('figure',d.className);
  const marks=d.hasAttribute('data-marks')&&SHOTS.marks[name];
  if(!marks){f.append(shotButton(name,d.dataset.alt||cap))}
  else{const w=el('div','marked');w.append(shotButton(name,d.dataset.alt||cap));
    const ul=el('ol','legend');
    marks.forEach((m,i)=>{const a=el('div','area'),p=el('button','pin',i+1),li=el('li'),b=el('button','',`<b>${i+1}</b><span><strong>${esc(m.t)}</strong><br>${esc(m.d)}</span>`);
      a.style.cssText=`left:${m.x}%;top:${m.y}%;width:${m.w}%;height:${m.h}%`;
      p.type=b.type='button';p.style.cssText=`left:${Math.min(97,Math.max(3,m.x+m.w/2))}%;top:${Math.min(96,Math.max(4,m.y+m.h/2))}%`;p.setAttribute('aria-label',m.t);
      const on=()=>{$$('.area',w).forEach(x=>x.classList.remove('on'));$$('button',ul).forEach(x=>x.classList.remove('on'));a.classList.add('on');b.classList.add('on')};
      for(const x of [p,b]){x.onclick=on;x.onfocus=on;x.onmouseenter=on}
      w.append(a,p);li.append(b);ul.append(li)});
    f.append(w,ul)}
  if(cap)f.append(el('figcaption','',esc(cap)));d.replaceWith(f)}
function compare(d){const[a,b]=d.dataset.compare.split(','),[la,lb]=(d.dataset.labels||'Before,After').split(','),cap=d.dataset.cap||'';
  const s=SHOTS.size[a]||[16,10],f=el('figure','compare '+d.className);
  f.innerHTML=`<div class="stage"><img src="${src(a)}" alt="${esc(la+': '+cap)}" width="${s[0]}" height="${s[1]}" loading="lazy"><img class="after" src="${src(b)}" alt="${esc(lb+': '+cap)}" loading="lazy"><span class="bar"></span><span class="tag">${esc(la)}</span><span class="tag r">${esc(lb)}</span></div><input type="range" min="0" max="100" value="50" aria-label="Slide to compare ${esc(la)} and ${esc(lb)}"><figcaption>${esc(cap)} Move the slider to compare.</figcaption>`;
  $('input',f).oninput=e=>$('.stage',f).style.setProperty('--x',e.target.value+'%');d.replaceWith(f)}
function gallery(d){const g=el('div','gallery');for(const item of d.dataset.gallery.split(';')){const[n,c]=item.split('|'),f=el('figure');f.append(shotButton(n.trim(),c.trim()),el('figcaption','',esc(c.trim())));g.append(f)}d.replaceWith(g)}

/* lightbox */
let list=[],at=0;
function show(i){at=(i+list.length)%list.length;const b=list[at];$('#lbimg').src=b.dataset.full;$('#lbimg').alt=b.dataset.cap;$('#lbcap').textContent=b.dataset.cap;$('#lbp').hidden=$('#lbn').hidden=list.length<2}
document.addEventListener('click',e=>{const b=e.target.closest('.shot');if(b){list=$$('#article .shot');show(list.indexOf(b));$('#lightbox').showModal()}});
$('#lbx').onclick=()=>$('#lightbox').close();$('#lbp').onclick=()=>show(at-1);$('#lbn').onclick=()=>show(at+1);
$('#lightbox').addEventListener('click',e=>{if(e.target.id=='lightbox')e.target.close()});
$('#lightbox').addEventListener('keydown',e=>{if(e.key=='ArrowLeft')show(at-1);if(e.key=='ArrowRight')show(at+1)});

/* copy buttons for shortcuts */
const keyHTML=k=>`<button type="button" class="key" data-copy="${esc(k)}" title="Copy ${esc(k)}" aria-label="Copy shortcut ${esc(k)}"><kbd>${esc(k)}</kbd></button>`;
function copy(t){const old=()=>{const a=el('textarea');a.value=t;a.style.position='fixed';a.style.opacity=0;document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok?Promise.resolve():Promise.reject()};
  return navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(t).catch(old):old()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;copy(b.dataset.copy).then(()=>{b.classList.add('done');say(b.dataset.copy+' copied');setTimeout(()=>b.classList.remove('done'),1400)},()=>say('Copying is blocked by this browser'))});

/* tooltips for terms */
const terms=Object.fromEntries(Object.entries(GLOSSARY).map(([k,v])=>[k.toLowerCase(),[k,v]]));
const tip=$('#tip');
function tipShow(b){tip.textContent=b.dataset.def;tip.hidden=false;const r=b.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';tip.style.top=(r.top-h-8<72?r.bottom+8:r.top-h-8)+'px';b.setAttribute('aria-describedby','tip')}
const tipHide=()=>tip.hidden=true;
function term(d){const t=terms[(d.dataset.term||d.textContent).toLowerCase()];if(!t)return;const b=el('button','term',d.innerHTML);b.type='button';b.dataset.def=t[1];b.onmouseenter=b.onfocus=b.onclick=()=>tipShow(b);b.onmouseleave=b.onblur=tipHide;d.replaceWith(b)}
addEventListener('scroll',tipHide,{passive:true});addEventListener('keydown',e=>{if(e.key=='Escape')tipHide()});

/* step-by-step tutorials; progress is kept in this browser */
function tutorial(src_){const id=src_.dataset.id,steps=$$(':scope>li',src_),n=steps.length;
  const st=store.get('tut.'+id,{done:[],at:0,all:false});
  const box=el('section','tut');box.id=id;
  box.innerHTML=`<h3>${esc(src_.dataset.title)}</h3><p class="meta">${esc(src_.dataset.meta||'')}</p><progress max="${n}" value="0" aria-label="Tutorial progress"></progress><p class="meta count"></p><div class="frames"></div>`;
  const ol=el('ol');steps.forEach(li=>{li.prepend(el('h4','',''));ol.append(li)});
  const ctl=el('div','ctl','<button type="button" class="prev">Back</button><button type="button" class="main done">Mark done and continue</button><button type="button" class="next">Skip</button><button type="button" class="all"></button><button type="button" class="reset">Start over</button>');
  box.append(ol,ctl);
  const fr=$('.frames',box);steps.forEach((li,i)=>{const b=el('button','',i+1);b.type='button';b.setAttribute('aria-label','Step '+(i+1)+': '+li.dataset.title);b.onclick=()=>{st.at=i;draw()};fr.append(b);$('h4',li).textContent=`Step ${i+1} of ${n}: ${li.dataset.title}`});
  function draw(){st.at=Math.min(n-1,Math.max(0,st.at));
    steps.forEach((li,i)=>li.hidden=!st.all&&i!=st.at);
    $$('button',fr).forEach((b,i)=>{b.classList.toggle('done',st.done.includes(i));if(i==st.at)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
    $('progress',box).value=st.done.length;
    $('.count',box).textContent=st.done.length==n?`Completed. All ${n} steps done.`:`${st.done.length} of ${n} steps done`;
    $('.prev',box).disabled=st.at==0;$('.next',box).disabled=st.at==n-1;$('.all',box).textContent=st.all?'Show one step at a time':'Show all steps';
    store.set('tut.'+id,st);document.dispatchEvent(new CustomEvent('tutorial'))}
  $('.prev',box).onclick=()=>{st.at--;draw()};$('.next',box).onclick=()=>{st.at++;draw()};
  $('.done',box).onclick=()=>{if(!st.done.includes(st.at))st.done.push(st.at);say('Step '+(st.at+1)+' marked done');st.at++;draw()};
  $('.all',box).onclick=()=>{st.all=!st.all;draw()};$('.reset',box).onclick=()=>{st.done=[];st.at=0;draw()};
  src_.replaceWith(box);draw()}
function overview(d){const draw=()=>{if(!d.isConnected){document.removeEventListener('tutorial',draw);return}d.innerHTML='<strong>Your progress</strong><ul>'+$$('#article .tut').map(t=>{const p=$('progress',t);return `<li><a href="#/tutorials/${t.id}">${esc($('h3',t).textContent)}</a>: ${p.value} of ${p.max}${p.value==p.max?' ✓':''}</li>`}).join('')+'</ul>'};document.addEventListener('tutorial',draw);draw()}

/* shortcut reference */
function shortcuts(d){d.innerHTML=`<div class="filters"><input type="search" placeholder="Filter by action or key" aria-label="Filter shortcuts"><select aria-label="App"><option value="">Both apps</option><option value="a">Takure Animate</option><option value="m">Takure Movie Maker</option></select><label><input type="checkbox" class="keyed"> Only with a default key</label><label><input type="checkbox" class="mac"> Show Mac keys</label></div><p class="muted count" role="status"></p><div class="table"><table class="sctable"><thead><tr><th>Action</th><th>Default key</th></tr></thead><tbody></tbody></table></div>`;
  const q=$('input[type=search]',d),app=$('select',d),keyed=$('.keyed',d),mac=$('.mac',d);mac.checked=/Mac|iPhone|iPad/.test(navigator.platform||'');
  function draw(){const words=q.value.toLowerCase().split(/\s+/).filter(Boolean);let last='',n=0,h='';
    for(const[g,name,keys,apps]of SHORTCUTS){if(app.value&&!apps.includes(app.value))continue;if(keyed.checked&&!keys.length)continue;
      const shown=mac.checked?keys.map(k=>k.replace('Ctrl','⌘').replace('Alt','⌥')):keys,hay=(g+' '+name+' '+keys.join(' ')+' '+shown.join(' ')).toLowerCase();
      if(!words.every(w=>hay.includes(w)))continue;n++;if(g!=last){h+=`<tr class="group-row"><th colspan="2">${esc(g)}</th></tr>`;last=g}
      h+=`<tr><td>${esc(name)}</td><td><div class="keys">${shown.map(keyHTML).join('')||'<span class="muted">No key set</span>'}</div></td></tr>`}
    $('tbody',d).innerHTML=h||'<tr><td colspan="2">Nothing matches. Try fewer letters.</td></tr>';$('.count',d).textContent=n+' action'+(n==1?'':'s')}
  q.oninput=app.onchange=keyed.onchange=mac.onchange=draw;draw()}

const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function glossary(d){const dl=el('dl','gloss');for(const[k,v]of Object.entries(GLOSSARY).sort((a,b)=>a[0].localeCompare(b[0]))){const t=el('dt','',esc(k));t.id=slug(k);dl.append(t,el('dd','',esc(v)))}d.replaceWith(dl)}

window.Parts={slug,enhance(root){
  $$('[data-shot]',root).forEach(shot);$$('[data-compare]',root).forEach(compare);$$('[data-gallery]',root).forEach(gallery);
  $$('kbd',root).forEach(k=>{if(!k.closest('button,summary,a'))k.outerHTML=keyHTML(k.textContent)});
  $$('dfn',root).forEach(term);$$('ol.tutorial',root).forEach(tutorial);$$('[data-overview]',root).forEach(overview);
  $$('[data-shortcuts]',root).forEach(shortcuts);$$('[data-glossary]',root).forEach(glossary);
  $$('table',root).forEach(t=>{if(!t.parentNode.classList.contains('table')){const w=el('div','table');t.replaceWith(w);w.append(t)}});
}};
})();
