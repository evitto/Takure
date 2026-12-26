"""Video layer > Convert to raster: python3 tools/video.py
Makes a 1 s test video with ffmpeg (skipped when ffmpeg is missing), imports it into a scene, converts the layer and checks type, frame count, pictures and undo."""
import asyncio,base64,json,os,shutil,subprocess,sys,tempfile
from playwright.async_api import async_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','takure-animate.html'))
JS='''async b64=>{Store.fs=false;const W=640,H=360,d=newDoc({w:W,h:H,bl:0,name:'v',fps:12,bg:'#ffffff'});d.layers=[mkLayer('R','raster')];d.n=12;d.end=11;Store.mem.set(d.id,d);await open(d.id);
const bin=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));await vidImport([new File([bin],'t.webm',{type:'video/webm'})],null);
const V=S.doc.layers.find(l=>l.type=='video');if(!V)return{err:'no video layer'};V.op=.5;const id=V.id;
openLM(id,{left:300,right:310,top:300,bottom:320});const vis=!document.querySelector('#lm [data-m=ras]').hidden;
await toRaster(id);const l=S.doc.layers.find(x=>x.id==id);
const fr=l.clips.filter(c=>c.f);const px=async(u)=>{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d');g.drawImage(i,0,0);const q=g.getImageData(i.width>>1,i.height>>1,1,1).data;return[q[0],q[1],q[2],q[3]]};
const a=await px(fr[0].f.img),z=await px(fr[fr.length-1].f.img);
const out={vis,type:l.type,hasA:!!l.aclips,op:l.op,n:fr.length,total:l.clips.reduce((s,c)=>s+c.d,0),size:fr[0].f.img.length,a,z,diff:fr[0].f.img!==fr[fr.length-1].f.img};
undo();out.undo=S.doc.layers.find(x=>x.id==id).type;return out}'''
async def main():
    if not shutil.which('ffmpeg'):print('SKIP no ffmpeg');return
    t=tempfile.mkdtemp();f=os.path.join(t,'t.webm')
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','lavfi','-i','testsrc=size=320x180:rate=12','-t','1','-c:v','libvpx','-b:v','300k',f],check=True)
    b64=base64.b64encode(open(f,'rb').read()).decode()
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':1200,'height':760});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_timeout(400)
        r=await pg.evaluate(JS,b64);print(json.dumps(r))
        fails=[]
        if r.get('err'):fails.append(r['err'])
        else:
            if not r['vis']:fails.append('menu entry hidden for a video layer')
            if r['type']!='raster' or r['hasA']:fails.append('not a raster layer '+r['type'])
            if r['op']!=.5:fails.append('layer opacity changed')
            if r['n']<10 or r['total']<10:fails.append('frames %s total %s'%(r['n'],r['total']))
            if not r['diff'] or r['a'][3]!=255:fails.append('frames look wrong '+str(r['a']))
            if r['undo']!='video':fails.append('undo '+r['undo'])
        print('OK' if not fails and not errs else 'FAIL',fails,errs);await b.close()
asyncio.run(main())
