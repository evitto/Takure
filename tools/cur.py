import asyncio
from playwright.async_api import async_playwright
import os
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(ROOT+'takure-animate.html');await pg.wait_for_timeout(400)
        await pg.evaluate("""async()=>{Store.fs=false;const d=newDoc({w:600,h:400,bl:0,name:'c',fps:24,bg:'#ffffff'});Store.mem.set(d.id,d);await open(d.id);tool('brush')}""")
        await pg.wait_for_timeout(300)
        r=await pg.locator('#stage').bounding_box();await pg.mouse.move(r['x']+300,r['y']+200);await pg.mouse.move(r['x']+310,r['y']+210)
        for i in range(4):
            await pg.evaluate("()=>SCF.cursize({preventDefault(){},key:'x'})")
            st=await pg.evaluate("()=>({cs:S.cs,type:S.ct,system:stage.classList.contains('nc'),hideCursor:stage.classList.contains('bc'),circle:!!$('#bcur')&&!$('#bcur').hidden,note:$('#cn').hidden?'':$('#cn').textContent,saved:localStorage.getItem('takure.cursize')})")
            print(i+1,st)
        await pg.evaluate("()=>openSettings&&0")
        print('select options',await pg.evaluate("()=>[...$('#s_cs').options].map(o=>o.text)"))
        await pg.evaluate("()=>{$('#s_cs').value='2';$('#s_cs').dispatchEvent(new Event('change'))}")
        print('via select',await pg.evaluate("()=>({cs:S.cs,hideCursor:stage.classList.contains('bc'),system:stage.classList.contains('nc'),circle:!!$('#bcur')&&!$('#bcur').hidden})"),errs)
        await b.close()
asyncio.run(main())
