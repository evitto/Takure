"""Switching the selected layer updates the tools at once: Edit nodes is greyed out (and its panel closes) on a raster layer, the drawing tools on an audio layer, the fill tolerance shows on raster only, Show paths on vector only; the previous tool comes back on a layer that can use it.
Run: python3 tools/layer_tools.py"""
import asyncio,os
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
from playwright.async_api import async_playwright
OPEN="Store.fs=false;const d=newDoc({w:800,h:500,bl:0,name:'x',fps:24,bg:'#fff'});Store.mem.set(d.id,d);await open(d.id);addLayer('vector');"
ST="()=>({type:L().type,tool:S.tool,nodeDis:document.querySelector('#top [data-a=node]').disabled,brushDis:document.querySelector('#top [data-a=brush]').disabled,np:!document.querySelector('#np').hidden,tol:!!document.querySelector('#ft').parentElement.offsetParent,paths:!!document.querySelector('#g5').offsetParent&&!document.querySelector('#g5').hidden})"
async def main():
    bad=[]
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1180,'height':820})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:150]))
        await pg.goto(ROOT+'takure-animate.html');await pg.wait_for_timeout(300)
        await pg.evaluate("async()=>{"+OPEN+"}");await pg.wait_for_timeout(500)
        rows=pg.locator('#tl .ctl')
        async def click(i):
            r=await rows.nth(i).bounding_box();await pg.mouse.click(r['x']+70,r['y']+10);await pg.wait_for_timeout(350)
        async def check(name,**want):
            s=await pg.evaluate(ST)
            ok=all(s[k]==v for k,v in want.items());print(('ok   ' if ok else 'FAIL ')+name,s if not ok else '')
            if not ok:bad.append(name)
        await pg.evaluate("()=>tool('node')");await pg.wait_for_timeout(300)
        await check('node on vector',tool='node',np=True,nodeDis=False)
        await click(2);await check('node tool, raster layer: greyed, panel closed',type='raster',nodeDis=True,np=False,tool='brush')
        await click(1);await check('back on vector: node tool returns',type='vector',nodeDis=False,np=True,tool='node')
        await pg.evaluate("()=>tool('fill')");await pg.wait_for_timeout(200)
        await check('fill on vector: no tolerance',tol=False)
        await click(2);await check('fill on raster: tolerance',tol=True)
        await click(1);await check('fill on vector again: no tolerance',tol=False)
        await pg.evaluate("()=>tool('brush')");await click(2);await check('brush on raster: no Show paths',paths=False)
        await click(1);await check('brush on vector: Show paths',paths=True)
        await pg.evaluate("()=>addLayer('audio')");await pg.wait_for_timeout(500)
        await check('audio layer: drawing tools greyed',type='audio',brushDis=True,nodeDis=True,tool='pick')
        await pg.keyboard.press('n');await pg.wait_for_timeout(200)
        await check('N on audio layer does nothing',tool='pick')
        await b.close()
    print('LAYER TOOLS OK' if not bad and not errs else f'PROBLEM {bad} {errs}')
asyncio.run(main())
