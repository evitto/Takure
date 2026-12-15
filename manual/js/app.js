/* Router and page chrome. Addresses look like #/page or #/page/section, so any section can be linked. */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const flat=NAV.flatMap(([g,p])=>p.map(([id,title])=>({id,title,group:g})));
const side=$('#side'),article=$('#article');
let current=null,heads=[];

let n=0;
side.innerHTML=NAV.map(([g,pages])=>`<details open data-g="${g}"><summary>${g}</summary><ul>${pages.map(([id,t])=>`<li><a href="#/${id}" data-id="${id}"><span class="n">${++n}</span>${t}</a></li>`).join('')}</ul></details>`).join('');

function menu(open){side.classList.toggle('open',open);$('#scrim').hidden=!open;$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!side.classList.contains('open'));$('#scrim').onclick=()=>menu(false);
side.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key=='Escape')menu(false)});

$('#theme').onclick=()=>{const r=document.documentElement,now=r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),next=now=='dark'?'light':'dark';r.dataset.theme=next;try{localStorage.setItem('takure-guide.theme',next)}catch(e){}};

function render(p){const i=flat.indexOf(p),data=PAGES[p.id];
  article.innerHTML=data.html;Parts.enhance(article);
  heads=[...article.querySelectorAll('h2[id],h3[id]')].filter(h=>!h.closest('.tut'));
  const links=heads.map(h=>`<li><a class="${h.tagName=='H3'?'sub':''}" data-to="${h.id}" href="#/${p.id}/${h.id}">${h.textContent}</a></li>`).join('');
  $('#toc ul').innerHTML=links;$('#tocsmall ul').innerHTML=links;$('#tocsmall').open=false;$('#tocsmall').hidden=!heads.length;
  heads.forEach(h=>h.insertAdjacentHTML('beforeend',`<a class="anchor" href="#/${p.id}/${h.id}" aria-label="Link to this section">#</a>`));
  $('#crumbs').innerHTML=`<a href="#/introduction">User guide</a> › ${p.group} › <span aria-current="page">${p.title}</span>`;
  const prev=flat[i-1],next=flat[i+1];
  $('#pager').innerHTML=(prev?`<a class="prev" href="#/${prev.id}"><small>← Previous chapter</small>${prev.title}</a>`:'')+(next?`<a class="next" href="#/${next.id}"><small>Next chapter →</small>${next.title}</a>`:'');
  $$('#side a').forEach(a=>{const on=a.dataset.id==p.id;if(on){a.setAttribute('aria-current','page');a.closest('details').open=true}else a.removeAttribute('aria-current')});
  document.title=(p.id=='introduction'?'':p.title+' · ')+'TAKURE — OFFICIAL USER GUIDE';
}
function route(){
  if(location.hash&&!location.hash.startsWith('#/'))return;
  const[,id,anchor]=location.hash.split('/'),p=flat.find(x=>x.id==id)||flat[0],changed=p!==current,first=!current;
  if(changed){current=p;render(p)}
  menu(false);document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  const t=anchor&&document.getElementById(anchor);
  if(t){if(t.tagName=='DETAILS')t.open=true;requestAnimationFrame(()=>t.scrollIntoView());if(!first){t.tabIndex=-1;t.focus({preventScroll:true})}}
  else if(changed){scrollTo(0,0);if(!first)$('#main').focus({preventScroll:true})}
  else scrollTo(0,0);
  onScroll();
}
/* a link to the address already shown still scrolls there */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a&&a.getAttribute('href')==location.hash){e.preventDefault();route()}});
$('#skip').onclick=e=>{e.preventDefault();$('#main').focus()};
$('#totop').onclick=()=>{scrollTo({top:0,behavior:'smooth'});$('#main').focus({preventScroll:true})};
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;
  $('#reel').style.width=max>0?Math.min(100,scrollY/max*100)+'%':'0';$('#totop').hidden=scrollY<500;
  let on=heads[0];for(const h of heads)if(h.getBoundingClientRect().top<120)on=h;
  $$('#toc a').forEach(a=>a.classList.toggle('on',!!on&&a.dataset.to==on.id))}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
addEventListener('hashchange',route);route();
})();
