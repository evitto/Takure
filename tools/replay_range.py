"""Replay with the playhead outside the start/end playback range: the replay starts on, and shows, the frame that was on the canvas."""
import asyncio,os
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1400,'height':900})
        pg.on('pageerror',lambda e:print('PAGEERR',str(e)[:300]))
        await pg.goto('file://'+ROOT+'/takure-animate.html');await pg.wait_for_timeout(400)
        await pg.evaluate("""async()=>{Store.fs=false;const d=newDoc({w:600,h:400,bl:0,name:'rp',fps:24,bg:'#fff'});Store.mem.set(d.id,d);await open(d.id)}""")
        await pg.wait_for_timeout(400)
        r=await pg.locator('#stage').bounding_box();cx,cy=r['x']+r['width']/2,r['y']+r['height']/2
        await pg.evaluate("()=>{go(5);S.doc.start=0;S.doc.end=2}");await pg.wait_for_timeout(200)
        await pg.mouse.move(cx-100,cy-60);await pg.mouse.down();await pg.mouse.move(cx+100,cy-20,steps=8);await pg.mouse.up();await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{const c=document.querySelector('#s_rp');c.checked=true;c.dispatchEvent(new Event('change'))}")
        async def stroke(i):
            await pg.mouse.move(cx-100,cy+i*30);await pg.mouse.down();await pg.mouse.move(cx+100,cy+i*30+40,steps=8);await pg.mouse.up();await pg.wait_for_timeout(400)
        await stroke(0)
        await pg.evaluate("()=>{S.doc.start=0;S.doc.end=2;save()}");await pg.wait_for_timeout(300)
        await stroke(1);await stroke(2)
        print(await pg.evaluate("()=>({cur:S.cur,start:S.doc.start,end:S.doc.end,ev:S.doc.rp.ev.map(e=>e[1]+(e[1]=='C'?e[2]:e[1]=='I'?':'+e[2]:'')),n:S.doc.n})"))
        await pg.evaluate("()=>{openSettings();document.querySelector('#s_rpo').click()}");await pg.wait_for_timeout(600)
        print('s0c',await pg.evaluate('()=>S.doc.rp.s0.c'));await pg.wait_for_timeout(1500);t0=await pg.evaluate("()=>{const a=document.querySelector('#rp_cv'),p=a.getContext('2d').getImageData(0,0,a.width,a.height).data;let n=0;for(let i=0;i<p.length;i+=4)if(p[i]<200)n++;return n}")
        print('t0 ink',t0)
        await pg.evaluate("()=>{const s=document.querySelector('#rp_s');s.value=1000;s.dispatchEvent(new Event('input'))}");await pg.wait_for_timeout(1500)
        res=(await pg.evaluate("""()=>{const a=document.querySelector('#rp_cv'),k=document.createElement('canvas');k.width=S.doc.w;k.height=S.doc.h;const x=XCAM;XCAM=false;paint(k.getContext('2d'),S.cur,0,'c');XCAM=x;
        const cnt=c=>{const p=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<p.length;i+=4)if(p[i]<200)n++;return n};return {replay:cnt(a),live:cnt(k),label:document.querySelector('#rp_t').textContent}}"""))
        print(res,'RANGE OK' if t0>0 and res['replay']==res['live'] else 'PROBLEM')
        await b.close()
asyncio.run(main())
