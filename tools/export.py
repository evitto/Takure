"""Export panel: python3 tools/export.py
Pressing Export stops playback; the Name field names the downloaded file (default: the project's name); Browse is shown only where showSaveFilePicker exists."""
import asyncio,json,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','takure-animate.html'))
OPEN="Store.fs=false;const d=newDoc({w:320,h:180,bl:0,name:'My scene',fps:12,bg:'#ffffff'});d.n=6;d.end=5;Store.mem.set(d.id,d);await open(d.id);"
async def main():
    fails=[];errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1200,'height':760},accept_downloads=True)
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_timeout(400)
        await pg.evaluate("async()=>{"+OPEN+"S.loop=1;openSettings();setTab('Export')}")
        ph=await pg.evaluate("()=>$('#sx_n').placeholder")
        if ph!='My scene':fails.append('placeholder '+ph)
        has=await pg.evaluate("()=>[!!window.showSaveFilePicker,!$('#sx_b').hidden]")
        if has[0]!=has[1]:fails.append('Browse button visibility '+str(has))
        await pg.select_option('#sx_f','png')
        async with pg.expect_download() as dl:await pg.evaluate("()=>$('#sx_g').click()")
        n1=(await dl.value).suggested_filename
        if n1!='My scene.png':fails.append('default name '+n1)
        await pg.fill('#sx_n','my/cut:1')
        async with pg.expect_download() as dl:await pg.evaluate("()=>$('#sx_g').click()")
        n2=(await dl.value).suggested_filename
        if n2!='my_cut_1.png':fails.append('typed name '+n2)
        # playing: Export stops it
        await pg.evaluate("()=>{S.cur=0;play()}");await pg.wait_for_timeout(200)
        if not await pg.evaluate("()=>!!S.play"):fails.append('could not start playback')
        async with pg.expect_download() as dl:await pg.evaluate("()=>$('#sx_g').click()")
        await dl.value
        if await pg.evaluate("()=>!!S.play"):fails.append('playback still running after Export')
        # Browse: a picked file is written instead of a download
        await pg.add_init_script("window.__w=[];window.showSaveFilePicker=async o=>({name:'chosen.png',createWritable:async()=>({write:async b=>window.__w.push(b.size),close:async()=>{}}),o})")
        await pg.goto(URL);await pg.wait_for_timeout(400)
        await pg.evaluate("async()=>{"+OPEN+"openSettings();setTab('Export')}")
        await pg.select_option('#sx_f','png')
        if await pg.evaluate("()=>$('#sx_b').hidden"):fails.append('Browse hidden although showSaveFilePicker exists')
        await pg.evaluate("()=>$('#sx_b').click()");await pg.wait_for_timeout(100)
        if await pg.evaluate("()=>$('#sx_n').value")!='chosen':fails.append('Browse did not fill the name')
        await pg.evaluate("()=>$('#sx_g').click()");await pg.wait_for_timeout(1500)
        w=await pg.evaluate("()=>window.__w")
        if len(w)!=1 or not w[0]:fails.append('picked file not written '+str(w))
        print(json.dumps({'names':[n1,n2],'failures':fails}));print('OK' if not fails and not errs else 'FAIL',errs);await b.close()
asyncio.run(main())
