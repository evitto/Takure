"""Cold-paint cost of boiling strokes per saved brush: python3 tools/brushes.py [strokes] [W] [H]
Paints that many boiling strokes of each brush in brushes/brushes.js (the built-in set is included) and prints the mean cold paint of three boil phases, and whether the brush takes a fast path ('ribbon' = antialiased plain, 'hard' = aliased plain, 'STAMP' = full dab-by-dab stamping)."""
import asyncio,json,sys,os
from playwright.async_api import async_playwright
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
txt=open(os.path.join(ROOT,'brushes','brushes.js')).read()
M=int(sys.argv[1]) if len(sys.argv)>1 else 300
W=int(sys.argv[2]) if len(sys.argv)>2 else 1280
H=int(sys.argv[3]) if len(sys.argv)>3 else 720
JS='''async([txt,M,W,H])=>{Store.fs=false;try{eval(txt);brMerge(window.TAKURE_BRUSHES,true)}catch(e){}
const res=[];
for(const b of BR){const br=brNorm({...b});
const d=newDoc({w:W,h:H,bl:0,name:'c',fps:24,bg:'#ffffff'});d.layers=[];let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const l=mkLayer('V','vector');const strokes=[];
for(let s=0;s<M;s++){const x=rnd()*W,y=rnd()*H,k=[];for(let j=0;j<6;j++){const px=x+j*30+rnd()*10,py=y+Math.sin(j+s)*25;k.push([px,py,.5,px-10,py,px+10,py])}
 strokes.push({c:'#'+((rnd()*0xffffff)|0).toString(16).padStart(6,'0'),o:1,s:6,k,br:vBr(br),boil:{on:1,a:2,s:30,r:8,n:3}})}
l.clips.push({id:uid(),d:1,f:{id:uid(),strokes}});d.layers.push(l);d.n=1;d.end=0;Store.mem.set(d.id,d);await open(d.id);S.cur=0;
const t=[];for(let i=0;i<3;i++){BOILAT=i/8+.0625;VFC.clear();const a=performance.now();paint(cx,0,1);t.push(performance.now()-a);BOILAT=null}
res.push([b.name,strokes[0].br&&vPlain(strokes[0].br)?'ribbon':vHard(strokes[0].br)?'hard':'STAMP',+(t.reduce((a,b)=>a+b)/3).toFixed(0)])}
return res}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1400,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+os.path.join(ROOT,'takure-animate.html'));await pg.wait_for_timeout(300)
        for r in await pg.evaluate(JS,[txt,M,W,H]):print(r)
        print(errs);await b.close()
asyncio.run(main())
