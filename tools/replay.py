"""Replay (issue #156): record strokes, frame moves, undo and a canvas size change; open the replay, jump to the end and compare it with the live picture."""
import asyncio,os
from playwright.async_api import async_playwright
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:print('console',m.type,m.text[:200]) if m.type=='error' and 'accounts.google' not in m.text and '403' not in m.text else None);pg.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await pg.goto('file://'+ROOT+'/takure-animate.html');await pg.evaluate("()=>addEventListener('unhandledrejection',e=>console.error('REJ '+(e.reason&&e.reason.stack||e.reason)))");await pg.wait_for_timeout(400)
        await pg.evaluate("""async()=>{Store.fs=false;const d=newDoc({w:600,h:400,bl:0,name:'rp',fps:24,bg:'#ffffff'});Store.mem.set(d.id,d);await open(d.id)}""")
        await pg.wait_for_timeout(500)
        r=await pg.locator('#stage').bounding_box();cx,cy=r['x']+r['width']/2,r['y']+r['height']/2
        async def stroke(dx,dy=0):
            await pg.mouse.move(cx-100+dx,cy+dy);await pg.mouse.down();await pg.mouse.move(cx+100+dx,cy+dy+40,steps=8);await pg.mouse.up();await pg.wait_for_timeout(350)
        await stroke(0)  # before recording: part of the starting picture
        await pg.evaluate("()=>{document.querySelector('#s_rp').checked=true;document.querySelector('#s_rp').dispatchEvent(new Event('change'))}")
        await pg.wait_for_timeout(200)
        await stroke(30);await stroke(60,30)
        await pg.evaluate("()=>go(3)");await pg.wait_for_timeout(300)
        await stroke(0,-40);await stroke(40,-40)
        await pg.keyboard.press('Control+z');await pg.wait_for_timeout(400)
        await pg.evaluate("()=>setCanvasSize(500,300)");await pg.wait_for_timeout(300)
        await pg.evaluate("()=>go(3)");await pg.wait_for_timeout(500)
        info=await pg.evaluate("()=>{const e=S.doc.rp.ev;const k={};e.forEach(x=>k[x[1]]=(k[x[1]]||0)+1);return{n:e.length,kinds:k,b:Object.keys(S.doc.rp.b).length,len:JSON.stringify(S.doc.rp).length}}")
        print('events',info)
        print('order',await pg.evaluate("()=>S.doc.rp.ev.map(e=>e[1]+(e[1]=='D'?JSON.stringify(e[2]):e[1]=='C'?e[2]:e[1]=='I'?':'+e.slice(3,7).join(','):''))"))
        await pg.evaluate("()=>{openSettings();document.querySelector('#s_rpo').click()}");await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{const s=document.querySelector('#rp_s');s.value=500;s.dispatchEvent(new Event('input'))}");await pg.wait_for_timeout(800)
        await pg.evaluate("()=>{const s=document.querySelector('#rp_s');s.value=1000;s.dispatchEvent(new Event('input'))}");await pg.wait_for_timeout(1500)
        same=await pg.evaluate("""()=>{const a=document.querySelector('#rp_cv'),k=document.createElement('canvas');k.width=S.doc.w;k.height=S.doc.h;const x=XCAM;XCAM=false;paint(k.getContext('2d'),S.cur,0,'c');XCAM=x;
          if(a.width!=k.width||a.height!=k.height)return 'size '+a.width+'x'+a.height+' vs '+k.width+'x'+k.height;
          const p=a.getContext('2d').getImageData(0,0,a.width,a.height).data,q=k.getContext('2d').getImageData(0,0,k.width,k.height).data;let n=0,ink=0;for(let i=0;i<p.length;i+=4){if(p[i]!=q[i]||p[i+1]!=q[i+1]||p[i+2]!=q[i+2]||p[i+3]!=q[i+3])n++;if(p[i]<200)ink++}return 'diff px '+n+', ink px '+ink}""")
        print('replay vs live:',same)
        await pg.evaluate("()=>document.querySelector('#rp_p').click()");await pg.wait_for_timeout(600)
        print('mp4 supported:',await pg.evaluate("()=>!!vidMime('mp4')"))
        await pg.evaluate("()=>document.querySelector('#rp_x').click()");await pg.wait_for_timeout(200);print('back in settings:',await pg.evaluate("()=>document.querySelector('#ds').open&&!document.querySelector('#ds [data-p=Replay]').hidden"))
        # saved project keeps the recording, undo history does not hold it
        print('hist has rp:',await pg.evaluate("()=>S.hist.some(h=>'rp' in h.j)"),'size label:',await pg.evaluate("()=>{openSettings();return document.querySelector('#s_rpz').textContent}"))
        # close, reload the page, reopen the saved project: the recording must still open (layer JSON survives safeJSON)
        await pg.evaluate("()=>document.querySelector('#ds').open&&document.querySelector('#ds').close()")
        pid=await pg.evaluate("async()=>{const i=S.doc.id;await Store.put(S.doc);await Store.q;return i}");await pg.wait_for_timeout(500)
        await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("async i=>{Store.fs=false;await open(i)}",pid);await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{openSettings();setTab('Replay')}");await pg.locator('#s_rpo').click(timeout=3000);await pg.wait_for_timeout(1500)
        opened=await pg.evaluate("()=>document.querySelector('#rpd').open");print('reopened replay opens:',opened)
        await pg.evaluate("()=>document.querySelector('#rp_x').click()");await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{const c=document.querySelector('#s_rp');c.checked=false;c.dispatchEvent(new Event('change'))}");await pg.wait_for_timeout(200)
        print('off erases:',await pg.evaluate("()=>!S.doc.rp"))
        ok=('diff px 0' in same) and opened
        print('REPLAY OK' if ok and not errs else 'PROBLEM',errs)
        await b.close()
asyncio.run(main())
