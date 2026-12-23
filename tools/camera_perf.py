"""Camera playback benchmark: python3 tools/camera_perf.py [W] [H] [frames]
Plays the same scene in the real play() loop without and with a camera (2x zoom ramp plus rotation on 3 raster layers; then a zoom ramp on a vector layer) and reports rAF frame times, how often the picture was repainted and the worst repaint.
repaintsPerSec counts renderNow calls in the 4 s sampled (the between-frame camera repaints are throttled by CAMGAP / cg in step()). Headless software rendering is slow: compare runs of the same machine, 1280 720 is a size it keeps up at."""
import asyncio,json,sys,os
from playwright.async_api import async_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 1920
H=int(sys.argv[2]) if len(sys.argv)>2 else 1080
N=int(sys.argv[3]) if len(sys.argv)>3 else 24
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','takure-animate.html'))
JS='''async([W,H,N])=>{
Store.fs=false;
let seed=3;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const mk=document.createElement('canvas');mk.width=W;mk.height=H;const c=mk.getContext('2d');
const build=async(kind,cam)=>{const d=newDoc({w:W,h:H,bl:0,name:'camperf',fps:24,bg:'#ffffff'});d.layers=[];
 if(kind=='raster')for(let L=0;L<3;L++){const l=mkLayer('R'+L,'raster');
  for(let i=0;i<N;i++){c.clearRect(0,0,W,H);c.lineWidth=5;c.strokeStyle='hsl('+(rnd()*360)+',70%,40%)';
   for(let k=0;k<8;k++){c.beginPath();c.moveTo(rnd()*W,rnd()*H);c.bezierCurveTo(rnd()*W,rnd()*H,rnd()*W,rnd()*H,rnd()*W,rnd()*H);c.stroke()}
   l.clips.push({id:uid(),d:1,f:{id:uid(),img:mk.toDataURL('image/png'),strokes:[]}})}
  d.layers.push(l)}
 else{const l=mkLayer('V','vector');for(let i=0;i<N;i++){const strokes=[];
  for(let s=0;s<200;s++){const x=rnd()*W,y=rnd()*H,k=[];for(let j=0;j<12;j++){const px=x+j*20+rnd()*10,py=y+Math.sin(j+s)*25;k.push([px,py,.5,px-10,py,px+10,py])}
   strokes.push({c:'#'+((rnd()*0xffffff)|0).toString(16).padStart(6,'0'),o:1,s:6,k,br:vBr({ps:true,pmin:20,pmax:100})})}
  l.clips.push({id:uid(),d:1,f:{id:uid(),strokes}})}d.layers.push(l)}
 if(cam){const l=mkLayer('Camera','camera');l.cw=W;l.ch=H;l.keys=[{id:uid(),f:0,cam:{px:0,py:0,sc:1,rot:0}},{id:uid(),f:N-1,cam:{px:60,py:30,sc:kind=='raster'?.5:.6,rot:kind=='raster'?15:0}}];d.layers.push(l)}
 d.n=N;d.end=N-1;Store.mem.set(d.id,d);await open(d.id);S.loop=1;S.cur=0};
const run=async(kind,cam)=>{await build(kind,cam);
 play();const tb=performance.now();while(S.play&&S.wd.size<N&&performance.now()-tb<30000)await new Promise(r=>setTimeout(r,50));await new Promise(r=>setTimeout(r,600));
 const ft=[];let last=0;window.__rn=0;
 await new Promise(r=>{const t0=performance.now();const tick=t=>{if(last)ft.push(t-last);last=t;if(t-t0>4000||!S.play){r();return}requestAnimationFrame(tick)};requestAnimationFrame(tick)});
 const camRunning=camRun(),rn=window.__rn;if(S.play)play();
 const a=ft.slice(3).sort((x,y)=>x-y),avg=a.reduce((x,y)=>x+y,0)/a.length;
 return{kind,camera:cam,camRun:camRunning,rafFps:+(1000/avg).toFixed(1),p50:+a[a.length>>1].toFixed(1),p95:+a[Math.floor(a.length*.95)].toFixed(1),max:+a[a.length-1].toFixed(1),repaintsPerSec:+(rn/4).toFixed(1),over50ms:a.filter(x=>x>50).length,over100ms:a.filter(x=>x>100).length}};
// count the repaints of the real loop
window.__rn=0;const orig=window.renderNow;window.renderNow=function(){window.__rn++;return orig.apply(this,arguments)};
const out=[];
for(const[kind,cam]of[['raster',0],['raster',1],['vector',0],['vector',1]])out.push(await run(kind,cam));
return out}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1400,'height':900})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_timeout(400)
        for r in await pg.evaluate(JS,[W,H,N]):print(json.dumps(r))
        print('errors',errs);await b.close()
asyncio.run(main())
