/* Client-side search over page sections, shortcuts and glossary terms. */
(function(){
const $=s=>document.querySelector(s),esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let index=null,sel=0;
function build(){index=[];
  for(const[,pages]of NAV)for(const[id,title]of pages){const t=document.createElement('template');t.innerHTML=PAGES[id].html;
    let cur={url:'#/'+id,page:title,title,text:PAGES[id].summary+' '};index.push(cur);
    const walk=node=>{for(const n of node.childNodes){
      if(n.nodeType==3){cur.text+=n.textContent;continue}if(n.nodeType!=1)continue;
      if(n.tagName=='H1')continue;
      if((n.tagName=='H2'||n.tagName=='H3')&&n.id){cur={url:`#/${id}/${n.id}`,page:title,title:n.textContent,text:''};index.push(cur);continue}
      if(n.matches('details.faq,ol.tutorial')){const key=n.id||n.dataset.id,head=n.dataset.title||n.querySelector('summary').textContent;const keep=cur;cur={url:`#/${id}/${key}`,page:title,title:head,text:''};index.push(cur);
        n.querySelectorAll('li[data-title]').forEach(l=>cur.text+=l.dataset.title+'. ');walk(n);cur=keep;continue}
      if(n.dataset.cap)cur.text+=' '+n.dataset.cap+' ';
      walk(n);cur.text+=' '}};
    walk(t.content)}
  for(const[g,name,keys]of SHORTCUTS)index.push({url:'#/shortcuts',page:'Keyboard Shortcuts · '+g,title:name,text:keys.length?'Default key: '+keys.join(' or '):'No key set by default',kind:1});
  for(const[k,v]of Object.entries(GLOSSARY))index.push({url:'#/glossary/'+Parts.slug(k),page:'Glossary',title:k,text:v,kind:1});
}
function find(q){if(!index)build();const words=q.toLowerCase().split(/\s+/).filter(Boolean);if(!words.length)return[];
  return index.map(s=>{const t=s.title.toLowerCase(),p=s.page.toLowerCase(),x=s.text.toLowerCase();let score=0;
    for(const w of words){if(t.includes(w))score+=10;else if(p.includes(w))score+=3;else if(x.includes(w))score+=1;else return null}
    if(t==q.toLowerCase().trim())score+=20;if(t.startsWith(words[0]))score+=4;return{s,score:score-(s.kind?2:0)}}).filter(Boolean).sort((a,b)=>b.score-a.score).slice(0,30).map(r=>r.s)}
function mark(text,words){let h=esc(text);const re=words.map(w=>esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');return re?h.replace(new RegExp('('+re+')','gi'),'<mark>$1</mark>'):h}
function render(){const q=$('#q').value,words=q.toLowerCase().split(/\s+/).filter(Boolean),r=find(q);sel=0;
  $('#results').innerHTML=r.map((s,i)=>{const x=s.text.replace(/\s+/g,' ').trim(),at=Math.max(0,(words.map(w=>x.toLowerCase().indexOf(w)).filter(n=>n>=0)[0]||0)-40);
    return `<li role="option" aria-selected="${!i}"><a href="${s.url}"><small>${esc(s.page)}</small><b>${mark(s.title,words)}</b><span>${at?'…':''}${mark(x.slice(at,at+120),words)}${x.length>at+120?'…':''}</span></a></li>`}).join('');
  $('#qstat').textContent=!words.length?'Type to search every chapter, shortcut and term.':r.length?`${r.length}${r.length==30?'+':''} results. Enter opens the highlighted one.`:'Nothing found. Try a shorter word.'}
function move(d){const li=[...$('#results').children];if(!li.length)return;li[sel].setAttribute('aria-selected','false');sel=(sel+d+li.length)%li.length;li[sel].setAttribute('aria-selected','true');li[sel].scrollIntoView({block:'nearest'})}
const dlg=$('#search');
function open(){if(dlg.open)return;dlg.showModal();$('#q').select();render()}
$('#searchbtn').onclick=open;$('#qx').onclick=()=>dlg.close();$('#q').oninput=render;
$('#q').onkeydown=e=>{if(e.key=='ArrowDown'){e.preventDefault();move(1)}else if(e.key=='ArrowUp'){e.preventDefault();move(-1)}else if(e.key=='Enter'){const a=$('#results [aria-selected=true] a');if(a){dlg.close();location.hash=a.getAttribute('href')}}};
dlg.addEventListener('click',e=>{if(e.target==dlg||e.target.closest('#results a'))dlg.close()});
addEventListener('keydown',e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);if((e.key=='/'&&!typing)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k')){e.preventDefault();open()}});
window.Search={find};
})();
