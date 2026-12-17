import asyncio,json
from playwright.async_api import async_playwright
import os
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(ROOT+'takure-animate.html');await pg.wait_for_timeout(400)
        await pg.evaluate("""async()=>{Store.fs=false;const d=newDoc({w:800,h:500,bl:0,name:'v',fps:24,bg:'#ffffff'});d.layers=[mkLayer('V','vector')];Store.mem.set(d.id,d);await open(d.id);S.lid=S.doc.layers[0].id;tool('brush');S.size=8;S.a=1;S.op=1;const br=drawBr();br.ps=1;br.pmin=20;br.pmax=100;br.sm=0}""")
        await pg.wait_for_timeout(300)
        r=await pg.locator('#stage').bounding_box();cx,cy=r['x']+r['width']/2,r['y']+r['height']/2
        cdp=await pg.context.new_cdp_session(pg)
        async def pen(pts,force=None):
            for i,(x,y,f) in enumerate(pts):
                await cdp.send('Input.dispatchMouseEvent',{'type':'mousePressed' if i==0 else 'mouseMoved','x':x,'y':y,'button':'left','buttons':1,'pointerType':'pen','force':f,'clickCount':1 if i==0 else 0})
            x,y,f=pts[-1];await cdp.send('Input.dispatchMouseEvent',{'type':'mouseReleased','x':x,'y':y,'button':'left','pointerType':'pen','force':0,'clickCount':1})
            await pg.wait_for_timeout(120)
        st=lambda:pg.evaluate("()=>{const f=fa(L(),S.cur);return f?f.strokes.map(s=>({n:s.k?s.k.length:-1,z:s.z||0,w:s.k&&s.k.map(n=>n[2]),x:s.k&&[s.k[0][0],s.k[s.k.length-1][0]]})):[]}")
        # 1) pressure stroke: horizontal wave, pressure ramps 0.2 -> 1.0
        pts=[(cx-250+i*5,cy-100+30*__import__('math').sin(i/6),0.2+0.8*i/100) for i in range(101)]
        await pen(pts);s1=await st();print('1 pressure stroke: strokes',len(s1),'nodes',s1[0]['n'],'raw 101','w first/last',s1[0]['w'][0],s1[0]['w'][-1])
        # 2) render has pixels
        px=await pg.evaluate("()=>{render.now();const d=cx.getImageData(0,0,cv.width,cv.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]<255||d[i-3]<250)n++;return n}")
        print('2 painted pixels',px>200,px)
        # 3) cutting eraser through the middle
        await pg.evaluate("()=>tool('eraser')");await pg.evaluate("()=>{S.size=30}")
        await pen([(cx,cy-160,1),(cx,cy-40,1)])
        s3=await st();print('3 after cut: strokes',len(s3),[(a['n'],round(a['x'][0]),round(a['x'][1])) for a in s3])
        # 4) undo restores 1 stroke, redo cuts again
        await pg.keyboard.press('Control+z');await pg.wait_for_timeout(200);print('4 undo strokes',len(await st()))
        await pg.keyboard.press('Control+Shift+z');await pg.wait_for_timeout(200);print('  redo strokes',len(await st()))
        # 5) shapes: ellipse + rect as brush
        await pg.evaluate("()=>{tool('brush');S.shape='ellipse';S.size=6;const br=drawBr();br.ps=0}")
        await pen([(cx-80,cy+60,1),(cx+80,cy+140,1)])
        await pg.evaluate("()=>{S.shape='rect'}");await pen([(cx+120,cy+40,1),(cx+220,cy+120,1)])
        s5=await st();print('5 shapes: last two',[(a['n'],a['z']) for a in s5[-2:]])
        # 6) round trip through the file JSON
        rt=await pg.evaluate("async()=>{const t=await docBlob(S.doc).text();const d=JSON.parse(t);const ok=d.layers[0].clips.some(c=>c.f&&c.f.strokes.some(s=>s.k&&s.k.length));return[ok,t.length]}")
        print('6 file roundtrip',rt)
        await pg.screenshot(path='/tmp/vec.png');print('errors',errs)
        await b.close()
asyncio.run(main())
