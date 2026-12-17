"""Boiling vector playback benchmark: python3 tools/boil.py [strokes_per_frame] [frames] [W] [H] [playback_quality] [camera_scale]
Builds a vector layer of boiling strokes (optionally with a camera that zooms from 1 to camera_scale, .5 = 2x in), plays it in the real play() loop and reports frame times. playback_quality is Settings > Timeline > Playback quality (1, .75, .5, .25)."""
import asyncio,json,sys,os
from playwright.async_api import async_playwright
M=int(sys.argv[1]) if len(sys.argv)>1 else 300
N=int(sys.argv[2]) if len(sys.argv)>2 else 24
W=int(sys.argv[3]) if len(sys.argv)>3 else 1280
H=int(sys.argv[4]) if len(sys.argv)>4 else 720
PQV=float(sys.argv[5]) if len(sys.argv)>5 else 1
CAMS=float(sys.argv[6]) if len(sys.argv)>6 else 0
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','takure-animate.html'))
JS='''async([M,N,W,H,PQV,CAMS])=>{PQ=PQV;
Store.fs=false;const d=newDoc({w:W,h:H,bl:0,name:'boil',fps:24,bg:'#ffffff'});d.layers=[];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const l=mkLayer('V','vector');
for(let i=0;i<N;i++){const strokes=[];
 for(let s=0;s<M;s++){const x=rnd()*W,y=rnd()*H,k=[];for(let j=0;j<6;j++){const px=x+j*30+rnd()*10,py=y+Math.sin(j+s)*25;k.push([px,py,.5,px-10,py,px+10,py])}
  strokes.push({c:'#'+((rnd()*0xffffff)|0).toString(16).padStart(6,'0'),o:1,s:6,k,br:vBr({ps:true,pmin:20,pmax:100}),boil:{on:1,a:2,s:30,r:8,n:3}})}
 l.clips.push({id:uid(),d:1,f:{id:uid(),strokes}})}
d.layers.push(l);if(CAMS){const c=mkLayer('Camera','camera');c.cw=W;c.ch=H;c.keys=[{id:uid(),t:0,cam:{px:0,py:0,sc:1,rot:0}},{id:uid(),t:(N-1)/24,cam:{px:0,py:0,sc:CAMS,rot:0}}];d.layers.push(c)}d.n=N;d.end=N-1;Store.mem.set(d.id,d);await open(d.id);
S.loop=1;S.cur=0;
// time one cold paint and one warm (cached) paint of a frame
const T=f=>{const a=performance.now();f();return performance.now()-a};
const cold=T(()=>paint(cx,0,0)),warm=T(()=>paint(cx,0,0));
const ft=[];let last=0,run=1;
play();
const tb=performance.now();while(S.play&&S.wd.size<N&&performance.now()-tb<30000)await new Promise(r=>setTimeout(r,50));
const bufMs=performance.now()-tb;await new Promise(r=>setTimeout(r,600));
await new Promise(r=>{const t0=performance.now();const tick=t=>{if(last)ft.push(t-last);last=t;if(t-t0>6000||!S.play){r();return}requestAnimationFrame(tick)};requestAnimationFrame(tick)});
const midW=cv.width,midCss=cv.style.width;if(S.play)play();const afterW=cv.width;
const a=ft.slice(5).sort((x,y)=>x-y);
const avg=a.reduce((x,y)=>x+y,0)/a.length;
let vfc=0;for(const v of VFC.values())vfc+=v.c?v.c.width*v.c.height:0;
return{strokesPerFrame:M,pq:PQV,cam:CAMS,canvasWhilePlaying:midW+'px (css '+midCss+')',canvasAfterStop:afterW,bufferMs:+bufMs.toFixed(0),frames:N,coldPaintMs:+cold.toFixed(1),warmPaintMs:+warm.toFixed(2),rafSamples:a.length,avgFrameMs:+avg.toFixed(1),p95Ms:+a[Math.floor(a.length*.95)].toFixed(1),maxMs:+a[a.length-1].toFixed(1),effFps:+(1000/avg).toFixed(1),cacheEntries:VFC.size,cachePx:vfc}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_timeout(400)
        print(json.dumps(await pg.evaluate(JS,[M,N,W,H,PQV,CAMS])),errs);await b.close()
asyncio.run(main())
