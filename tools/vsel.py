import asyncio,json
from playwright.async_api import async_playwright
import os
ROOT='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..'))+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(ROOT+'takure-animate.html');await pg.wait_for_timeout(400)
        await pg.evaluate("""async()=>{Store.fs=false;const d=newDoc({w:800,h:500,bl:0,name:'v',fps:24,bg:'#ffffff'});d.layers=[mkLayer('V','vector')];Store.mem.set(d.id,d);await open(d.id);S.lid=S.doc.layers[0].id;tool('brush');S.size=8;S.a=1;const br=drawBr();br.ps=0;br.sm=0}""")
        await pg.wait_for_timeout(300)
        r=await pg.locator('#stage').bounding_box();cx,cy=r['x']+r['width']/2,r['y']+r['height']/2
        # canvas -> screen using the page's own mapping (probe: click-free, via cv rect)
        sc=lambda x,y:pg.evaluate("([x,y])=>{const r=cv.getBoundingClientRect();return[r.left+x*r.width/cv.width,r.top+y*r.height/cv.height]}",[x,y])
        async def draw(pts):
            await pg.mouse.move(*pts[0]);await pg.mouse.down()
            for q in pts[1:]:await pg.mouse.move(*q)
            await pg.mouse.up();await pg.wait_for_timeout(100)
        async def drag(a,b2,steps=6,mods=()):
            for m in mods:await pg.keyboard.down(m)
            await pg.mouse.move(*a);await pg.mouse.down();await pg.mouse.move(*b2,steps=steps);await pg.mouse.up()
            for m in mods:await pg.keyboard.up(m)
            await pg.wait_for_timeout(120)
        S=lambda:pg.evaluate("()=>{const g=vsGet();const f=fa(L(),S.cur);return{n:f.strokes.length,sel:g?g.idx:null,nodes:S.vn?[...S.vn]:null,k0:f.strokes[0]&&f.strokes[0].k.length,x0:f.strokes[0]&&f.strokes[0].k[0][0],c:f.strokes.map(s=>s.c),sz:f.strokes.map(s=>s.s)}}")
        # three strokes (canvas px -> screen)
        A=[(cx-250+i*8,cy-100-40*__import__('math').sin(i/4.5)) for i in range(30)];B=[(cx-250+i*6,cy-20+i*3) for i in range(30)];C=[(cx+10+i*6,cy+80-abs(i-15)*2) for i in range(30)]
        for s in (A,B,C):await draw(s)
        print('1 drawn',(await S())['n'])
        await pg.evaluate("()=>{tool('select');S.sm='rect';S.sx='new'}")
        await pg.mouse.click(cx-130,cy-100);await pg.wait_for_timeout(80);print('2 click stroke A ->',(await S())['sel'])
        await pg.mouse.click(cx+300,cy-200);await pg.wait_for_timeout(80);print('  click empty ->',(await S())['sel'])
        await drag((cx-280,cy-40),(cx+200,cy+130));print('3 marquee B+C ->',(await S())['sel'])
        # move: drag stroke B
        x0=(await pg.evaluate("()=>fa(L(),S.cur).strokes[1].k[0][0]"));await drag((cx-100,cy-20+0*3+ (3*25)),(cx-60,cy+60))  # point on B near i=25
        x1=(await pg.evaluate("()=>fa(L(),S.cur).strokes[1].k[0][0]"));print('4 move: x moved by',round(x1-x0,1),'(~40/zoom)')
        await pg.keyboard.press('Control+z');await pg.wait_for_timeout(150);x2=(await pg.evaluate("()=>fa(L(),S.cur).strokes[1].k[0][0]"));print('  undo restores x:',abs(x2-x0)<.01)
        # re-select (undo clears the selection)
        await drag((cx-280,cy-40),(cx+200,cy+130))
        # scale via bottom-right corner handle
        info=await pg.evaluate("()=>{const g=vsGet(),b=vBoxT(g.sts),q=vQ(b);return{q,s:g.sts.map(s=>s.s)}}")
        q=info['q'];hx,hy=await sc(q[2][0],q[2][1]);w0=await pg.evaluate("()=>vBoxT(vsGet().sts)")
        await drag((hx,hy),(hx+60,hy+40));w1=await pg.evaluate("()=>vBoxT(vsGet().sts)");print('5 scale: bbox width',round(w0[2]-w0[0]),'->',round(w1[2]-w1[0]))
        # rotate via rotate handle
        rp=await pg.evaluate("()=>{const g=vsGet(),b=vBoxT(g.sts),h=xfHandles(vQ(b)).find(h=>h.t=='rot');return h.p}");rx,ry=await sc(*rp)
        k0=await pg.evaluate("()=>fa(L(),S.cur).strokes[1].k[0].slice(0,2)");await drag((rx,ry),(rx+80,ry+20))
        k1=await pg.evaluate("()=>fa(L(),S.cur).strokes[1].k[0].slice(0,2)");print('6 rotate: first node moved',[round(k1[0]-k0[0],1),round(k1[1]-k0[1],1)])
        # recolor + size
        await pg.evaluate("()=>setColor('#ff0000')");await pg.keyboard.press(']');await pg.wait_for_timeout(100);s=await S();print('7 recolor/size',s['c'],s['sz'])
        # copy/paste
        await pg.keyboard.press('Control+c');await pg.evaluate("()=>vPaste(false)");print('8 paste: strokes',(await S())['n'],'sel',(await S())['sel'])
        # delete then undo
        await pg.keyboard.press('Delete');await pg.wait_for_timeout(100);print('9 delete: strokes',(await S())['n']);await pg.keyboard.press('Control+z');await pg.wait_for_timeout(150);print('  undo delete:',(await S())['n'])
        # node tool
        await pg.evaluate("()=>{tool('node');S.vs={fid:fa(L(),S.cur).id,idx:[0]};S.vn=null;render.now()}")
        k=await pg.evaluate("()=>fa(L(),S.cur).strokes[0].k.map(n=>n.slice())");print('10 node tool, stroke A nodes:',len(k))
        mid=len(k)//2;ax,ay=await sc(k[mid][0],k[mid][1])
        await drag((ax,ay),(ax+30,ay-40));k2=await pg.evaluate("()=>fa(L(),S.cur).strokes[0].k.map(n=>n.slice())");print('   drag anchor: moved',round(k2[mid][0]-k[mid][0],1),round(k2[mid][1]-k[mid][1],1),'handles moved with it:',round(k2[mid][5]-k[mid][5],1)==round(k2[mid][0]-k[mid][0],1))
        # handle drag
        n=k2[mid];hx2,hy2=await sc(n[5],n[6]);await drag((hx2,hy2),(hx2+25,hy2+25));k3=await pg.evaluate("()=>fa(L(),S.cur).strokes[0].k[%d].slice()"%mid);print('   drag out-handle: out moved',round(k3[5]-n[5],1),'in handle mirrored (collinear):',abs((k3[3]-k3[0])*(k3[6]-k3[1])-(k3[4]-k3[1])*(k3[5]-k3[0]))<2)
        # toggle corner
        ax,ay=await sc(k3[0],k3[1]);await pg.mouse.dblclick(ax,ay);await pg.wait_for_timeout(120);k4=await pg.evaluate("()=>fa(L(),S.cur).strokes[0].k[%d].slice()"%mid);print('   dblclick anchor -> corner:',k4[3]==k4[0] and k4[5]==k4[0])
        # add node on a segment (between node 0 and 1)
        kk=await pg.evaluate("()=>fa(L(),S.cur).strokes[0].k");n0=len(kk);mx,my=await pg.evaluate("()=>{const st=fa(L(),S.cur).strokes[0],f=vFlat(st,1.5);const q=f[Math.floor(f.length*.2)];return[q.x,q.y]}");sx,sy=await sc(mx,my);await pg.mouse.dblclick(sx,sy);await pg.wait_for_timeout(150);n1=await pg.evaluate("()=>fa(L(),S.cur).strokes[0].k.length");print('   dblclick segment: nodes',n0,'->',n1)
        # delete the selected (new) node
        await pg.keyboard.press('Delete');await pg.wait_for_timeout(100);print('   Delete node: nodes ->',await pg.evaluate("()=>fa(L(),S.cur).strokes[0].k.length"))
        await pg.evaluate("()=>{S.vs={fid:fa(L(),S.cur).id,idx:[0]};render.now()}");await pg.screenshot(path='/tmp/vsel.png')
        print('errors',errs);await b.close()
asyncio.run(main())
