import asyncio,json,sys
from playwright.async_api import async_playwright
import os
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
CORE=sys.argv[1] if len(sys.argv)>1 else None
JS=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'typ.py')).read().split("JS='''")[1].split("//")[0]+"""
IC.clear();S.cur=0;S.loop=0;
window.__b=0;window.__f=0;
S.doc.end=N-1;
const seen=new Set();
const chk=()=>{if(!S.play)return;const f=fa(S.doc.layers[0],S.cur);const i=f&&IC.get(f.img);window.__f++;if(!(i&&i.complete&&i.naturalWidth))window.__b++;seen.add(S.cur);requestAnimationFrame(chk)};
play();requestAnimationFrame(chk);
await new Promise(r=>setTimeout(r,3000));
const adv=S.cur;
play();
return {startedAfterMs:0,framesSampled:window.__f,blankSamples:window.__b,distinctFramesShown:seen.size,curAt3s:adv}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(ROOT+'takure-animate.html');await pg.wait_for_timeout(400)
        print(json.dumps(await pg.evaluate("async()=>{"+JS.split("async()=>{",1)[1])),errs);await b.close()
asyncio.run(main())
