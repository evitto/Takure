import asyncio,json
from playwright.async_api import async_playwright
import os
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
JS='''async()=>{
Store.fs=false;
const W=1280,H=720,d=newDoc({w:W,h:H,bl:0,name:'typ',fps:24,bg:'#ffffff'});d.layers=[];
const mk=document.createElement('canvas');mk.width=W;mk.height=H;const c=mk.getContext('2d');
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const N=240;
for(let L=0;L<3;L++){const l=mkLayer('L'+L,'raster');
 for(let i=0;i<N;i++){c.clearRect(0,0,W,H);c.lineWidth=5;c.strokeStyle='hsl('+(rnd()*360)+',70%,40%)';
  for(let k=0;k<8;k++){c.beginPath();c.moveTo(rnd()*W,rnd()*H);c.bezierCurveTo(rnd()*W,rnd()*H,rnd()*W,rnd()*H,rnd()*W,rnd()*H);c.stroke()}
  l.clips.push({id:uid(),d:1,f:{id:uid(),img:mk.toDataURL('image/png'),strokes:[]}})}
 d.layers.push(l)}
d.n=N;d.end=N-1;Store.mem.set(d.id,d);await open(d.id);
const t={};t.docMB=+(JSON.stringify(S.doc).length/1e6).toFixed(1);
const T=(f,n=10)=>{const a=performance.now();for(let i=0;i<n;i++)f();return +((performance.now()-a)/n).toFixed(1)};
t.tlMs=T(()=>tl());t.paintTLMs=T(()=>paintTL(1));t.uiMs=T(()=>ui());t.changeMs=T(()=>change(),5);
t.renderMs=T(()=>{S.cur=(S.cur+1)%N;render.now()});
// cold playback: clear cache, play 2s, count distinct frames shown vs expected
IC.clear();S.cur=0;let shown=0,miss=0;const t0=performance.now();
for(let i=0;i<N;i++){S.cur=i;const a=performance.now();paint(cx,i,0);const f=fa(S.doc.layers[0],i);const im=IC.get(f.img);if(!(im&&im.complete&&im.naturalWidth))miss++;}
t.coldMissOfN=miss+'/'+N;
return t}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--enable-precise-memory-info'])
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(ROOT+'takure-animate.html');await pg.wait_for_timeout(400)
        print(json.dumps(await pg.evaluate(JS)),errs);await b.close()
asyncio.run(main())
