"""Frame stretch test: python3 tools/stretch.py
Drags the left handle of selected frames with the mouse: one frame, several frames on one layer and on two layers (all grow / shrink by the same number of frames, growing stops where the earlier gaps run out, nothing else moves), and checks the layer length stays the same. Prints OK or the failures."""
import asyncio,json,sys,os
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','takure-animate.html'))
SETUP='''async()=>{Store.fs=false;const d=newDoc({w:200,h:100,bl:0,name:'st',fps:24,bg:'#fff'});d.layers=[];
const mk=(n,spec)=>{const l=mkLayer(n,'raster');for(const[dd,f]of spec)l.clips.push(f?{id:uid(),d:dd,f:{id:uid(),img:null,strokes:[]}}:{id:uid(),d:dd,f:null});return l};
const L1=mk('L1',[[4,0],[2,1],[1,0],[2,1]]),L2=mk('L2',[[3,0],[2,1]]);d.layers.push(L2,L1);d.n=12;d.end=11;Store.mem.set(d.id,d);await open(d.id);window.__L=[L1,L2];S.lid=L1.id;tl();
return{a:L1.clips[1].id,b:L1.clips[3].id,c:L2.clips[1].id}}'''
SHAPE='''()=>window.__L.map(l=>S.doc.layers.find(x=>x.id==l.id).clips.map(c=>c.d+(c.f?'F':'g')).join(' '))'''
SEL='''ids=>{S.csel=new Set(ids);tl()}'''
async def drag(pg,id,dx):
    box=await pg.evaluate("id=>{const r=document.querySelector('#tl .clip[data-c=\"'+id+'\"] .hnl').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,S.cw]}",id)
    x,y,cw=box;await pg.mouse.move(x,y);await pg.mouse.down();await pg.mouse.move(x-cw*dx/2,y);await pg.mouse.move(x-cw*dx,y);await pg.mouse.up();await pg.wait_for_timeout(120)
async def main():
    fails=[]
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_timeout(400)
        async def run(name,ids,grab,dx,want):
            await pg.evaluate(SEL,ids);await drag(pg,grab,dx);got=await pg.evaluate(SHAPE)
            if got!=want:fails.append(f'{name}: got {got} want {want}')
            await pg.evaluate('()=>undo()');await pg.wait_for_timeout(60)
        ids=await pg.evaluate(SETUP);await pg.wait_for_timeout(300)
        base=await pg.evaluate(SHAPE)
        if base!=['4g 2F 1g 2F','3g 2F']:fails.append('setup '+json.dumps(base))
        A,B,C=ids['a'],ids['b'],ids['c']
        await run('single frame left by 1',[B],B,1,['4g 2F 3F','3g 2F'])
        await run('two frames, one layer, by 1',[A,B],A,1,['3g 3F 3F','3g 2F'])
        await run('two frames, one layer, by 2',[A,B],B,2,['1g 4F 4F','3g 2F'])
        await run('two frames, stops where gaps run out',[A,B],A,3,['1g 4F 4F','3g 2F'])
        await run('frames on two layers',[A,C],A,2,['2g 4F 1g 2F','1g 4F'])
        # a frame at the very start has a left handle: shrinking leaves a gap, growing does nothing for it
        async def fresh():
            ids=await pg.evaluate(SETUP.replace("[[3,0],[2,1]]","[[3,1]]").replace("L2.clips[1].id","L2.clips[0].id"));await pg.wait_for_timeout(250)
            return ids,await pg.evaluate("()=>S.doc.layers.find(l=>l.name=='L2').clips[0].id")
        ids,sid=await fresh();await pg.evaluate(SEL,[sid]);await drag(pg,sid,-1);got=await pg.evaluate(SHAPE)
        if got[1]!='1g 2F':fails.append('start frame shrink: '+json.dumps(got))
        ids,sid=await fresh();await pg.evaluate(SEL,[sid]);await drag(pg,sid,2);got=await pg.evaluate(SHAPE)
        if got[1]!='3F':fails.append('start frame cannot grow left: '+json.dumps(got))
        ids,sid=await fresh();await pg.evaluate(SEL,[sid,ids['a'],ids['b']]);await drag(pg,ids['a'],1);got=await pg.evaluate(SHAPE)
        if got!=['3g 3F 3F','3F']:fails.append('start frame stays while others grow: '+json.dumps(got))
        ids=await pg.evaluate(SETUP);await pg.wait_for_timeout(250);A,B,C=ids['a'],ids['b'],ids['c']
        await pg.evaluate(SEL,[A,B]);await drag(pg,A,-1);got=await pg.evaluate(SHAPE)
        tot=lambda s:sum(int(t[:-1]) for t in s.split())
        if not(got[0].count('F')==2 and all(int(t[:-1])==1 for t in got[0].split() if t.endswith('F')) and tot(got[0])==9):fails.append('shrink both: '+json.dumps(got))
        await pg.evaluate('()=>undo()')
        print(json.dumps(fails),errs);print('OK' if not fails and not errs else 'FAIL');await b.close()
asyncio.run(main())
