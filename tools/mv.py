import asyncio
from playwright.async_api import async_playwright
import os
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(ROOT+'takure-movie-maker.html');await pg.wait_for_timeout(500)
        r=await pg.evaluate("""async()=>{Store.fs=false;const d=newDoc({w:320,h:180,bl:0,name:'s',fps:24,bg:'#fff'});d.layers[0].clips.push({id:uid(),d:1,f:{id:uid(),img:'data:image/png;base64,'+'A'.repeat(40000),strokes:[]}});const a=docBlob(d),b=new Blob([docJSON(d)]);return [a.size==b.size,(await a.text())==(await b.text())]}""")
        print('movie docBlob same:',r,errs);await b.close()
asyncio.run(main())
