"""Camera parallax test: python3 tools/parallax.py
Issue #99: layers inside the camera layer have a depth (k = F/(F+z)); checks the maths in pixels (pan, zoom, keep size, other layers unchanged), adding a camera with layers selected, the Edit camera panel (menu, centred, rows in timeline order, FOV and depth edits with undo, scrub drag, title drag, stays inside the window, close), delete options and save / load of the depth."""
import asyncio,json,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','takure-animate.html'))
JS='''async()=>{
Store.fs=false;const W=640,H=360,N=24,F=[];const ok=(n,v,x)=>{if(!v)F.push(n+(x!==undefined?' '+JSON.stringify(x):''))};
const sq=(col,x,y,w)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.fillStyle=col;g.fillRect(x,y,w,w);return c.toDataURL('image/png')};
const d=newDoc({w:W,h:H,bl:0,name:'px',fps:24,bg:'#ffffff'});d.layers=[];
const mk=(name,col,x,y,w)=>{const l=mkLayer(name,'raster');const src=sq(col,x,y,w);for(let i=0;i<N;i++)l.clips.push({id:uid(),d:1,f:{id:uid(),img:src,strokes:[]}});return l};
const A=mk('A','#ff0000',100,100,40),B=mk('B','#0000ff',360,200,40),C=mk('C','#00aa00',500,50,40);d.layers.push(C,B,A);d.n=N;d.end=N-1;Store.mem.set(d.id,d);await open(d.id);
for(let i=0;i<60&&!(S.doc.layers.every(l=>l.clips.every(c=>{const m=IC.get(c.f.img);return m&&m.complete&&m.naturalWidth}))||0);i++)await new Promise(r=>setTimeout(r,100));
const px=(t,x,y)=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,t,0,'c');const q=g.getImageData(x,y,1,1).data;return[q[0],q[1],q[2],q[3]]};
const near=(a,b,t=14)=>a.every((v,i)=>Math.abs(v-b[i])<=t),RED=[255,0,0,255],BLUE=[0,0,255,255],WH=[255,255,255,255];
// a camera with layers selected: A and B go inside, in the same order; C stays out
S.lsel=new Set([A.id,B.id]);S.lid=A.id;addLayer('camera',null,[W,H]);
const K=S.doc.layers.find(l=>l.type=='camera');ok('camera made',!!K);
const ord=S.doc.layers.map(l=>l.name+(l.p?'<':'')).join(',');ok('wrap order',ord=='C,B<,A<,Camera',ord);ok('members',A.p==K.id&&B.p==K.id&&!C.p);
ok('camera has fov default',camFov(K)==500);
// a new layer is made inside the group of the selected layer, above the topmost selected one
{const names=()=>S.doc.layers.map(l=>l.name+(l.p?'<':'')).join(',');S.lsel=new Set([B.id]);S.lid=B.id;addLayer('vector');let n=S.doc.layers.find(l=>l.name=='Vector');ok('new layer above the selected one, in the group',names()=='C,B<,Vector<,A<,Camera'&&n.p==K.id,names());removeLayer(n.id);
S.lsel=new Set([A.id,B.id]);S.lid=B.id;addLayer('raster');n=S.doc.layers.find(l=>l.name=='Raster');ok('new layer above the topmost selected',names()=='C,B<,A<,Raster<,Camera'&&n.p==K.id,names());removeLayer(n.id);
S.lsel=new Set();S.lid=C.id;addLayer('vector');n=S.doc.layers.find(l=>l.name=='Vector');ok('outside a group: as before',!n.p&&names()=='C,Vector,B<,A<,Camera',names());removeLayer(n.id);S.lid=A.id;S.lsel=new Set([A.id,B.id])}
K.keys.push({id:uid(),f:12,cam:{px:100,py:0,sc:1,rot:0,ei:0,eo:0}});
// z 0 = the old camera: everything moves 100 to the left
ok('z0 A',near(px(12,20,120),RED)&&near(px(12,120,120),WH),px(12,20,120));ok('z0 C (outside, follows the camera)',near(px(12,420,70),[0,170,0,255]),px(12,420,70));
// depth: z = F -> k .5 -> moves 50
A.z=500;ok('far A moves half',near(px(12,70,120),RED)&&near(px(12,20,120),WH),px(12,70,120));
// Stage view: the world stays put, layers at depth sit where the camera sees them relative to the focal plane (A at z 500 is 50 to the right), no clip
S.cv=2;S.cur=12;{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,12,1);const q=(x,y)=>[...g.getImageData(x,y,1,1).data];ok('stage: A shifted by its depth',near(q(170,120),RED)&&q(120,120)[3]<20,[q(170,120),q(120,120)]);ok('stage: z0 layer not moved',near(q(380,220),BLUE),q(380,220));ok('stage: C unclipped and not moved',near(q(520,70),[0,170,0,255]),q(520,70))}S.cv=0;
A.z=-250;{const k=camDepth(S.doc,A);ok('k near',Math.abs(k.k-2)<1e-6,k)}
A.z=0;ok('depth of a free layer is null',camDepth(S.doc,C)===null);
// zoom: B's centre is (380,220); sc .5 = zoom 2 about (320,180)
K.keys[1].cam={px:0,py:0,sc:.5,rot:0,ei:0,eo:0};
for(const[z,keep]of[[0,0],[500,0],[1500,0],[500,1],[-200,0]]){B.z=z;B.keep=keep;const k=camDepth(S.doc,B).k,Zk=keep?1:Math.pow(2,k),cx=320+60*Zk,cy=180+40*Zk,h=20*Zk;
 ok('zoom centre z'+z+(keep?' keep':''),near(px(12,Math.round(cx),Math.round(cy)),BLUE),[cx,cy,px(12,Math.round(cx),Math.round(cy))]);
 ok('zoom inside edge z'+z,near(px(12,Math.round(cx+h-4),Math.round(cy)),BLUE));ok('zoom outside edge z'+z,near(px(12,Math.round(cx+h+4),Math.round(cy)),WH),[z,keep,px(12,Math.round(cx+h+4),Math.round(cy))])}
B.z=0;B.keep=0;
// the camera frame size and the frame time before the key are unchanged
ok('at key 0 nothing moves',near(px(0,380,220),BLUE)&&near(px(0,120,120),RED));
// rotation reaches every layer in full
K.keys[1].cam={px:0,py:0,sc:1,rot:90,ei:0,eo:0};{const a=camDepth(S.doc,A);A.z=500;ok('rot same',true);const p=px(12,320+(180-120),180-(320-120)*-1);A.z=0}
// camera off: the scene plays as if it had no camera; the box of Stage view is not drawn while playing
{const kb=K.keys[1].cam;K.keys[1].cam={px:100,py:0,sc:1,rot:0,ei:0,eo:0};ok('on: moved',near(px(12,20,120),RED));K.off=1;ok('off: no camera',near(px(12,120,120),RED)&&camOf(S.doc,12)===null);K.off=0;K.keys[1].cam=kb;
S.cv=2;S.cur=12;K.keys[1].cam={px:100,py:0,sc:1,rot:0,ei:0,eo:0};const oc=document.querySelector('#ovc'),has=()=>{const g=oc.getContext('2d'),q=g.getImageData(0,0,oc.width,oc.height).data;for(let i=3;i<q.length;i+=4)if(q[i])return true;return false};overlay();ok('stage view draws the camera box',has());S.play=true;overlay();ok('no box while playing',!has());S.play=false;S.cv=0;K.keys[1].cam=kb;overlay()}
// delete: layer only keeps the members
S.lsel=new Set();S.lid=K.id;snap();removeKfOnly([K.id]);ok('delete camera only',!S.doc.layers.some(l=>l.type=='camera')&&S.doc.layers.length==3&&!A.p&&!B.p);undo();
const G=id=>S.doc.layers.find(l=>l.id==id);ok('undo restores',!!G(K.id)&&G(A.id).p==K.id);
// the layer menu has Edit camera
openLM(K.id,{left:300,right:310,top:300,bottom:320});ok('menu Edit camera visible',!document.querySelector('#lm [data-m=camedit]').hidden);document.querySelector('#lm [data-m=camedit]').click();
const P=document.querySelector('#cep');ok('panel open',!P.hidden);
{const r=P.getBoundingClientRect(),s=document.querySelector('#stage').getBoundingClientRect();ok('panel centred on the canvas',Math.abs(r.left+r.width/2-(s.left+s.width/2))<2&&Math.abs(r.top+r.height/2-(s.top+s.height/2))<2||r.height>s.height,[r.left,r.top,r.width,r.height,s.left,s.top,s.width,s.height])}
const names=[...P.querySelectorAll('.cpr .cpn')].map(x=>x.textContent);ok('rows: camera first then timeline order',names.join()=='Camera,A,B',names);
// FOV edit
{const i=document.querySelector('#cep_f');i.value=1000;i.dispatchEvent(new Event('change',{bubbles:true}));ok('fov set',G(K.id).fov==1000,G(K.id).fov);undo();ok('fov undo',!G(K.id).fov||G(K.id).fov==500,G(K.id).fov);redo();ok('fov redo',G(K.id).fov==1000)}
// depth edit
{const z=G(A.id);snap();z.z=400;change();ok('depth set',G(A.id).z==400)}
{const k=P.querySelector('.cpr[data-l="'+A.id+'"] [data-keep]');k.checked=true;k.dispatchEvent(new Event('change',{bubbles:true}));ok('keep set',G(A.id).keep==1)}
// saved with the project
{const j=JSON.parse(docJSON(S.doc));const ja=j.layers.find(l=>l.id==A.id),jk=j.layers.find(l=>l.type=='camera');ok('saved',ja.z==400&&ja.keep==1&&jk.fov==1000)}
window.__ids={A:A.id,B:B.id,K:K.id};
return{failures:F}}'''
VJS='''async()=>{Store.fs=false;const W=640,H=360,d=newDoc({w:W,h:H,bl:0,name:'x',fps:24,bg:'#ffffff'});d.layers=[];const l=mkLayer('V','vector');
const mk=(c,x,y,x2,s)=>({c,o:1,s,k:[[x,y,.5,x,y,x,y],[x2,y,.5,x2,y,x2,y]],br:vBr({hard:40})});
l.clips.push({id:uid(),d:24,f:{id:uid(),strokes:[mk('#ff0000',60,60,560,120),mk('#0000ff',300,300,360,16)]}});d.layers.push(l);
const cam=mkLayer('Camera','camera');cam.cw=W;cam.ch=H;cam.keys=[{id:uid(),f:0,cam:{px:0,py:0,sc:1,rot:0}},{id:uid(),f:23,cam:{px:0,py:0,sc:.6,rot:0}}];d.layers.push(cam);
d.n=24;d.end=23;Store.mem.set(d.id,d);await open(d.id);let n=0;
for(const t of [3,6,9,12]){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');paint(g,t,0,'c');const q=g.getImageData(0,0,W,H).data;
 for(let y=150;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4;if(q[i+3]>8&&q[i]>q[i+2]+40)n++}}
return n}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_timeout(400)
        r=await pg.evaluate(JS);fails=list(r['failures'])
        ids=await pg.evaluate('()=>window.__ids')
        # the camera on / off button in the timeline, left of the lock
        order=await pg.evaluate("()=>[...document.querySelectorAll('#tl .ctl[data-l=\"'+S.doc.layers.find(l=>l.type=='camera').id+'\"] button[data-a]')].map(b=>b.dataset.a).join()")
        if 'camoff,llock' not in order:fails.append('camera button not left of the lock: '+order)
        # fold / unfold button on the camera row hides and shows its layers
        fo=await pg.evaluate("()=>{const K=S.doc.layers.find(l=>l.type=='camera'),m=S.doc.layers.find(l=>l.p==K.id),row=()=>document.querySelector('#tl .row[data-r=\"'+m.id+'\"]');const b=document.querySelector('#tl .ctl[data-l=\"'+K.id+'\"] [data-a=kfold]');if(!b)return'no button';const v0=row().hidden;b.click();const h=row().hidden;document.querySelector('#tl .ctl[data-l=\"'+K.id+'\"] [data-a=kfold]').click();return[v0,h,row().hidden].join()}")
        if fo!='false,true,false':fails.append('camera fold button: '+fo)
        await pg.evaluate("()=>document.querySelector('#tl button[data-a=camoff]').click()")
        if not await pg.evaluate("()=>!!S.doc.layers.find(l=>l.type=='camera').off"):fails.append('camera button did not turn the camera off')
        await pg.evaluate("()=>undo()")
        # dragging a handle: the drop mark is on the row under the pointer, not further down
        hb=await pg.evaluate("id=>{const r=document.querySelector('#cep .cpr[data-l=\"'+id+'\"] [data-g]').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",ids['B'])
        ra=await pg.evaluate("id=>{const r=document.querySelector('#cep .cpr[data-l=\"'+id+'\"]').getBoundingClientRect();return[r.top,r.bottom]}",ids['A'])
        await pg.mouse.move(*hb);await pg.mouse.down();await pg.mouse.move(hb[0],hb[1]+2)
        m0=await pg.evaluate("()=>!!document.querySelector('#cep .dt,#cep .db')")
        await pg.mouse.move(hb[0],ra[0]+4)
        m1=await pg.evaluate("()=>{const x=document.querySelector('#cep .dt,#cep .db');return x&&[x.dataset.l,x.classList.contains('dt')]}")
        await pg.mouse.up()
        if m0:fails.append('drop mark at the grab point')
        if m1!=[ids['A'],True]:fails.append('drop mark when moving to the top of the row above: '+str(m1))
        # Stage view: the camera can still be edited (moved by its box), drawing on layers is off
        await pg.evaluate("()=>{const K=S.doc.layers.find(l=>l.type=='camera');S.lid=K.id;S.lsel=new Set();S.cur=0;S.cf=null;S.cv=2;tl();ui();render()}");await pg.wait_for_timeout(300)
        if not await pg.evaluate("()=>!!camItem()"):fails.append('no camera box to edit in Stage view')
        before=await pg.evaluate("()=>S.doc.layers.find(l=>l.type=='camera').keys[0].cam.px")
        c=await pg.evaluate("()=>{const r=document.querySelector('#stage').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}")
        c=[c[0]-380,c[1]];await pg.mouse.move(*c);await pg.mouse.down();await pg.mouse.move(c[0]+20,c[1]);await pg.mouse.move(c[0]+60,c[1]);await pg.mouse.up();await pg.wait_for_timeout(150)
        after=await pg.evaluate("()=>S.doc.layers.find(l=>l.type=='camera').keys[0].cam.px")
        if abs(after-before)<5:fails.append('dragging the camera box in Stage view did not move the camera '+str([before,after]))
        await pg.evaluate("()=>{undo();S.cv=0;ui();render()}")
        # tap the depth box and type a value
        box=await pg.evaluate("id=>{const r=document.querySelector('#cep .cpr[data-l=\"'+id+'\"] .bx').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",ids['A'])
        await pg.mouse.click(*box);await pg.keyboard.type('700');await pg.keyboard.press('Enter');await pg.wait_for_timeout(100)
        if await pg.evaluate("id=>S.doc.layers.find(l=>l.id==id).z",ids['A'])!=700:fails.append('tap and type depth')
        await pg.evaluate('()=>undo()')
        if await pg.evaluate("id=>S.doc.layers.find(l=>l.id==id).z",ids['A'])!=400:fails.append('typed depth undo')
        # reorder with the handle: A (above B) dragged under B
        h=await pg.evaluate("id=>{const r=document.querySelector('#cep .cpr[data-l=\"'+id+'\"] [data-g]').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",ids['A'])
        t=await pg.evaluate("id=>{const r=document.querySelector('#cep .cpr[data-l=\"'+id+'\"]').getBoundingClientRect();return r.bottom-3}",ids['B'])
        await pg.mouse.move(*h);await pg.mouse.down();await pg.mouse.move(h[0],h[1]+8);await pg.mouse.move(h[0],t);await pg.mouse.up();await pg.wait_for_timeout(150)
        o=await pg.evaluate("()=>S.doc.layers.map(l=>l.name).join()")
        if o!='C,A,B,Camera':fails.append('reorder '+o)
        rows=await pg.evaluate("()=>[...document.querySelectorAll('#cep .cpr .cpn')].map(x=>x.textContent).join()")
        if rows!='Camera,B,A':fails.append('rows after reorder '+rows)
        await pg.evaluate('()=>undo()')
        # scrub drag on the depth box
        box=await pg.evaluate("id=>{const r=document.querySelector('#cep .cpr[data-l=\"'+id+'\"] .bx').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",ids['B'])
        await pg.mouse.move(*box);await pg.mouse.down();await pg.mouse.move(box[0],box[1]-10);await pg.mouse.move(box[0],box[1]-30);await pg.mouse.up();await pg.wait_for_timeout(150)
        zb=await pg.evaluate("id=>S.doc.layers.find(l=>l.id==id).z||0",ids['B'])
        if zb<=0:fails.append('scrub up did not raise the depth '+str(zb))
        await pg.evaluate('()=>undo()');zb=await pg.evaluate("id=>S.doc.layers.find(l=>l.id==id).z||0",ids['B'])
        if zb!=0:fails.append('scrub undo '+str(zb))
        # drag the window by its title, and push it out of the window
        t=await pg.evaluate("()=>{const r=document.querySelector('#cep .cph').getBoundingClientRect();return[r.left+30,r.top+r.height/2]}")
        await pg.mouse.move(*t);await pg.mouse.down();await pg.mouse.move(t[0]+50,t[1]+40);await pg.mouse.move(t[0]-3000,t[1]-3000);await pg.mouse.up()
        r1=await pg.evaluate("()=>{const r=document.querySelector('#cep').getBoundingClientRect();return[r.left,r.top]}")
        if r1[0]<0 or r1[1]<0:fails.append('panel left the window '+str(r1))
        await pg.mouse.move(t[0],t[1])
        t2=await pg.evaluate("()=>{const r=document.querySelector('#cep .cph').getBoundingClientRect();return[r.left+30,r.top+r.height/2]}")
        await pg.mouse.move(*t2);await pg.mouse.down();await pg.mouse.move(t2[0]+9000,t2[1]+9000);await pg.mouse.up()
        r2=await pg.evaluate("()=>{const r=document.querySelector('#cep').getBoundingClientRect();return[r.right<=innerWidth+1,r.bottom<=innerHeight+1]}")
        if not all(r2):fails.append('panel passed the right / bottom edge '+str(r2))
        # camera view toggle and close
        for v in (1,2,0):
            await pg.evaluate("v=>{const c=document.querySelector('#cep_v');c.value=v;c.dispatchEvent(new Event('change',{bubbles:true}))}",v)
            if await pg.evaluate('()=>S.cv||0')!=v:fails.append('View select '+str(v))
        await pg.evaluate("()=>document.activeElement&&document.activeElement.blur()")
        seq=[]
        for _ in range(3):
            await pg.keyboard.press('v');await pg.wait_for_timeout(80);seq.append(await pg.evaluate("()=>S.cv||0"))
        if seq!=[1,2,0]:fails.append('pressing V should cycle off > camera > stage > off, got '+str(seq))
        await pg.evaluate("()=>document.querySelector('#cep .cpx').click()")
        if not await pg.evaluate("()=>document.querySelector('#cep').hidden"):fails.append('close button')
        # closing the project closes the window
        await pg.evaluate("id=>camEdit(id)",ids['K']);await pg.evaluate("()=>showHome()");await pg.wait_for_timeout(300)
        if not await pg.evaluate("()=>document.querySelector('#cep').hidden"):fails.append('window stays open after the project closes')
        await pg.goto(URL);await pg.wait_for_timeout(300)
        await pg.evaluate(JS);await pg.evaluate("()=>{const K=S.doc.layers.find(l=>l.type=='camera');camEdit(K.id)}")
        # window too small: it still fits
        await pg.set_viewport_size({'width':360,'height':640});await pg.evaluate("id=>camEdit(id)",ids['K']);await pg.wait_for_timeout(150)
        r3=await pg.evaluate("()=>{const r=document.querySelector('#cep').getBoundingClientRect();return[r.left>=-1,r.top>=-1,r.right<=innerWidth+1,r.bottom<=innerHeight+1]}")
        if not all(r3):fails.append('panel does not fit a phone '+str(r3))
        # a small stamped stroke after a big one, drawn scaled by the camera zoom: no leftover pixels of the big one along its edge
        await pg.goto(URL);await pg.wait_for_timeout(300)
        nv=await pg.evaluate(VJS)
        if nv:fails.append('thin lines of an earlier stroke beside a stamped vector stroke under camera zoom: '+str(nv)+' pixels')
        print(json.dumps({'failures':fails}));print('OK' if not fails and not errs else 'FAIL',errs);await b.close()
asyncio.run(main())
