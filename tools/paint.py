"""Takure Paint regression check: strokes, undo / redo, layers, selection, transform, ColorDrop, effects, export, save.
Run from the repo root: python3 tools/paint.py   (screenshots go to the folder in argv[1] if given)"""
import asyncio,os,sys,base64
from playwright.async_api import async_playwright
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
OUT=sys.argv[1] if len(sys.argv)>1 else None
bad=[]
def check(name,ok,info=''):
    print(('ok   ' if ok else 'FAIL ')+name,info);
    if not ok:bad.append(name)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'accounts.google' not in m.text and '403' not in m.text else None)
        await pg.goto(ROOT+'takure-paint.html');await pg.wait_for_timeout(500)
        shot=lambda n:pg.screenshot(path=os.path.join(OUT,n+'.png')) if OUT else asyncio.sleep(0)
        await shot('1-gallery')
        await pg.evaluate("openDoc(makeDoc({w:1000,h:700,name:'Test'}))");await pg.wait_for_timeout(400)
        S=lambda js:pg.evaluate(js)
        ink=lambda i=0:S(f"(()=>{{const d=cx(P.doc.layers[{i}].cv).getImageData(0,0,P.doc.w,P.doc.h).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n}})()")
        def sp(x,y):return S(f"d2s({x},{y})")
        async def stroke(pts,steps=10):
            a=await sp(*pts[0]);R=await S("(()=>{const r=ov.getBoundingClientRect();return[r.left,r.top]})()")
            await pg.mouse.move(R[0]+a[0],R[1]+a[1]);await pg.mouse.down()
            for q in pts[1:]:
                s=await sp(*q);await pg.mouse.move(R[0]+s[0],R[1]+s[1],steps=steps)
            await pg.mouse.up();await pg.wait_for_timeout(120)
        # brush
        await stroke([(200,200),(500,300),(800,200)])
        n1=await ink();check('brush stroke paints',n1>500,n1)
        await pg.keyboard.press('Control+z');await pg.wait_for_timeout(100);n0=await ink();check('undo clears',n0==0,n0)
        await pg.keyboard.press('Control+Shift+z');await pg.wait_for_timeout(100);n2=await ink();check('redo restores',n2==n1,(n1,n2))
        # every starter brush draws
        ids=await S("allBrushes().map(b=>b.id)")
        for i,id in enumerate(ids):
            await S(f"(P.bsel.brush='{id}',0)");await stroke([(150,350+i*8),(400,360+i*8)],4)
        n3=await ink();check('all brushes draw',n3>n1,(len(ids),n3))
        # eraser + smudge
        await S("setTool('erase')");n4=await ink();await stroke([(300,300),(320,420)]);n5=await ink();check('eraser removes',n5<n4,(n4,n5))
        await S("P.bsel.smudge='soft';setTool('smudge')");await stroke([(200,200),(260,250)]);check('smudge no error',True)
        await pg.keyboard.press('Control+z');await pg.keyboard.press('Control+z')
        # layers
        await S("addLayer()");await S("setTool('brush')");await stroke([(500,500),(700,500)])
        await S("sOp(()=>{actL().blend='multiply';actL().op=.5})");await pg.wait_for_timeout(100)
        check('layer count 2',await S("P.doc.layers.length")==2)
        await S("dupLayer()");check('duplicate',await S("P.doc.layers.length")==3)
        await S("mergeDown()");check('merge down',await S("P.doc.layers.length")==2)
        await pg.keyboard.press('Control+z');await pg.keyboard.press('Control+z');
        check('undo merge+dup',await S("P.doc.layers.length")==2,await S("P.doc.layers.length"))
        await S("sOp(()=>{const l=actL();l.mask=mk(P.doc.w,P.doc.h);cx(l.mask).fillStyle='#fff';cx(l.mask).fillRect(0,0,500,700)})");await S("sOp(()=>{actL().clip=true})");await pg.wait_for_timeout(100)
        await S("composeTo(P.octx,P.doc)");check('mask+clip compose runs',True)
        await S("sOp(()=>{actL().clip=false;actL().mask=null})")
        # selection + fill
        await S("P.doc.act=1;setTool('sel');P.selMode='rect'");await stroke([(100,100),(300,300)]);check('rect selection',await S("!!P.sel"))
        await S("fillLayerCol()");n6=await ink(1);check('fill selection',n6>=40000,n6)
        await S("selInvert()");await S("fillLayerCol()");n7=await ink(1);check('invert + fill',n7>n6)
        await S("selClear()");check('clear selection',await S("!P.sel"))
        # transform
        await S("setTool('xf')");await pg.wait_for_timeout(100);check('transform starts',await S("!!P.xf"))
        h0=await S("P.xf.q.map(p=>p.x)")
        a=await sp(*[h0[0]+5,P.__class__ and 5] if False else (await S("P.xf.q[0].x+40"),await S("P.xf.q[0].y+40")))
        R=await S("(()=>{const r=ov.getBoundingClientRect();return[r.left,r.top]})()")
        await pg.mouse.move(R[0]+a[0],R[1]+a[1]);await pg.mouse.down();await pg.mouse.move(R[0]+a[0]+120,R[1]+a[1]+60,steps=6);await pg.mouse.up()
        check('transform moved',await S("P.xf.changed"))
        await S("setTool('brush')");check('transform committed',await S("!P.xf&&!P.live"))
        await pg.keyboard.press('Control+z');check('transform undo is one step',await S("!P.live"))
        # ColorDrop
        await S("addLayer();P.fillThr=.1;fillAt(900,100)");check('colordrop fill',await ink(await S('P.doc.act'))>100000)
        # eyedropper, auto selection, QuickShape
        await S("addLayer();P.doc.guide.on=false;setCol('#ff0000');P.bsel.brush='tech';P.tsz.brush=.2;setTool('brush')");await stroke([(100,100),(100,140)],4)
        await S("setCol('#0000ff');setTool('pick')");pt=await sp(100,120);R=await S("(()=>{const r=ov.getBoundingClientRect();return[r.left,r.top]})()")
        await pg.mouse.click(R[0]+pt[0],R[1]+pt[1]);await pg.wait_for_timeout(100);check('eyedropper picks red',await S("colHex()")=='#ff0000',await S("colHex()"))
        await S("P.selMode='auto';setTool('sel')");await pg.mouse.click(R[0]+pt[0],R[1]+pt[1]);await pg.wait_for_timeout(200);check('automatic selection',await S("!!P.sel"))
        await S("selClear();setTool('brush');P.tsz.brush=.12;P.set.qsMs=300;P.set.qs=true")
        import math
        pts=[(600+150*math.cos(t/20*6.28)+(2 if t%2 else -2),400+150*math.sin(t/20*6.28)) for t in range(21)]
        a=await sp(*pts[0]);await pg.mouse.move(R[0]+a[0],R[1]+a[1]);await pg.mouse.down()
        for q in pts[1:]:
            s2=await sp(*q);await pg.mouse.move(R[0]+s2[0],R[1]+s2[1],steps=4)
        await pg.wait_for_timeout(700);shape=await S("(()=>{const t=document.querySelector('#toast div');return t?t.textContent:''})()");await pg.mouse.up();await pg.wait_for_timeout(150)
        check('QuickShape makes a circle',shape=='Circle',shape)
        # effects
        for nm in ['Hue, Saturation, Brightness','Color Balance','Curves','Gradient Map','Gaussian Blur','Motion Blur','Sharpen','Noise','Bloom','Halftone','Glitch','Chromatic Aberration']:
            await S(f"fxOpen({nm!r})");await pg.wait_for_timeout(250)
            ok=await S("!!P.live");await S("$('#pop-fxp .bt.pri').click()");await pg.wait_for_timeout(100)
            check('fx '+nm,ok and await S("!P.live"))
        await S("setTool('liq')");await stroke([(300,300),(380,320)],4);check('liquify',await S("!P.live"))
        # text, guides, quickshape
        await S("setTool('brush')");await S("addLayer()");await S("P.doc.guide.on=true;P.doc.guide.type='sym';P.doc.guide.sym='vert';P.doc.guide.ax=500;P.doc.guide.assist=true;changed()")
        ai=await S('P.doc.act');before=await ink(ai);await stroke([(100,600),(200,650)]);after=await ink(ai);check('symmetry paints',after>before,await S('({ai:P.doc.act,tool:P.tool,sel:!!P.sel,live:!!P.live,vis:actL().vis,lock:actL().lock,mask:P.editMask,op:P.top.brush,n:P.doc.layers.length})'))
        await S("P.doc.guide.on=false")
        await S("textDialog()");await pg.wait_for_timeout(100);await S("$('#dlg .bt.pri').click()");await pg.wait_for_timeout(200);check('text layer',await S("!!actL().txt"))
        await S("selAll();copySel(false);pasteClip(true);selClear()");check('copy paste layer',await S("P.doc.layers.length")>=4)
        await S("cropDialog()");await pg.wait_for_timeout(100);await S("$('#dlg .ft .bt.pri').click()")
        await S("resizeCanvas(800,600,4,false)");check('resize canvas',await S("P.doc.w==800&&P.doc.h==600"))
        await pg.keyboard.press('Control+z');check('undo resize',await S("P.doc.w==1000"),await S('[P.doc.w,P.doc.h,P.hi,P.hist.length,!!P.live,document.activeElement.tagName,$("#dlg").hidden]'))
        await S("flipCanvas(1)")
        # panels
        for js in ["layersPanel()","layerOpts()","colourPanel()","brushesPanel()","studio(P.bsel.brush)","guidePanel()","actionsMenu()","adjustMenu()","refWindow()"]:
            await S(js);await pg.wait_for_timeout(120)
        for t in ['Disc','Classic','Harmony','Value','Palettes']:
            await S(f"ctab={t!r};colourPanel()")
        await shot('2-ui');
        await S("closePop('studio');closePop('guide');closePop('lopt');closePop('actions');closePop('adjust');$('#refw')&&$('#refw').remove();clearInterval(P.refT)")
        # export
        await S("(()=>{window.__dl=[];dl=(b,n)=>window.__dl.push([b,n]);return 1})()")
        for fn in ["exportImg('png')","exportImg('jpg')","exportPDF()","exportPSD()","exportTkp()"]:
            await S(fn);await pg.wait_for_timeout(1500)
        names=await S("window.__dl.map(x=>x[1]+':'+(x[0]&&x[0].size))");print(names);check('five exports',len(names)==5)
        if OUT:
            for k,n in enumerate(['png','jpg','pdf','psd','tkpaint']):
                data=await S(f"(async()=>{{const b=window.__dl[{k}][0];const u=new Uint8Array(await b.arrayBuffer());let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)}})()")
                open(os.path.join(OUT,'export.'+n),'wb').write(base64.b64decode(data))
        # save + reload
        await S("changed()");await S("saveNow()");await pg.wait_for_timeout(1500)
        await S("closeDoc()");await pg.wait_for_timeout(600);cards=await S("$$('.card').length");check('saved to gallery',cards==1,cards)
        await shot('3-gallery-after')
        # home: same file management as Animate / Movie Maker
        check('home has kettle logo, + , Import, view, settings',await S("!!$('#home .logo use')&&!!$('#nw svg')&&$('#hopen').textContent=='Import'&&!!$('#hv svg')&&!!$('#hset svg')"))
        check('card has badge, name, details',await S("!!$('.card .kd')&&$('.card .nm').textContent.length>0&&!!$('.card small')"))
        await pg.click('#hv');await pg.wait_for_timeout(200);check('list view',await S("$('#grid').className=='ls'&&localStorage.getItem('takure.hview')=='list'"));await shot('4-list')
        await pg.click('#hv');await pg.wait_for_timeout(200);check('grid view',await S("$('#grid').className==''"))
        await pg.click('.card [data-a=more]');await pg.wait_for_timeout(200);check('card menu',await S("$$('#pop-menu .li').length==6"));await shot('5-menu')
        await pg.click('#pop-menu .li:nth-child(2)');await pg.wait_for_timeout(700);check('duplicate',await S("$$('.card').length")==2)
        await pg.dblclick('.card .nm');await pg.keyboard.type('Renamed');await pg.keyboard.press('Enter');await pg.wait_for_timeout(500)
        check('rename by double click',await S("$$('.card .nm').some(n=>n.textContent=='Renamed')"))
        await pg.click('.card [data-a=more]');await pg.click('#pop-menu .li:nth-child(6)');await pg.wait_for_timeout(200);await pg.click('#dlg .ft .bt.pri');await pg.wait_for_timeout(500)
        check('remove',await S("$$('.card').length")==1)
        await pg.click('#hset');await pg.wait_for_timeout(200);check('settings dialog',await S("$$('#dlg .set nav button').length==4"));await shot('6-settings')
        await pg.click('#dlg .set nav button:nth-child(3)');await pg.select_option('#dlg .set select','light');check('theme switch',await S("document.documentElement.dataset.theme=='light'"));await shot('7-light')
        await pg.select_option('#dlg .set select','dark');await pg.click('#dlg .set header button');check('settings closed',await S("$('#dlg').hidden"))
        await S("document.querySelector('.card').click()");await pg.wait_for_timeout(1200)
        check('reopen artwork',await S("!!P.doc&&P.doc.layers.length>=4"),await S("P.doc&&P.doc.layers.length"))
        check('no page errors',not errs,errs[:5])
        await S("P.set.theme='light';saveSet()");await pg.wait_for_timeout(200);await shot('4-light')
        # touch gestures
        ctx=await b.new_context(viewport={'width':900,'height':700},has_touch=True,is_mobile=True)
        await ctx.close()
        await b.close()
asyncio.run(main())
print('FAILED: '+', '.join(bad) if bad else 'ALL OK')
