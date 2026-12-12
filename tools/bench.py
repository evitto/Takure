import asyncio,sys,json
from playwright.async_api import async_playwright
SRC=sys.argv[1] if len(sys.argv)>1 else 'file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..','takure-animate.html'))
JS='''async()=>{
Store.fs=false;
const d=newDoc({w:1920,h:1080,bl:300,name:'bench',fps:24,bg:'#ffffff'});
d.layers=[];
const mk=document.createElement('canvas');mk.width=1920;mk.height=1080;const c=mk.getContext('2d');
let seed=1;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(let L=0;L<4;L++){const l=mkLayer('L'+L,'raster');
 for(let i=0;i<60;i++){c.clearRect(0,0,1920,1080);c.lineWidth=6;c.strokeStyle='hsl('+(rnd()*360)+',70%,40%)';
  for(let k=0;k<60;k++){c.beginPath();c.moveTo(rnd()*1920,rnd()*1080);c.bezierCurveTo(rnd()*1920,rnd()*1080,rnd()*1920,rnd()*1080,rnd()*1920,rnd()*1080);c.stroke()}
  l.clips.push({id:uid(),d:1,f:{id:uid(),img:mk.toDataURL('image/png'),strokes:[]}})}
 d.layers.push(l)}
d.n=60;d.end=59;
Store.mem.set(d.id,d);
await open(d.id);
const t={};
t.docMB=+(JSON.stringify(S.doc).length/1e6).toFixed(1);
let a=performance.now();for(let i=0;i<5;i++)snap();t.snapMs=+((performance.now()-a)/5).toFixed(0);
t.histMB=+(S.hist.reduce((s,h)=>s+h.j.length,0)/1e6).toFixed(0);
a=performance.now();change();t.changeMs=+(performance.now()-a).toFixed(0);
a=performance.now();undo();t.undoMs=+(performance.now()-a).toFixed(0);
a=performance.now();thumbURL('image/png');t.thumbMs=+(performance.now()-a).toFixed(0);
a=performance.now();const j=docJSON(S.doc);t.saveSerializeMs=+(performance.now()-a).toFixed(0);
a=performance.now();for(let i=0;i<20;i++){S.cur=i;render.now()}t.renderMs=+((performance.now()-a)/20).toFixed(1);
a=performance.now();const b1=docBlob(S.doc);t.saveFirstMs=+(performance.now()-a).toFixed(0);
a=performance.now();const b2=docBlob(S.doc);t.saveNextMs=+(performance.now()-a).toFixed(0);
t.sameBytes=b1.size==j.length&&(await b2.text())==j;
S.cur=3;const f0=fa(S.doc.layers[0],3);f0.img=f0.img.slice(0,-8)+'AAAAAAA=';
a=performance.now();docBlob(S.doc);t.saveOneChangedMs=+(performance.now()-a).toFixed(0);
t.heapMB=performance.memory?Math.round(performance.memory.usedJSHeapSize/1e6):null;
return t}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--enable-precise-memory-info'])
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(SRC);await pg.wait_for_timeout(500)
        print(json.dumps(await pg.evaluate(JS)),errs)
        await b.close()
asyncio.run(main())
