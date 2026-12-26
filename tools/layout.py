"""Layout check: nothing may overlap, be cropped or sit outside the window at phone, tablet and desktop sizes, and the Animate cases at interface sizes 110 / 125 / 150 %.
Run from the repo root: python3 tools/layout.py   (prints every finding; exit code 1 if there is any).
Checks, per size and per app state: (1) every visible panel / bar / dialog / home button is fully inside the window,
(2) floating panels do not overlap each other or the bars they float under, (3) the page has no sideways scroll, (4) no drag / tap box is empty, (5) no tool panel has content wider than itself.
Floating over the canvas (the stage) is fine, and bars that scroll on purpose (#top, #tb) are not checked for width."""
import asyncio,os,sys
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
from playwright.async_api import async_playwright
SIZES=[(360,640),(390,844),(844,390),(768,1024),(1024,768),(1180,820),(1920,1080)]
JS="""([inside,float])=>{const vw=innerWidth,vh=innerHeight,out=[],vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>0&&r.height>0&&c.visibility!='hidden'&&c.display!='none'};
const nm=e=>e.id||e.className||e.tagName,all=s=>[...document.querySelectorAll(s)].filter(vis);
for(const e of all(inside)){const r=e.getBoundingClientRect();if(r.left<-1||r.top<-1||r.right>vw+1||r.bottom>vh+1)out.push('OUTSIDE '+nm(e)+' '+[r.left,r.top,r.right,r.bottom].map(Math.round))}
const F=all(float);for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++){const a=F[i].getBoundingClientRect(),b=F[j].getBoundingClientRect(),x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(x>4&&y>4&&!F[i].contains(F[j])&&!F[j].contains(F[i]))out.push('OVERLAP '+nm(F[i])+' x '+nm(F[j])+' '+Math.round(x)+'x'+Math.round(y))}
for(const e of all('#sub,#boil,#np,#bp'))if(e.scrollWidth>e.clientWidth+1)out.push('CROPPED '+nm(e)+' '+e.scrollWidth+'>'+e.clientWidth);
for(const e of all('.bx'))if(!e.querySelector('input')&&!e.textContent.trim())out.push('EMPTY drag box '+(e.dataset.b||e.getAttribute('aria-label')));
if(document.documentElement.scrollWidth>vw+1)out.push('PAGE SIDEWAYS SCROLL '+document.documentElement.scrollWidth+'>'+vw);return out}"""
OPEN="Store.fs=false;const d=newDoc({w:800,h:500,bl:0,name:'x',fps:24,bg:'#fff'});Store.mem.set(d.id,d);await open(d.id);"
AN='#top,#sub,#tlw,#bp,#boil,#np,#cp,.vxp,dialog[open]'
AF='#sub,#bp,#boil,#np,#cp,.vxp,#top,#tlw'
SCALES=[(768,1024),(1024,768),(1180,820)]  # the interface size setting (Settings > Appearance) is also tried at these window sizes
RUNS=[(w,h,100) for w,h in SIZES]+[(w,h,u) for u in (110,125,150) for w,h in SCALES]
CASES=[
 ('takure-animate.html','Animate home','()=>{}','#hdir,#hv,#hset,#nw,#hopen,button','#hdir,#hv,#hset'),
 ('takure-animate.html','Animate raster brush','async()=>{'+OPEN+'}',AN,AF),
 ('takure-animate.html','Animate vector brush','async()=>{'+OPEN+"addLayer('vector');tool('brush');renderNow()}",AN,AF),
 ('takure-animate.html','Animate node tool','async()=>{'+OPEN+"addLayer('vector');tool('node');renderNow()}",AN,AF),
 ('takure-animate.html','Animate fill tool','async()=>{'+OPEN+"tool('fill');renderNow()}",AN,AF),
 ('takure-animate.html','Animate select tool','async()=>{'+OPEN+"tool('select');renderNow()}",AN,AF),
 ('takure-animate.html','Animate keyframe layer','async()=>{'+OPEN+"addLayer('kf');renderNow();vxUpd()}",AN,AF),
 ('takure-animate.html','Animate edit camera panel','async()=>{'+OPEN+"S.lid=S.doc.layers[S.doc.layers.length-1].id;S.lsel=new Set();addLayer('camera',null,[S.doc.w,S.doc.h]);const K=S.doc.layers.find(l=>l.type=='camera');for(const l of S.doc.layers)if(l!==K)l.p=K.id;kfFix(S.doc);camEdit(K.id);renderNow();vxUpd();await new Promise(r=>setTimeout(r,200))}",AN+',#cep',AF+',#cep'),
 ('takure-animate.html','Animate brush panel','async()=>{'+OPEN+"document.querySelector('#bsel').click()}",AN,AF),
 ('takure-animate.html','Animate settings','async()=>{'+OPEN+'openSettings()}','dialog[open],#ds .sb','dialog[open]'),
 ('takure-animate.html','Animate settings export','async()=>{'+OPEN+"openSettings();setTab('Export')}",'dialog[open],#ds .sb','dialog[open]'),
 ('takure-animate.html','Animate export dialog','async()=>{'+OPEN+"showHome();await new Promise(r=>setTimeout(r,400));openExport(d.id,'scene')}",'dialog[open]','dialog[open]'),
 ('takure-movie-maker.html','Movie home','()=>{}','#hv,#hset,#nw,button','#hv,#hset'),
 ('takure-movie-maker.html','Movie workspace','async()=>{'+OPEN.replace("bl:0,","").replace("fps:24,bg:'#fff'","fps:24")+'}','#top,#mvb,#sub,#cp,.vxp,dialog[open]','#sub,#cp,.vxp,#top,#mvb'),
 ('takure-paint.html','Paint home','()=>{}','#hv,#hset,#nw,button','#hv,#hset'),
 ('takure-paint.html','Paint workspace',"()=>openDoc(makeDoc({w:1000,h:700,name:'T'}))",'#top,#side,#bar,#pops>*,#dlg>*','#top,#side,#bar,#pops>*'),
]
async def main():
    bad=0
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for page,label,setup,inside,flt in CASES:
            for vw,vh,ui in RUNS:
                if ui!=100 and page!='takure-animate.html':continue
                c=await b.new_context(viewport={'width':vw,'height':vh},has_touch=vw<1200,is_mobile=vw<800)
                if ui!=100:await c.add_init_script("try{localStorage.setItem('takure.ui','%d')}catch(e){}"%ui)
                pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)[:80]))
                await pg.goto(ROOT+page);await pg.wait_for_timeout(350)
                try:
                    await pg.evaluate(setup);await pg.wait_for_timeout(450)
                    o=await pg.evaluate(JS,[inside,flt])
                except Exception as e:o=['ERR '+str(e)[:100]]
                o=list(dict.fromkeys(o+errs))
                if o:bad+=1;print(f'{label} @{vw}x{vh}{(' interface '+str(ui)+'%') if ui!=100 else ''}: '+'; '.join(o))
                await c.close()
        await b.close()
    print('LAYOUT OK' if not bad else f'LAYOUT: {bad} size/state combinations with findings')
    sys.exit(1 if bad else 0)
asyncio.run(main())
