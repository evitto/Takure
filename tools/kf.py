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
S.lid=B.id;S.cur=12;{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,12,1);const q=g.getImageData(120,120,1,1).data;ok('editor flat when another layer is current',q[0]>200&&q[1]<60,[...q])}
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
async def grip(pg,id):
    return await pg.evaluate("id=>{const r=document.querySelector('#tl .row[data-r=\"'+id+'\"] .grip').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",id)
async def rowBox(pg,id):
    return await pg.evaluate("id=>{const r=document.querySelector('#tl .row[data-r=\"'+id+'\"]').getBoundingClientRect();return[r.top,r.bottom]}",id)
async def drag(pg,id,toId,below):
    x,y=await grip(pg,id);t,b=await rowBox(pg,toId);ty=b-3 if below else t+3
    await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x,y-8);await pg.mouse.move(x,(y+ty)/2);await pg.mouse.move(x,ty);await pg.mouse.up();await pg.wait_for_timeout(150)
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
        # layer menu: Out of / Into the keyframe layer
        for m,exp in(('kfout',['A<K','K','B']),('kfin',['A<K','B<K','K'])):
            await pg.evaluate("id=>openLM(id,{left:300,right:310,top:300,bottom:320})",ids['B'])
            vis=await pg.evaluate("m=>!document.querySelector('#lm [data-m='+m+']').hidden",m)
            if not vis:fails.append('menu item hidden '+m);continue
            await pg.evaluate("m=>document.querySelector('#lm [data-m='+m+']').click()",m);await pg.wait_for_timeout(100)
            st2=await pg.evaluate(DRAG_CHECK)
            if st2!=exp and not(m=='kfout' and st2==['A<K','K','B']):fails.append('menu '+m+' '+json.dumps(st2))
        r['drag']=st;r['failures']=fails;print(json.dumps(r));print('OK' if not fails and not errs else 'FAIL',errs);await b.close()
asyncio.run(main())
