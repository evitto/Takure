"""Keyframe layer test: python3 tools/kf.py
Builds a scene with two raster layers, puts one into a keyframe layer (issue #68) and checks: membership and stacking, the pose at keys and between them, pixels of a member moved / scaled / faded in an export-style paint (mode 'c'), nesting, drag in / out, duplicate, delete, undo, timeline rows (indent, fold), and playback with a keyframe layer. Prints OK or the failures."""
import asyncio,json,sys,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','takure-animate.html'))
JS='''async()=>{
Store.fs=false;const W=640,H=360,N=24,F=[];const ok=(n,v,x)=>{if(!v)F.push(n+(x!==undefined?' '+JSON.stringify(x):''))};
const sq=(col,x,y,w)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(x,y,w,w);return c.toDataURL('image/png')};
const d=newDoc({w:W,h:H,bl:0,name:'kf',fps:24,bg:'#ffffff'});d.layers=[];
const mk=(name,col,x,y,w)=>{const l=mkLayer(name,'raster');const src=sq(col,x,y,w);for(let i=0;i<N;i++)l.clips.push({id:uid(),d:1,f:{id:uid(),img:src,strokes:[]}});return l};
const A=mk('A','#ff0000',100,100,40),B=mk('B','#0000ff',400,200,40);d.layers.push(B,A);d.n=N;d.end=N-1;Store.mem.set(d.id,d);await open(d.id);
for(let i=0;i<60&&!(S.doc.layers.every(l=>l.clips.every(c=>{const m=IC.get(c.f.img);return m&&m.complete&&m.naturalWidth}))||0);i++)await new Promise(r=>setTimeout(r,100));
const px=(t,x,y)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,t,0,'c');const q=g.getImageData(x,y,1,1).data;return[q[0],q[1],q[2],q[3]]};
const near=(a,b,t=12)=>a.every((v,i)=>Math.abs(v-b[i])<=t);
S.lid=A.id;addLayer('kf');
const K=S.doc.layers.find(l=>l.type=='kf');ok('kf made',!!K);ok('kf above A',S.doc.layers.indexOf(K)==S.doc.layers.indexOf(A)+1);ok('A member',A.p==K.id);ok('B free',!B.p);
ok('one key',K.keys.length==1&&K.keys[0].cam.op===1);
// flat: nothing moves with one key at rest, the square is where it was
ok('at rest',near(px(0,120,120),[255,0,0,255]));
const T0=t=>camOf(S.doc,t,K);
// stretch (sy) and skew about the frame centre: A is 100..140 square; y x2 -> rows 20..100; skew X 45 -> x shifts by the row's distance from the centre
{const c0=K.keys[0].cam;c0.sy=2;ok('stretch: inside',near(px(0,120,60),[255,0,0,255]),px(0,120,60));ok('stretch: old place empty',near(px(0,120,120),[255,255,255,255]));ok('stretch: x unchanged',near(px(0,141,60),[255,255,255,255]));ok('camOf sy',Math.abs(T0(0).sy-2)<1e-9);
delete c0.sy;c0.skx=45;ok('skew: moved row',near(px(0,60,120),[255,0,0,255]),px(0,60,120));ok('skew: old place empty',near(px(0,120,120),[255,255,255,255]));
const m=kfMat(S.doc,kfChain(S.doc,A),0).m;ok('kfMat skew',Math.abs(m.c-1)<1e-6,m.c);delete c0.skx}
K.keys.push({id:uid(),f:12,cam:{px:100,py:50,sc:1,rot:0,op:1,ei:0,eo:0}},{id:uid(),f:23,cam:{px:100,py:50,sc:2,rot:0,op:.5,ei:0,eo:0}});
const T=(t)=>camOf(S.doc,t,K);
ok('pose f0',Math.abs(T(0).px)<1e-6);ok('pose f12',Math.abs(T(12).px-100)<1e-6&&Math.abs(T(12).py-50)<1e-6);ok('pose f6 between',T(6).px>5&&T(6).px<95,T(6).px);ok('pose op f23',Math.abs(T(23).op-.5)<1e-6);ok('hold after',Math.abs(T(30).sc-2)<1e-6);
ok('camOf default layer is the camera',camOf(S.doc,3)===null);
// pixels: frame 12 the member is 100,50 further; B did not move
ok('moved: new place',near(px(12,220,170),[255,0,0,255]),px(12,220,170));ok('moved: old place empty',near(px(12,120,120),[255,255,255,255]));ok('B stays',near(px(12,420,220),[0,0,255,255]));
// frame 23: scale 2 about the frame centre (320,180) + (100,50), half opacity: square 100..140 -> centre 120,120: 320+100+(120-320)*2=20..? check inside the scaled square
{const cx=320+100+(120-320)*2,cy=180+50+(120-180)*2;const p=px(23,Math.round(cx),Math.round(cy));ok('scaled + faded',near(p,[255,128,128,255],14),p)}
// hidden group hides members
K.vis=false;ok('hidden kf hides members',near(px(12,220,170),[255,255,255,255])&&near(px(12,420,220),[0,0,255,255]));K.vis=true;
// the group's own opacity multiplies
K.op=.5;{const p=px(12,220,170);ok('layer opacity',near(p,[255,128,128,255],14),p)}K.op=1;
// editor: flat unless the keyframe layer is selected
const ed=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,12,1);return[[...g.getImageData(120,120,1,1).data],[...g.getImageData(220,170,1,1).data]]};
S.lid=B.id;S.cur=12;{const[f,p]=ed();ok('editor shows the pose when a layer outside is current',p[0]>200&&p[1]<60&&f[3]<30,[f,p])}
S.lid=A.id;{const[f,p]=ed();ok('editor flat while a layer inside is current',f[0]>200&&f[1]<60&&p[3]<30,[f,p])}
K.off=1;S.lid=B.id;{const[f,p]=ed();ok('keyframes off: flat',f[0]>200&&f[1]<60&&p[3]<30,[f,p])}K.off=0;
S.lid=K.id;{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,12,1);const q=g.getImageData(220,170,1,1).data;ok('editor shows the pose when the keyframe layer is current',q[0]>200&&q[1]<60,[...q])}
// membership: put B in, out
snap();ok('put B in',kfPut(B,K));ok('B under K',S.doc.layers.indexOf(B)==S.doc.layers.indexOf(K)-1&&B.p==K.id);ok('B moves',near(px(12,420+100,220+50),[0,0,255,255]));
ok('kfDesc',kfDesc(S.doc,K).length==3);kfOut(B);ok('B out above K',!B.p&&S.doc.layers.indexOf(B)==S.doc.layers.indexOf(K)+1);
kfPut(B,K);
// nesting: a keyframe layer around K
S.lid=K.id;addLayer('kf');const K2=S.doc.layers.find(l=>l.type=='kf'&&l!==K);ok('nested',K.p==K2.id&&!K2.p&&kfDesc(S.doc,K2).length==4);
K2.keys=[{id:uid(),f:0,cam:{px:0,py:0,sc:1,rot:0,op:1}},{id:uid(),f:23,cam:{px:30,py:0,sc:1,rot:0,op:1}}];
ok('nested chain',kfChain(S.doc,A).length==2&&kfChain(S.doc,A)[0]===K2);
// frame 0: K at rest, K2 at rest; frame 23 K2 is 30 further (K: px100 sc2 about centre); just check the square left the old place
ok('nested moves',!near(px(23,120,120),[255,0,0,255]));
// duplicate the outer group: copies keep their structure
const n0=S.doc.layers.length;S.lid=K2.id;dupLayer(1);ok('dup group size',S.doc.layers.length==n0+4,S.doc.layers.length);{const k=S.doc.layers.filter(l=>l.type=='kf');const ids=new Set(S.doc.layers.map(l=>l.id));ok('dup ids unique',ids.size==S.doc.layers.length);ok('dup parents valid',S.doc.layers.every(l=>!l.p||ids.has(l.p)))}
// undo brings it back
undo();ok('undo dup',S.doc.layers.length==n0,S.doc.layers.length);
// delete the outer group deletes what is inside
S.doc.layers.unshift(mkLayer('C','raster'));S.lid=K2.id;removeLayer(K2.id);ok('remove group takes what is inside',S.doc.layers.length==1&&S.doc.layers[0].name=='C',S.doc.layers.map(l=>l.name));
undo();ok('undo remove',S.doc.layers.length==n0+1,S.doc.layers.length);
// timeline rows
tl();{const rows=[...document.querySelectorAll('#tl .row[data-r]')];const r=id=>rows.find(x=>x.dataset.r==id);const kd=id=>r(id).querySelector('.ctl').classList.contains('kfm');ok('timeline: A indented',kd(A.id)&&!kd(K2.id));ok('timeline: fold button',!!r(K2.id).querySelector('[data-a=kfold]'));
S.kfold.add(K2.id);tl();ok('folded hides members',document.querySelector('#tl .row[data-r="'+A.id+'"]').hidden&&!document.querySelector('#tl .row[data-r="'+K2.id+'"]').hidden);S.kfold.clear();tl()}
// playback with a keyframe layer: runs, repaints between frames, no errors
S.lid=B.id;S.cur=0;S.loop=1;play();await new Promise(r=>setTimeout(r,1500));const adv=S.cur;ok('playing advances',adv>0,adv);ok('kfRun',kfRun());const ct=CAMT;if(S.play)play();
return{failures:F,layers:S.doc.layers.map(l=>l.name+(l.p?'<'+S.doc.layers.find(x=>x.id==l.p).name:'')),adv}}'''
DRAG_SETUP='''()=>{Store.fs=false;const d=newDoc({w:640,h:360,bl:0,name:'kfd',fps:24,bg:'#ffffff'});d.layers=[];const mk=n=>{const l=mkLayer(n,'raster');l.clips.push({id:uid(),d:1,f:{id:uid(),img:null,strokes:[]}});return l};
const B=mk('B'),A=mk('A'),K=mkLayer('K','kf');K.keys=[{id:uid(),f:0,cam:{px:0,py:0,sc:1,rot:0,op:1}},{id:uid(),f:5,cam:{px:10,py:0,sc:1,rot:0,op:1}}];A.p=K.id;d.layers.push(B,A,K);d.n=6;d.end=5;Store.mem.set(d.id,d);return open(d.id).then(()=>{S.lid=B.id;tl();return{B:B.id,A:A.id,K:K.id}})}'''
DRAG_CHECK='''()=>{const by=n=>S.doc.layers.find(l=>l.name==n);return S.doc.layers.map(l=>l.name+(l.p?'<'+S.doc.layers.find(x=>x.id==l.p).name:''))}'''
APPLY='''async()=>{Store.fs=false;const F=[],W=640,H=360,N=8;const ok=(n,v,x)=>{if(!v)F.push(n+(x!==undefined?' '+JSON.stringify(x):''))};
const sq=(col,x,y,w)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(x,y,w,w);g.fillStyle='#000';g.fillRect(x,y,w/2,6);return c.toDataURL('image/png')};
const wait=async()=>{for(let i=0;i<60&&!(S.doc.layers.every(l=>l.clips.every(c=>!c.f||!c.f.img||(()=>{const m=IC.get(c.f.img);return m&&m.complete&&m.naturalWidth})()))||0);i++)await new Promise(r=>setTimeout(r,100))};
const shot=t=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,t,0,'c');return g.getImageData(0,0,W,H).data};
const diff=(a,b)=>{let sum=0,bad=0;for(let i=0;i<a.length;i++){const q=Math.abs(a[i]-b[i]);sum+=q;if(q>40)bad++}return{mean:sum/a.length,bad}};
const keys=[{id:uid(),f:0,cam:{px:0,py:0,sc:1,rot:0,op:1,ei:0,eo:0}},{id:uid(),f:N-1,cam:{px:140,py:60,sc:1.5,rot:30,op:.6,ei:0,eo:0}}];
const build=async kind=>{const d=newDoc({w:W,h:H,bl:0,name:'ap',fps:24,bg:'#ffffff'});d.layers=[];
 const R=mkLayer('R',kind);if(kind=='raster')R.clips.push({id:uid(),d:N,f:{id:uid(),img:sq('#ff0000',100,100,60),strokes:[]}});else R.clips.push({id:uid(),d:N,f:{id:uid(),strokes:[{c:'#ff0000',o:1,s:14,k:[[100,100,.5,90,100,110,100],[200,160,.5,190,160,210,160]],br:vBr({ps:true,pmin:20,pmax:100})}]}});
 const Bl=mkLayer('B','raster');Bl.clips.push({id:uid(),d:N,f:{id:uid(),img:sq('#0000ff',400,200,40),strokes:[]}});
 d.layers.push(Bl,R);d.n=N;d.end=N-1;Store.mem.set(d.id,d);await open(d.id);await wait();S.lid=R.id;addLayer('kf');const K=S.doc.layers.find(l=>l.type=='kf');K.keys=JSON.parse(JSON.stringify(keys));return{R,Bl,K}};
for(const kind of['raster','vector']){
 const{R,Bl,K}=await build(kind);const before=[...Array(N).keys()].map(shot),n0=S.doc.layers.length;
 await kfApply(K.id);await new Promise(r=>setTimeout(r,800));await wait();const after=[...Array(N).keys()].map(shot);
 ok(kind+': keyframe layer gone',!S.doc.layers.some(l=>l.type=='kf')&&S.doc.layers.length==n0-1);
 ok(kind+': member free',!S.doc.layers.find(l=>l.name=='R').p);
 const R2=S.doc.layers.find(l=>l.name=='R');ok(kind+': held frame divided',R2.clips.length>=N-1&&R2.clips.every(c=>c.d>=1),R2.clips.map(c=>c.d));
 ok(kind+': other layer untouched',S.doc.layers.find(l=>l.name=='B').clips.length==1);
 for(let t=0;t<N;t++){const q=diff(before[t],after[t]);ok(kind+' frame '+t+' looks the same',q.mean<(kind=='raster'?.6:1.5)&&q.bad<(kind=='raster'?400:1500),q)}
 undo();await wait();ok(kind+': undo brings the keyframe layer back',S.doc.layers.some(l=>l.type=='kf')&&S.doc.layers.find(l=>l.name=='R').clips.length==1&&S.doc.layers.find(l=>l.name=='R').p===S.doc.layers.find(l=>l.type=='kf').id)}
// nested: both go
{const{R,K}=await build('raster');const before=[0,3,7].map(shot);S.lid=K.id;addLayer('kf');const K2=S.doc.layers.find(l=>l.type=='kf'&&l!==K);K2.keys=[{id:uid(),f:0,cam:{px:0,py:0,sc:1,rot:0,op:1}},{id:uid(),f:N-1,cam:{px:-40,py:20,sc:1,rot:-10,op:1}}];const b2=[0,3,7].map(shot);
 await kfApply(K2.id);await new Promise(r=>setTimeout(r,800));await wait();const a2=[0,3,7].map(shot);ok('nested: both keyframe layers gone',!S.doc.layers.some(l=>l.type=='kf'));for(let i=0;i<3;i++){const q=diff(b2[i],a2[i]);ok('nested frame '+i,q.mean<.8&&q.bad<600,q)}}
// delete: layer only keeps the content, with content removes it; the dialog offers both
{const{R,Bl,K}=await build('raster');delLayer(K.id);const open1=$('#dl').open,btn=!$('#dl_kf').hidden;ok('dialog open with Delete layer only',open1&&btn,[open1,btn]);$('#dl_kf').click();await new Promise(r=>setTimeout(r,50));
 ok('layer only: keyframe layer gone, content kept',!S.doc.layers.some(l=>l.type=='kf')&&S.doc.layers.some(l=>l.name=='R'),S.doc.layers.map(l=>l.name));ok('layer only: member free',!S.doc.layers.find(l=>l.name=='R').p);undo();await wait();
 ok('layer only: undo',S.doc.layers.some(l=>l.type=='kf'));delLayer(S.doc.layers.find(l=>l.type=='kf').id);$('#dl_ok').click();await new Promise(r=>setTimeout(r,50));
 ok('with content: both gone',!S.doc.layers.some(l=>l.type=='kf'||l.name=='R')&&S.doc.layers.some(l=>l.name=='B'),S.doc.layers.map(l=>l.name));
 // a plain layer still gets the usual dialog
 S.doc.layers.unshift(mkLayer('P','raster'));S.doc.layers[0].clips.push({id:uid(),d:1,f:{id:uid(),img:sq('#00ff00',10,10,10),strokes:[]}});delLayer(S.doc.layers[0].id);ok('plain layer dialog has no keyframe button',$('#dl_kf').hidden&&$('#dl_ok').textContent=='Remove');$('#dl').close()}
// several selected layers go into the new keyframe layer, in order
{const d=newDoc({w:W,h:H,bl:0,name:'ms',fps:24,bg:'#ffffff'});d.layers=[];const mk=n=>{const l=mkLayer(n,n=='V'?'vector':'raster');l.clips.push({id:uid(),d:2,f:{id:uid(),img:null,strokes:[]}});return l};const C=mk('C'),Bq=mk('B'),A=mk('A'),V=mk('V');d.layers.push(C,Bq,A,V);d.n=4;d.end=3;Store.mem.set(d.id,d);await open(d.id);
 S.lsel=new Set([A.id,C.id,V.id]);S.lid=A.id;addLayer('kf');const K=S.doc.layers.find(l=>l.type=='kf');
 ok('multi: order',S.doc.layers.map(l=>l.name).join()=='B,C,A,V,Keyframes',S.doc.layers.map(l=>l.name));ok('multi: all inside',[C,A,V].every(l=>l.p==K.id)&&!Bq.p);ok('multi: kf free',!K.p)}
return F}'''
async def grip(pg,id):
    return await pg.evaluate("id=>{const r=document.querySelector('#tl .row[data-r=\"'+id+'\"] .grip').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",id)
