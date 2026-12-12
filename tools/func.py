import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..'))+'/takure-animate.html');await pg.wait_for_timeout(400)
        await pg.evaluate("""async()=>{Store.fs=false;const d=newDoc({w:600,h:400,bl:0,name:'t',fps:24,bg:'#ffffff'});Store.mem.set(d.id,d);await open(d.id)}""")
        await pg.wait_for_timeout(500)
        r=await pg.locator('#stage').bounding_box()
        cx,cy=r['x']+r['width']/2,r['y']+r['height']/2
        async def stroke(dx):
            await pg.mouse.move(cx-100+dx,cy);await pg.mouse.down();await pg.mouse.move(cx+100+dx,cy+40,steps=8);await pg.mouse.up();await pg.wait_for_timeout(150)
        st=lambda:pg.evaluate("()=>({hist:S.hist.length,redo:S.redo.length,imgs:S.doc.layers[0].clips.map(c=>c.f&&c.f.img?c.f.img.length:0)})")
        print('start',await st())
        await stroke(0);s1=await st();print('stroke1',s1)
        await stroke(30);s2=await st();print('stroke2',s2)
        await pg.keyboard.press('Control+z');await pg.wait_for_timeout(200);u1=await st();print('undo',u1)
        await pg.keyboard.press('Control+z');await pg.wait_for_timeout(200);u2=await st();print('undo2',u2)
        await pg.keyboard.press('Control+Shift+z');await pg.wait_for_timeout(200);r1=await st();print('redo',r1)
        ok=(s1['imgs']==r1['imgs'] and u1['imgs']==s1['imgs'] and sum(u2['imgs'])==0)
        print('UNDO/REDO OK' if ok else 'MISMATCH',errs)
        await pg.screenshot(path='draw.png')
        # movie app opens + lists
        await pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'..'))+'/takure-movie-maker.html');await pg.wait_for_timeout(500);print('movie errs',errs)
        await b.close()
asyncio.run(main())