async def rowBox(pg,id):
    return await pg.evaluate("id=>{const r=document.querySelector('#tl .row[data-r=\"'+id+'\"]').getBoundingClientRect();return[r.top,r.bottom]}",id)
async def drag(pg,id,toId,below):
    x,y=await grip(pg,id);t,b=await rowBox(pg,toId);ty=b-3 if below else t+3
    await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x,y-8);await pg.mouse.move(x,(y+ty)/2);await pg.mouse.move(x,ty);await pg.mouse.up();await pg.wait_for_timeout(150)
PANEL='''async()=>{const F=[],ok=(n,v,x)=>{if(!v)F.push(n+(x!==undefined?' '+JSON.stringify(x):''))};const K=S.doc.layers.find(l=>l.type=='kf');S.lid=K.id;S.cur=0;S.csel=new Set();ui();vxUpd();
const P=document.querySelector('#stage .vxp');ok('panel visible',P&&!P.hidden&&P.classList.contains('kf'));
const ks=[...P.querySelectorAll('[data-k]')].filter(e=>e.offsetParent).map(e=>e.dataset.k);ok('panel fields',['px','py','sc','lk','sy','skx','sky','rot','op','reset'].every((k,i)=>ks.indexOf(k)==ks.findIndex(x=>x==k)&&ks.includes(k)),ks);
ok('order',ks.indexOf('sc')<ks.indexOf('lk')&&ks.indexOf('lk')<ks.indexOf('sy')&&ks.indexOf('sy')<ks.indexOf('skx')&&ks.indexOf('sky')<ks.indexOf('rot')&&ks.indexOf('reset')==ks.length-1,ks);
const set=(k,v)=>{const i=P.querySelector('[data-k='+k+']');i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));i.dispatchEvent(new Event('change',{bubbles:true}))};
const key=()=>(camOf(S.doc,0,S.doc.layers.find(l=>l.id==K.id))||{});
set('sc',200);let k=key();ok('linked: x scale also stretches y',k.sc==2&&Math.abs((k.sy||1)-1)<1e-6&&Math.abs(P.querySelector('[data-k=sy]').value-200)<1,[k.sc,k.sy,P.querySelector('[data-k=sy]').value]);
set('sy',100);k=key();ok('linked: y scale 100 brings x to 100',Math.abs(k.sc-1)<1e-6,k.sc);
P.querySelector('[data-k=lk]').click();ok('link off',!P.querySelector('[data-k=lk]').classList.contains('on'));
set('sc',150);k=key();ok('unlinked: x only',Math.abs(k.sc-1.5)<1e-6&&Math.abs(k.sc*(k.sy||1)-1)<1e-6,[k.sc,k.sy]);
set('sy',50);k=key();ok('unlinked: y only',Math.abs(k.sc-1.5)<1e-6&&Math.abs(k.sc*(k.sy||1)-.5)<1e-6,[k.sc,k.sy]);
set('skx',20);set('sky',-10);k=key();ok('skew',k.skx==20&&k.sky==-10,[k.skx,k.sky]);
set('skx',200);ok('skew limited',key().skx==80,key().skx);
P.querySelector('[data-k=reset]').click();k=S.doc.layers.find(l=>l.id==K.id).keys[0].cam;ok('reset',(k.sc||1)==1&&!k.sy&&!k.skx&&!k.sky,k);
undo();ok('undo reset',key().skx==80,key());
// the box follows the pose (corner positions with skew)
S.cur=0;const q=camItem().q;ok('box exists',q.length==4);
// keys and the seeker reach the very start of the track (-0.5 = left edge of the first frame)
ok('snap reaches the start',camSnap(-3,false)==-.5);camGo(-3);ok('seeker at the very start',S.cf==-.5&&S.cur==0&&camNow()==-.5,[S.cf,S.cur]);
{const L2=S.doc.layers.find(l=>l.id==K.id);camAdd(-.5);const k0=L2.keys.find(k=>k.f==-.5);ok('key at the very start',!!k0,L2.keys.map(k=>k.f));
 tl();const el=document.querySelector('#tl .ctl[data-l="'+K.id+'"]');const lane=document.querySelector('#tl .lane[data-l="'+K.id+'"]')||[...document.querySelectorAll('#tl .lane')].find(x=>x.dataset.l==K.id);const ke=lane&&lane.querySelector('.key[data-k="'+(k0&&k0.id)+'"]');ok('key drawn at the left edge',!!ke&&Math.abs(ke.getBoundingClientRect().left+ke.getBoundingClientRect().width/2-lane.getBoundingClientRect().left)<2,ke&&[ke.getBoundingClientRect().left,lane.getBoundingClientRect().left]);
 L2.keys=L2.keys.filter(k=>k!==k0);S.cf=null}
// video clip panel keeps its own fields (the new ones stay hidden)
P.querySelector('[data-k=lk]').click();return F}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_timeout(400)
        r=await pg.evaluate(JS);fails=list(r['failures'])
        # dragging layers in and out with the mouse: display (top first) K, A, B
        ids=await pg.evaluate(DRAG_SETUP);await pg.wait_for_timeout(200)
        await drag(pg,ids['B'],ids['K'],True);st=await pg.evaluate(DRAG_CHECK)
        if st!=['A<K','B<K','K']:fails.append('drag B under K '+json.dumps(st))
        await drag(pg,ids['A'],ids['B'],True);st=await pg.evaluate(DRAG_CHECK)
        if st!=['A','B<K','K']:fails.append('drag A out below the last member '+json.dumps(st))
        await drag(pg,ids['A'],ids['K'],True);st=await pg.evaluate(DRAG_CHECK)
        if st!=['B<K','A<K','K']:fails.append('drag A back under K '+json.dumps(st))
        # the toolbar button adds a keyframe layer
        n=await pg.evaluate("()=>S.doc.layers.filter(l=>l.type=='kf').length")
        has=await pg.evaluate("()=>{const b=document.querySelector('#tb [data-a=lkf]');if(!b)return false;b.click();return true}")
        if not has:fails.append('no Add keyframe layer button in the toolbar')
        elif await pg.evaluate("()=>S.doc.layers.filter(l=>l.type=='kf').length")!=n+1:fails.append('toolbar button does not add a keyframe layer')
        else:await pg.evaluate('()=>undo()')
        # layer menu: the Out of / Into entries are gone (drag and drop does it); the off button is left of the lock
        await pg.evaluate("id=>openLM(id,{left:300,right:310,top:300,bottom:320})",ids['B'])
        if await pg.evaluate("()=>!!document.querySelector('#lm [data-m=kfin],#lm [data-m=kfout]')"):fails.append('Into / Out of menu entries are still there')
        kb=await pg.evaluate("()=>{const l=S.doc.layers.find(l=>l.type=='kf');const r=document.querySelector('.ctl[data-l=\"'+l.id+'\"]');return[...r.querySelectorAll('button')].map(b=>b.dataset.a).filter(a=>a=='camoff'||a=='llock')}")
        if kb!=['camoff','llock']:fails.append('keyframe off button order '+str(kb))
        # transform panel of a keyframe layer: X / Y, Scale X, link, Scale Y, Skew X / Y, Rotate, Opacity, reset
        for f in await pg.evaluate(PANEL):fails.append(f)
        for f in await pg.evaluate(APPLY):fails.append(f)
        r['drag']=st;r['failures']=fails;print(json.dumps(r));print('OK' if not fails and not errs else 'FAIL',errs);await b.close()
asyncio.run(main())
