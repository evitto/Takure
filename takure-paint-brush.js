'use strict';
/* Takure Paint, part 2: colour, brush library, the stamp engine (Eng), paint / smudge / erase tools, brush panel and Brush Studio.
   Written for Takure Paint from Procreate's feature list; shares no code with the other Takure apps. */
const lerp=(a,b,t)=>a+(b-a)*t;
const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* ---------- colour ---------- */
function hsb2rgb(h,s,v){h=((h%1)+1)%1;const i=Math.floor(h*6),f=h*6-i,p=v*(1-s),q=v*(1-f*s),t=v*(1-(1-f)*s);const m=[[v,t,p],[q,v,p],[p,v,t],[p,q,v],[t,p,v],[v,p,q]][i%6];return m.map(x=>Math.round(x*255))}
function rgb2hsb(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){if(mx===r)h=((g-b)/d+6)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h/=6}return{h,s:mx?d/mx:0,b:mx}}
const hex2=n=>n.toString(16).padStart(2,'0');
const rgbHex=(r,g,b)=>'#'+hex2(r)+hex2(g)+hex2(b);
const hexRgb=x=>{x=x.replace('#','');if(x.length===3)x=x.replace(/./g,'$&$&');const n=parseInt(x,16);return[n>>16&255,n>>8&255,n&255]};
const colHex=()=>rgbHex(...hsb2rgb(P.col.h,P.col.s,P.col.b));
function setCol(c,hist){if(typeof c==='string'){const[r,g,b]=hexRgb(c),o=rgb2hsb(r,g,b);if(o.s===0||o.b===0)o.h=P.col.h;P.col={h:o.h,s:o.s,b:o.b}}else P.col={...P.col,...c};if(hist)colPush();refresh()}
function colPush(){const x=colHex();P.colHist=[x,...P.colHist.filter(c=>c!==x)].slice(0,14);lsSet('takure.paint.colhist',P.colHist);if($('#pop-colour'))PH.colour&&PH.colour.refresh&&PH.colour.refresh()}
const rgba=(hex,a)=>{const[r,g,b]=hexRgb(hex);return`rgba(${r},${g},${b},${a})`};
/* ---------- brushes ---------- */
const D0={spacing:.08,hard:.8,shape:'round',round:1,angle:0,rotMode:0,flow:1,jitS:0,jitO:0,scatter:0,count:1,pS:.7,pO:0,minS:.1,taperS:0,tipS:.2,taperE:0,tipE:.2,grain:'none',gScale:1,gDepth:.6,gMove:0,sl:0,cjH:0,cjS:0,cjB:0};
const BSETS=['Sketching','Inking','Painting','Airbrushing','Artistic','Calligraphy','My brushes'];
const BUILT=[
['hb','Sketching',{name:'HB Pencil',hard:.9,spacing:.06,pS:.6,pO:.5,minS:.2,grain:'paper',gScale:.8,gDepth:.7,flow:.8,sl:.05}],
['6b','Sketching',{name:'6B Pencil',hard:.6,spacing:.05,pS:.5,pO:.7,grain:'paper',gScale:1.2,gDepth:.85,flow:.7}],
['tech','Inking',{name:'Technical Pen',hard:1,spacing:.04,pS:0,minS:1}],
['studio','Inking',{name:'Studio Pen',hard:1,spacing:.04,pS:.9,minS:.05,taperS:2,tipS:.1,taperE:3,tipE:.05,sl:.35}],
['brushpen','Inking',{name:'Brush Pen',hard:.95,spacing:.03,pS:1,minS:.03,taperS:3,tipS:.05,taperE:5,tipE:.03,sl:.4}],
['round','Painting',{name:'Round Brush',hard:.6,spacing:.07,pS:.7,pO:.2,flow:.9,sl:.15}],
['flat','Painting',{name:'Flat Brush',shape:'square',round:.3,angle:30,hard:1,spacing:.08,pS:.4,grain:'canvas',gScale:1.5,gDepth:.35}],
['oil','Painting',{name:'Oil Paint',hard:.75,spacing:.06,pS:.5,flow:.95,grain:'canvas',gScale:1,gDepth:.5,jitS:.05,cjB:.04,cjH:.01,sl:.2}],
['water','Painting',{name:'Watercolor',hard:.25,spacing:.07,pS:.4,pO:.6,flow:.25,grain:'paper',gScale:1.5,gDepth:.5,jitO:.15,sl:.3}],
['soft','Airbrushing',{name:'Soft Airbrush',hard:0,spacing:.05,pS:.3,pO:.3,flow:.18}],
['hardair','Airbrushing',{name:'Hard Airbrush',hard:.5,spacing:.04,pS:.3,pO:.3,flow:.25}],
['splat','Airbrushing',{name:'Splatter',hard:1,spacing:1.4,scatter:2.5,count:3,jitS:.7,pS:.2,minS:.3}],
['chalk','Artistic',{name:'Chalk',hard:1,spacing:.1,pS:.5,pO:.3,grain:'charcoal',gScale:.7,gDepth:.9,flow:.9}],
['charcoal','Artistic',{name:'Charcoal',hard:.7,spacing:.08,grain:'charcoal',gScale:1,gDepth:.8,pS:.6,pO:.6,flow:.7,scatter:.1}],
['crayon','Artistic',{name:'Crayon',hard:.9,grain:'paper',gScale:.5,gDepth:.9,spacing:.07,pS:.3}],
['mono','Calligraphy',{name:'Monoline',hard:1,spacing:.03,pS:0,minS:1}],
['nib','Calligraphy',{name:'Calligraphy Nib',shape:'square',round:.15,angle:45,hard:1,spacing:.03,pS:.2,minS:.5}]];
let CUST=lsGet('takure.paint.brushes',[]),OVER=lsGet('takure.paint.bover',{});
function allBrushes(){return[...BUILT.map(([id,set,b])=>({...D0,...b,...(OVER[id]||{}),id,set,built:1})),...CUST.map(b=>({...D0,...b,set:'My brushes'}))]}
const brushById=id=>allBrushes().find(b=>b.id===id)||allBrushes()[2];
function saveBrushes(){lsSet('takure.paint.brushes',CUST);lsSet('takure.paint.bover',OVER)}
P.bsel={brush:'hb',smudge:'soft',erase:'tech',...lsGet('takure.paint.bsel',{})};
P.tsz={brush:.12,smudge:.25,erase:.18,...lsGet('takure.paint.tsz',{})};P.top={brush:1,smudge:.7,erase:1,...lsGet('takure.paint.top',{})};
const toolKind=()=>['smudge','erase'].includes(P.tool)?P.tool:'brush';
const sizePx=v=>Math.max(1,Math.round(1+500*Math.pow(v,2.2)));
const sizeV=()=>P.tsz[toolKind()],opV=()=>P.top[toolKind()];
function setSizeV(v){P.tsz[toolKind()]=v;lsSet('takure.paint.tsz',P.tsz)}
function setOpV(v){P.top[toolKind()]=v;lsSet('takure.paint.top',P.top)}
/* ---------- grain textures (procedural, tileable) ---------- */
const GR={};
function grainPat(g,depth){const k=g+'|'+Math.round(depth*10);if(GR[k])return GR[k];const N=256,c=mk(N,N),x=cx(c),im=x.createImageData(N,N),r=mulberry(g.length*977+3);
 const grid={};const vn=(f,px,py)=>{if(!grid[f]){const a=[];for(let i=0;i<f*f;i++)a.push(r());grid[f]=a}const G=grid[f],u=px/N*f,v=py/N*f,x0=Math.floor(u),y0=Math.floor(v),fx=u-x0,fy=v-y0,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy),g=(i,j)=>G[((j%f+f)%f)*f+((i%f+f)%f)];return lerp(lerp(g(x0,y0),g(x0+1,y0),sx),lerp(g(x0,y0+1),g(x0+1,y0+1),sx),sy)};
 const sm=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t)};
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){let n;
  if(g==='paper')n=clamp((.45*vn(8,i,j)+.3*vn(16,i,j)+.2*vn(32,i,j)+.12*r()-.28)*1.9,0,1);
  else if(g==='canvas'){const u=.5+.5*Math.sin(i*Math.PI/4),w=.5+.5*Math.sin(j*Math.PI/4);n=clamp(.55*(u*w)+.35*vn(16,i,j)+.15*r(),0,1)}
  else if(g==='noise')n=r();
  else n=sm(.3,.75,vn(32,i,j)*.5+r()*.6);
  const a=(1-depth)+depth*n,o=(j*N+i)*4;im.data[o]=im.data[o+1]=im.data[o+2]=255;im.data[o+3]=Math.round(a*255)}
 x.putImageData(im,0,0);return GR[k]=cx(mk(1,1)).createPattern(c,'repeat')}
/* ---------- tips ---------- */
const TC=new Map();
function tipCv(b,s,col){const S0=Math.max(2,Math.min(512,Math.ceil(s))),key=b.shape+'|'+Math.round(b.hard*20)+'|'+S0+'|'+col;let c=TC.get(key);if(c)return c;if(TC.size>500)TC.clear();
 c=mk(S0+2,S0+2);const x=cx(c),m=(S0+2)/2,r=S0/2;
 if(b.shape==='square'){x.fillStyle=col;x.fillRect(1,1,S0,S0)}
 else if(b.hard>=.995){x.fillStyle=col;x.beginPath();x.arc(m,m,r,0,7);x.fill()}
 else{const g=x.createRadialGradient(m,m,r*b.hard,m,m,r);g.addColorStop(0,rgba(col,1));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.beginPath();x.arc(m,m,r+.5,0,7);x.fill()}
 TC.set(key,c);return c}
const gsc=cx(mk(8,8));let GSC=null;
function gscratch(D){if(!GSC||GSC.width<D)GSC=mk(Math.max(D,64),Math.max(D,64));return GSC}
/* ---------- stamp engine ---------- */
class Eng{
 constructor(b,o){this.b=b;this.o=o;this.x=o.ctx;this.col=o.col;this.size=o.size;this.rng=mulberry(o.seed||1);this.stamps=[];this.bb=null;this.dist=0;this.pts=[];this.acc=0;this.dir=0;this.last=null;this.sm=null;this.raw=[]}
 sizeAt(p){const b=this.b;return Math.max(.6,this.size*Math.max(b.minS,1-b.pS+b.pS*p))}
 down(p){this.sm={x:p.x,y:p.y,p:p.p};this.pts=[{...this.sm}];this.last={...this.sm};this.raw.push({x:p.x,y:p.y});this.stampPt(this.last,0)}
 move(p){this.raw.push({x:p.x,y:p.y});this.follow(p,1-clamp(this.b.sl,0,1)*.92)}
 follow(p,k){const s=this.sm;s.x+=(p.x-s.x)*k;s.y+=(p.y-s.y)*k;s.p+=(p.p-s.p)*Math.max(k,.35);this.add({x:s.x,y:s.y,p:s.p})}
 add(q){const a=this.pts;a.push(q);const n=a.length;if(n===2)this.seg(a[0],mid(a[0],a[1]),mid(a[0],a[1]),true);else if(n>=3)this.seg(mid(a[n-3],a[n-2]),a[n-2],mid(a[n-2],a[n-1]))}
 seg(a,c,b,line){const len=Math.hypot(c.x-a.x,c.y-a.y)+Math.hypot(b.x-c.x,b.y-c.y),sp=Math.max(.5,this.b.spacing*this.sizeAt(b.p)),n=Math.max(1,Math.ceil(len/(sp*.5)));for(let i=1;i<=n;i++){const t=i/n,u=1-t;this.walk({x:u*u*a.x+2*u*t*c.x+t*t*b.x,y:u*u*a.y+2*u*t*c.y+t*t*b.y,p:lerp(a.p,b.p,t)})}}
 walk(pt){const l=this.last,d=Math.hypot(pt.x-l.x,pt.y-l.y);if(d<1e-6)return;const ang=Math.atan2(pt.y-l.y,pt.x-l.x);this.dir=d>.3?ang:this.dir;const sp=Math.max(.5,this.b.spacing*this.sizeAt(pt.p));this.acc+=d;
  while(this.acc>=sp){this.acc-=sp;const t=1-this.acc/d;this.stampPt({x:lerp(l.x,pt.x,t),y:lerp(l.y,pt.y,t),p:lerp(l.p,pt.p,t)},this.dist+d*t)}
  this.dist+=d;this.last={...pt}}
 up(p){const s=this.sm;if(p){for(let i=0;i<40&&Math.hypot(p.x-s.x,p.y-s.y)>.4;i++)this.follow(p,.5);this.raw.push({x:p.x,y:p.y})}
  const a=this.pts,n=a.length;if(n>=2){const e=a[n-1],m0=mid(a[n-2],e);this.seg(m0,e,e)}this.finish()}
 finish(){const b=this.b;if(b.taperE>0&&this.stamps.length){const L=this.dist,E=Math.max(1,b.taperE*this.size);if(this.bb)this.x.clearRect(this.bb.x0-2,this.bb.y0-2,this.bb.x1-this.bb.x0+4,this.bb.y1-this.bb.y0+4);this.bb=null;for(const st of this.stamps){const rem=L-st.d;st.s=st.s0*(rem<E?lerp(b.tipE,1,clamp(rem/E,0,1)):1);this.draw(st)}}}
 stampPt(q,d){const b=this.b,r=this.rng;let f=1;if(b.taperS>0){const T=Math.max(1,b.taperS*this.size);f=d<T?lerp(b.tipS,1,d/T):1}
  const s0=this.sizeAt(q.p)*f*(1-b.jitS*r()*.9),n=Math.max(1,b.count|0);
  for(let i=0;i<n;i++){let x=q.x,y=q.y;if(b.scatter>0){const a=r()*6.2832,rr=Math.sqrt(r())*b.scatter*s0;x+=Math.cos(a)*rr;y+=Math.sin(a)*rr}
   let col=this.col;if(b.cjH||b.cjS||b.cjB){const[h0,s1,v]=hexRgb(col),o=rgb2hsb(h0,s1,v);col=rgbHex(...hsb2rgb(o.h+(r()-.5)*b.cjH*2,clamp(o.s+(r()-.5)*b.cjS*2,0,1),clamp(o.b+(r()-.5)*b.cjB*2,0,1)))}
   const al=clamp(b.flow*lerp(1-b.pO,1,q.p)*(1-b.jitO*r()),0,1),a=(b.rotMode?this.dir:0)+b.angle*Math.PI/180;
   const st={x,y,s:s0,s0,al,a,col,d};this.stamps.push(st);this.draw(st)}}
 draw(st){const list=this.o.sym?this.o.sym(st.x,st.y,st.a):[{x:st.x,y:st.y,a:st.a}];for(const q of list){this.one({...st,x:q.x,y:q.y,a:q.a});const r=st.s*.9+2;const bb=this.bb||(this.bb={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9});bb.x0=Math.min(bb.x0,q.x-r);bb.y0=Math.min(bb.y0,q.y-r);bb.x1=Math.max(bb.x1,q.x+r);bb.y1=Math.max(bb.y1,q.y+r)}}
 one(st){if(this.o.stampFn)return this.o.stampFn(st);const b=this.b,x=this.x,tip=tipCv(b,st.s,st.col),S1=tip.width,sc=st.s/(S1-2);
  if(b.grain==='none'){x.save();x.globalAlpha=st.al;x.translate(st.x,st.y);x.rotate(st.a);x.scale(sc,sc*b.round);x.drawImage(tip,-S1/2,-S1/2);x.restore();return}
  const D=Math.ceil(st.s*1.5)+4,G=gscratch(D),g=cx(G),ox=Math.round(st.x-D/2),oy=Math.round(st.y-D/2);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.clearRect(0,0,D,D);
  g.save();g.translate(D/2,D/2);g.rotate(st.a);g.scale(sc,sc*b.round);g.drawImage(tip,-S1/2,-S1/2);g.restore();
  const pat=grainPat(b.grain,b.gDepth);pat.setTransform(b.gMove?new DOMMatrix().scale(b.gScale):new DOMMatrix().translate(-ox,-oy).scale(b.gScale));g.globalCompositeOperation='destination-in';g.fillStyle=pat;g.fillRect(0,0,D,D);g.globalCompositeOperation='source-over';
  x.save();x.globalAlpha=st.al;x.drawImage(G,0,0,D,D,ox,oy,D,D);x.restore()}}
const mid=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2,p:(a.p+b.p)/2});
/* ---------- paint / smudge / erase tools ---------- */
function symOn(){const g=P.doc.guide;return g&&g.on&&g.type==='sym'&&g.assist&&window.symList?(x,y,a)=>symList(x,y,a):null}
function sbuf(){const d=P.doc;if(!P.sb||P.sb.width!==d.w||P.sb.height!==d.h){P.sb=mk(d.w,d.h);P.sbx=cx(P.sb)}return P.sb}
function strokeMode(kind,l,onMask){if(onMask){return kind==='erase'||colLum()<.5?'destination-out':'source-over'}if(kind==='erase')return'destination-out';if(l.lock)return'source-atop';return'source-over'}
const colLum=()=>{const[r,g,b]=hexRgb(colHex());return(.299*r+.587*g+.114*b)/255};
function mkPaintTool(kind){let eng=null,ctx=null,qs=null,qT=0,hold=null,start=null,sm=null;
 const ap=p=>{if(window.assistPt&&start){const q=assistPt(start,p);return{...p,x:q.x,y:q.y}}return p};
 function clearBuf(bb){if(!bb)return;P.sbx.clearRect(Math.floor(bb.x0)-2,Math.floor(bb.y0)-2,Math.ceil(bb.x1-bb.x0)+6,Math.ceil(bb.y1-bb.y0)+6)}
 function qsRender(){clearBuf(eng.bb);const e0=eng;eng=new Eng(e0.b,{...e0.o,seed:e0.o.seed});const pts=qsPoints(qs);eng.down({x:pts[0].x,y:pts[0].y,p:.8});for(const q of pts.slice(1))eng.move({x:q.x,y:q.y,p:.8});eng.up(pts[pts.length-1]);P.live.bb=eng.bb;inval()}
 return{cursor:'crosshair',
 down(p){if(P.live)return;const d=P.doc,l=actL();if(!l.vis&&!P.editMask){note('The layer is hidden');return}if(l.ref&&0)return;
  if(kind==='erase'&&l.lock&&!(P.editMask&&l.mask)){note('Alpha lock is on: unlock to erase');return}
  if(l.txt&&!P.editMask){l.txt=null}
  const b=brushById(P.bsel[kind]),onMask=P.editMask&&!!l.mask;sbuf();start={x:p.x,y:p.y};qs=null;hold={x:p.sx,y:p.sy};
  const size=sizePx(P.tsz[kind]),op=P.top[kind],mode=strokeMode(kind,l,onMask);
  const o={col:kind==='erase'?'#000000':colHex(),size,ctx:P.sbx,seed:Math.random()*1e9|0,sym:kind==='smudge'?null:symOn()};
  if(kind==='smudge'){const tgt=layerTarget(),before=copyOf(tgt),cs=Math.ceil(size*1.5)+4,carry=mk(cs,cs);let first=true;sm={tgt,before,bb:null,cs,carry,cur:mk(cs,cs),tmp:mk(cs,cs),mk:mk(cs,cs)};
   o.stampFn=st=>smudgeStamp(sm,st,op,first&&(first=false,true));P.live={layer:l,onMask,direct:true,apply(){}};eng=new Eng(b,o);eng.down(p);return}
  P.live={layer:l,onMask,direct:false,bb:null,apply(x,slot){let src=P.sb;if(P.sel&&P.sel.cv){const c=S(6),q=cx(c);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,c.width,c.height);q.drawImage(P.sb,0,0);q.globalCompositeOperation='destination-in';q.drawImage(P.sel.cv,0,0);q.globalCompositeOperation='source-over';src=c}
   x.save();x.globalAlpha=op;x.globalCompositeOperation=mode;x.drawImage(src,0,0);x.restore()}};P.live.mode=mode;P.live.op=op;
  eng=new Eng(b,o);eng.down(ap(p));inval()},
 move(p){if(!eng)return;if(hold&&Math.hypot(p.sx-hold.x,p.sy-hold.y)>4){hold={x:p.sx,y:p.sy};clearTimeout(qT);if(!qs&&P.set.qs&&kind!=='smudge')qT=setTimeout(qsTry,P.set.qsMs)}
  if(qs){qs=qsMove(qs,p);qsRender();return}
  eng.move(ap(p));if(P.live)P.live.bb=eng.bb;inval()},
 up(p){clearTimeout(qT);if(!eng)return;if(qs){qsRender();}else eng.up(ap(p));const e=eng;eng=null;hold=null;
  if(kind==='smudge'){const bb=e.bb||sm&&sm.bb;P.live=null;if(sm.bb){const r={x:sm.bb.x0,y:sm.bb.y0,w:sm.bb.x1-sm.bb.x0,h:sm.bb.y1-sm.bb.y0};hpx(sm.tgt,sm.before,r)}sm=null;changed();inval();refresh();return}
  commit(e,kind)},
 cancel(){clearTimeout(qT);if(!eng)return;if(sm){const x=cx(sm.tgt);x.globalCompositeOperation='source-over';x.clearRect(0,0,sm.tgt.width,sm.tgt.height);x.drawImage(sm.before,0,0);sm=null}clearBuf(eng.bb);eng=null;P.live=null;inval()},
 over(c){}};
 function qsTry(){if(!eng||qs||eng.raw.length<5)return;const s=quickShape(eng.raw);if(!s)return;qs=s;qsRender();note(s.name,900)}}
function commit(e,kind){const l=P.live.layer,t=P.live.onMask?l.mask:l.cv,bb=e.bb;const live=P.live,sb=P.sb;P.live=null;if(!bb){inval();return}
 const r={x:Math.max(0,Math.floor(bb.x0)-2),y:Math.max(0,Math.floor(bb.y0)-2)};r.w=Math.min(t.width,Math.ceil(bb.x1)+3)-r.x;r.h=Math.min(t.height,Math.ceil(bb.y1)+3)-r.y;
 if(r.w>0&&r.h>0){const before=crop(t,r);let src=sb;if(P.sel&&P.sel.cv){const c=S(6),q=cx(c);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,c.width,c.height);q.drawImage(sb,0,0);q.globalCompositeOperation='destination-in';q.drawImage(P.sel.cv,0,0);q.globalCompositeOperation='source-over';src=c}
  const x=cx(t);x.save();x.globalAlpha=live.op;x.globalCompositeOperation=live.mode;x.drawImage(src,r.x,r.y,r.w,r.h,r.x,r.y,r.w,r.h);x.restore();hpx(t,before,r,true);P.sbx.clearRect(r.x,r.y,r.w,r.h)}
 if(kind!=='erase')colPush();changed();inval();refresh()}
function smudgeStamp(S1,st,k,first){const s=Math.ceil(st.s),cs=S1.cs,x0=Math.round(st.x-cs/2),y0=Math.round(st.y-cs/2),t=S1.tgt;
 const r=st.s/2+3,bb=S1.bb||(S1.bb={x0:1e9,y0:1e9,x1:-1e9,y1:-1e9});bb.x0=Math.min(bb.x0,st.x-r);bb.y0=Math.min(bb.y0,st.y-r);bb.x1=Math.max(bb.x1,st.x+r);bb.y1=Math.max(bb.y1,st.y+r);
 const cur=cx(S1.cur);cur.globalCompositeOperation='source-over';cur.clearRect(0,0,cs,cs);cur.drawImage(t,x0,y0,cs,cs,0,0,cs,cs);
 const cc=cx(S1.carry);if(first){cc.clearRect(0,0,cs,cs);cc.drawImage(S1.cur,0,0);return}
 const b=brushById(P.bsel.smudge),M=cx(S1.mk);M.globalCompositeOperation='source-over';M.globalAlpha=1;M.clearRect(0,0,cs,cs);const tip=tipCv({...b,shape:b.shape},st.s,'#ffffff'),S0=tip.width;M.save();M.globalAlpha=clamp(k*Math.max(.25,st.al),0,1);M.translate(cs/2,cs/2);M.rotate(st.a);M.scale(st.s/(S0-2),st.s/(S0-2)*b.round);M.drawImage(tip,-S0/2,-S0/2);M.restore();
 if(P.sel&&P.sel.cv){M.globalCompositeOperation='destination-in';M.drawImage(P.sel.cv,-x0,-y0);M.globalCompositeOperation='source-over'}
 const tm=cx(S1.tmp);tm.globalCompositeOperation='source-over';tm.clearRect(0,0,cs,cs);tm.drawImage(S1.carry,0,0);tm.globalCompositeOperation='destination-in';tm.drawImage(S1.mk,0,0);
 const x=cx(t);x.save();x.globalCompositeOperation='destination-out';x.drawImage(S1.mk,x0,y0);x.globalCompositeOperation='source-over';x.drawImage(S1.tmp,x0,y0);x.restore();
 const k2=clamp(k,0,.97);cc.globalCompositeOperation='source-over';const nc=mk(cs,cs),nx=cx(nc);nx.globalAlpha=k2;nx.drawImage(S1.carry,0,0);nx.globalCompositeOperation='lighter';nx.globalAlpha=1-k2;nx.drawImage(S1.cur,0,0);cc.clearRect(0,0,cs,cs);cc.drawImage(nc,0,0);markDirty(t)}
T.brush=mkPaintTool('brush');T.smudge=mkPaintTool('smudge');T.erase=mkPaintTool('erase');
function drawRing(c){if(!P.set.ring||!P.hov||P.hov.type==='touch'||!['brush','smudge','erase'].includes(P.tool)||P.gest)return;const r=sizePx(P.tsz[toolKind()])*P.view.z/2;if(r<1)return;c.save();c.lineWidth=1;c.strokeStyle='#000a';c.beginPath();c.arc(P.hov.sx,P.hov.sy,Math.max(r,1.5),0,7);c.stroke();c.strokeStyle='#fffc';c.beginPath();c.arc(P.hov.sx,P.hov.sy,Math.max(r,1.5)+1,0,7);c.stroke();c.restore()}
/* ---------- brush panel and studio ---------- */
let bset='Sketching';
function brushPrev(cvs,b){const w=cvs.width,hh=cvs.height,x=cx(cvs);x.clearRect(0,0,w,hh);const col=getComputedStyle(document.documentElement).getPropertyValue('--a').trim()||'#eee';const e=new Eng(b,{col:col.length===7?col:'#dddddd',size:Math.max(3,Math.min(16,hh*.4)),ctx:x,seed:7});
 const N=40,f=i=>({x:12+(w-24)*i/N,y:hh/2+Math.sin(i/N*6.28)*hh*.22,p:Math.sin(i/N*3.14)*.9+.05});e.down(f(0));for(let i=1;i<=N;i++)e.move(f(i));e.up(f(N))}
function brushesPanel(){const kind=toolKind();closePop('studio');
 pop('brushes','Brushes',(b,e)=>{b.style.cssText='flex-direction:row;padding:0;gap:0;height:420px';const sets=h('div',{class:'bsets'}),list=h('div',{class:'blist'});
  const fill=()=>{sets.innerHTML='';for(const s of BSETS)sets.append(h('button',{class:s===bset?'on':'',onclick:()=>{bset=s;fill()}},s));list.innerHTML='';const bs=allBrushes().filter(x=>x.set===bset);
   if(!bs.length)list.append(h('div',{class:'hint',style:'padding:10px'},'No custom brushes yet. Open a brush in Brush Studio and press Duplicate.'));
   for(const br of bs){const c=mk(210,34);const it=h('div',{class:'bi'+(br.id===P.bsel[kind]?' on':''),onclick:()=>{if(P.bsel[kind]===br.id)studio(br.id);else{P.bsel[kind]=br.id;lsSet('takure.paint.bsel',P.bsel);fill()}}},h('span',{},br.name),c);list.append(it);brushPrev(c,br)}};
  b.append(sets,list);fill();e.querySelector('h3').insertBefore(h('button',{class:'bt sm',style:'margin-left:auto',onclick:()=>studio(P.bsel[kind])},'Studio'),e.querySelector('h3 .x'));e.querySelector('h3 .x').style.marginLeft='0'},{right:290,top:64,w:380});PH.brushes={}}
const SCHEMA=[['Stroke path',[['spacing','Spacing',.005,1.5,.005],['scatter','Scatter',0,3,.01],['count','Count',1,6,1]]],['Stabilization',[['sl','StreamLine',0,1,.01]]],['Taper',[['taperS','Start taper',0,10,.1],['tipS','Start tip size',0,1,.01],['taperE','End taper',0,10,.1],['tipE','End tip size',0,1,.01]]],
 ['Shape',[['shape','Shape',['round','square']],['hard','Hardness',0,1,.01],['round','Roundness',.05,1,.01],['angle','Angle',0,360,1],['rotMode','Follow stroke direction',1]]],['Grain',[['grain','Grain',['none','paper','canvas','noise','charcoal']],['gScale','Scale',.2,4,.05],['gDepth','Depth',0,1,.01],['gMove','Moving (not fixed to canvas)',1]]],
 ['Rendering',[['flow','Flow',.02,1,.01]]],['Dynamics',[['pS','Pressure to size',0,1,.01],['pO','Pressure to opacity',0,1,.01],['minS','Minimum size',0,1,.01],['jitS','Size jitter',0,1,.01],['jitO','Opacity jitter',0,1,.01]]],['Color dynamics',[['cjH','Hue jitter',0,.5,.005],['cjS','Saturation jitter',0,1,.01],['cjB','Brightness jitter',0,1,.01]]]];
let sgrp=0;
function studio(id){const kind=toolKind();let br=brushById(id);closePop('studio');
 const pv=mk(300,56);
 pop('studio','Brush Studio: '+br.name,(b,e)=>{const gs=h('div',{class:'tabs',style:'flex-wrap:wrap'}),bd=h('div',{style:'display:flex;flex-direction:column;gap:8px'});
  const edit=(k,v)=>{if(br.built){OVER[br.id]={...(OVER[br.id]||{}),[k]:v}}else{const c=CUST.find(x=>x.id===br.id);c[k]=v}br[k]=v;saveBrushes();brushPrev(pv,br);if(TC.size)TC.clear()};
  const fill=()=>{gs.innerHTML='';SCHEMA.forEach(([n],i)=>gs.append(h('button',{class:i===sgrp?'on':'',style:'flex:none;padding:6px 8px',onclick:()=>{sgrp=i;fill()}},n)));bd.innerHTML='';
   for(const f of SCHEMA[sgrp][1]){const[k,l,a,bb,st]=f;if(Array.isArray(a))bd.append(h('div',{class:'row'},h('label',{},l),h('select',{style:'flex:1',onchange:ev=>edit(k,ev.target.value)},a.map(o=>h('option',{value:o,selected:br[k]===o},o)))));else if(a===1&&bb===undefined)bd.append(h('label',{class:'row'},h('input',{type:'checkbox',checked:!!br[k],onchange:ev=>edit(k,ev.target.checked?1:0)}),l));else bd.append(slider(l,a,bb,st,br[k],v=>edit(k,v)))}};
  fill();const ft=h('div',{class:'row',style:'flex-wrap:wrap'},
   h('button',{class:'bt sm',onclick:()=>{const nb={...br,id:uid(),name:br.name+' copy',built:0};delete nb.set;CUST.push(nb);saveBrushes();P.bsel[kind]=nb.id;lsSet('takure.paint.bsel',P.bsel);bset='My brushes';studio(nb.id);brushesPanel()}},'Duplicate'),
   br.built?h('button',{class:'bt sm',onclick:()=>{delete OVER[br.id];saveBrushes();studio(br.id)}},'Reset'):h('button',{class:'bt sm',onclick:()=>{CUST=CUST.filter(x=>x.id!==br.id);saveBrushes();P.bsel[kind]='hb';closePop('studio');brushesPanel()}},'Delete'),
   h('button',{class:'bt sm',onclick:()=>dl(new Blob([JSON.stringify({tkpbrush:1,...br})],{type:'application/json'}),br.name+'.tkpbrush')},'Export'),
   h('button',{class:'bt sm',onclick:()=>pickFile('.tkpbrush,application/json',async f=>{try{const o=JSON.parse(await f.text());if(!o.tkpbrush)throw 0;delete o.tkpbrush;delete o.built;delete o.set;o.id=uid();CUST.push(o);saveBrushes();bset='My brushes';brushesPanel();note('Imported '+(o.name||'brush'))}catch(x){note('Not a Takure Paint brush file')}})},'Import'));
  b.append(pv,gs,bd,ft);brushPrev(pv,br)},{left:70,top:64,w:360})}
/* ---------- colour panel ---------- */
const PALS0=[{name:'Default',c:['#000000','#ffffff','#e63946','#f4a261','#e9c46a','#2a9d8f','#264653','#457b9d','#a8dadc','#8338ec','#ff006e','#8d99ae','#6b705c','#d4a373','#ffb4a2','#b5838d']},{name:'Skin tones',c:['#ffe0cf','#f9c9a7','#e8b08a','#d19a73','#b87d56','#9b6441','#7a4a2d','#5a3420','#3d2214']},{name:'Pastel',c:['#ffd6e0','#ffefb5','#d4f0c4','#c4e8f7','#d9d2f7','#ffcfa8','#f5c2e7','#bfe3d0']}];
let PALS=lsGet('takure.paint.pals',null)||PALS0.map(p=>({...p,c:[...p.c]}));let pal=0,ctab=lsGet('takure.paint.ctab','Disc');const savePals=()=>lsSet('takure.paint.pals',PALS);
function hueRing(c,R,r0){const x=cx(c),cxy=c.width/2;for(let a=0;a<360;a+=1){x.beginPath();x.arc(cxy,cxy,R,(a-90.8)*Math.PI/180,(a-89.2)*Math.PI/180);x.arc(cxy,cxy,r0,(a-89.2)*Math.PI/180,(a-90.8)*Math.PI/180,true);x.closePath();x.fillStyle=`hsl(${a},100%,50%)`;x.fill()}}
function colourPanel(){
 pop('colour','Colour',(b,e)=>{b.style.padding='0';b.style.gap='0';const tabs=h('div',{class:'tabs'}),body=h('div',{style:'padding:10px;display:flex;flex-direction:column;gap:8px;align-items:stretch'}),hist=h('div',{class:'hist'});
  const secondary=['Disc','Classic','Harmony','Value','Palettes'];
  const draw=()=>{tabs.innerHTML='';for(const t of secondary)tabs.append(h('button',{class:t===ctab?'on':'',onclick:()=>{ctab=t;lsSet('takure.paint.ctab',t);draw()}},t));
   /* dropper: one pick from the canvas (the magnifier ring shows above the pointer), then back to the tool in use; this panel stays open */
   tabs.append(h('button',{class:'dr'+(P.dropFrom?' on':''),title:'Pick a colour from the canvas (dropper)',html:ic('pick'),onclick:()=>{if(P.dropFrom){const t=P.dropFrom;P.dropFrom=null;setTool(t)}else{P.dropFrom=P.tool==='pick'?'brush':P.tool;setTool('pick')}draw()}}));body.innerHTML='';({Disc:cDisc,Classic:cClassic,Harmony:cHarm,Value:cValue,Palettes:cPal})[ctab](body);
   hist.innerHTML='';for(const c of P.colHist)hist.append(h('div',{class:'sw',style:'background:'+c,title:c,onclick:()=>setCol(c)}))};
  b.append(tabs,body,hist);draw();PH.colour={refresh:()=>{draw()}}},{right:10,top:64,w:270})}
const dragOn=(c,f)=>{c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);const r=()=>{const q=c.getBoundingClientRect();return[(e.clientX-q.left)*c.width/q.width,(e.clientY-q.top)*c.height/q.height]};let cur=e;const run=ev=>{const q=c.getBoundingClientRect();f((ev.clientX-q.left)*c.width/q.width,(ev.clientY-q.top)*c.height/q.height)};run(e);c.onpointermove=ev=>{if(c.hasPointerCapture(ev.pointerId))run(ev)};c.onpointerup=ev=>{colPush()}}};
function bar(body,label,get,set,grad){const c=h('canvas',{class:'cc',width:240,height:22,style:'width:100%;height:22px;border-radius:11px'});const dr=()=>{const x=cx(c);x.clearRect(0,0,240,22);const g=x.createLinearGradient(0,0,240,0);grad().forEach((s,i,a)=>g.addColorStop(i/(a.length-1),s));x.fillStyle=g;x.beginPath();x.roundRect(0,0,240,22,11);x.fill();const px=get()*(240-12)+6;x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(px,11,8,0,7);x.stroke();x.strokeStyle='#000';x.lineWidth=1;x.beginPath();x.arc(px,11,9.5,0,7);x.stroke()};dragOn(c,(px)=>{set(clamp((px-6)/(240-12),0,1));dr()});dr();body.append(c);return dr}
function cDisc(body){const W=240,c=h('canvas',{class:'cc',width:W,height:W,style:'width:240px;height:240px'}),R=W/2-2,r0=R-24,ri=r0-8;const dr=()=>{const x=cx(c);x.clearRect(0,0,W,W);hueRing(c,R,r0);
  const g=x.createRadialGradient(W/2,W/2,0,W/2,W/2,ri),v=P.col.b;g.addColorStop(0,rgbHex(...hsb2rgb(P.col.h,0,v)));g.addColorStop(1,rgbHex(...hsb2rgb(P.col.h,1,v)));x.fillStyle=g;x.beginPath();x.arc(W/2,W/2,ri,0,7);x.fill();
  const a=(P.col.h*360-90)*Math.PI/180,rr=(R+r0)/2;mark(x,W/2+Math.cos(a)*rr,W/2+Math.sin(a)*rr);const sa=(P.col.h*360-90)*Math.PI/180;mark(x,W/2+Math.cos(sa)*ri*P.col.s,W/2+Math.sin(sa)*ri*P.col.s)};
 let mode=0;c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);const q=c.getBoundingClientRect(),px=(e.clientX-q.left)*W/q.width-W/2,py=(e.clientY-q.top)*W/q.height-W/2;mode=Math.hypot(px,py)>ri+3?1:2;mv(e)};const mv=e=>{const q=c.getBoundingClientRect(),px=(e.clientX-q.left)*W/q.width-W/2,py=(e.clientY-q.top)*W/q.height-W/2;if(mode===1){P.col.h=((Math.atan2(py,px)*180/Math.PI+90)%360+360)%360/360}else P.col.s=clamp(Math.hypot(px,py)/ri,0,1);dr();refresh()};c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))mv(e)};c.onpointerup=()=>colPush();
 body.append(c);dr();bar(body,'B',()=>P.col.b,v=>{P.col.b=v;dr();refresh()},()=>[rgbHex(...hsb2rgb(P.col.h,P.col.s,0)),rgbHex(...hsb2rgb(P.col.h,P.col.s,1))])}
function mark(x,px,py){x.save();x.lineWidth=3;x.strokeStyle='#fff';x.beginPath();x.arc(px,py,8,0,7);x.stroke();x.lineWidth=1;x.strokeStyle='#000';x.beginPath();x.arc(px,py,9.5,0,7);x.stroke();x.restore()}
function cClassic(body){const W=240,H=170,c=h('canvas',{class:'cc',width:W,height:H,style:'width:240px;height:170px'});const dr=()=>{const x=cx(c);const g1=x.createLinearGradient(0,0,W,0);g1.addColorStop(0,'#fff');g1.addColorStop(1,rgbHex(...hsb2rgb(P.col.h,1,1)));x.fillStyle=g1;x.fillRect(0,0,W,H);const g2=x.createLinearGradient(0,0,0,H);g2.addColorStop(0,'#0000');g2.addColorStop(1,'#000');x.fillStyle=g2;x.fillRect(0,0,W,H);mark(x,P.col.s*W,(1-P.col.b)*H)};
 dragOn(c,(px,py)=>{P.col.s=clamp(px/W,0,1);P.col.b=clamp(1-py/H,0,1);dr();refresh()});body.append(c);dr();bar(body,'H',()=>P.col.h,v=>{P.col.h=v;dr();refresh()},()=>[0,1/6,2/6,3/6,4/6,5/6,1].map(h=>rgbHex(...hsb2rgb(h,1,1))))}
const SCHEMES={'Complementary':[0,.5],'Split complementary':[0,.4167,.5833],'Analogous':[-.0833,0,.0833],'Triad':[0,.3333,.6667],'Tetrad':[0,.25,.5,.75]};let scheme='Complementary';
function cHarm(body){const W=240,c=h('canvas',{class:'cc',width:W,height:W,style:'width:240px;height:240px'}),R=W/2-6;const dr=()=>{const x=cx(c);x.clearRect(0,0,W,W);const im=x.createImageData(W,W);for(let j=0;j<W;j++)for(let i=0;i<W;i++){const dx=i-W/2,dy=j-W/2,d=Math.hypot(dx,dy);if(d<=R){const[r,g,b]=hsb2rgb(((Math.atan2(dy,dx)*180/Math.PI+90)%360+360)%360/360,d/R,P.col.b),o=(j*W+i)*4;im.data[o]=r;im.data[o+1]=g;im.data[o+2]=b;im.data[o+3]=255}}x.putImageData(im,0,0);
  for(const o of SCHEMES[scheme]){const a=((P.col.h+o)*360-90)*Math.PI/180;mark(x,W/2+Math.cos(a)*R*P.col.s,W/2+Math.sin(a)*R*P.col.s)}};
 dragOn(c,(px,py)=>{const dx=px-W/2,dy=py-W/2;P.col.h=((Math.atan2(dy,dx)*180/Math.PI+90)%360+360)%360/360;P.col.s=clamp(Math.hypot(dx,dy)/R,0,1);dr();refresh();sw()});
 const sel=h('select',{onchange:e=>{scheme=e.target.value;dr();sw()}},Object.keys(SCHEMES).map(k=>h('option',{selected:k===scheme},k))),swr=h('div',{class:'sws'});const sw=()=>{swr.innerHTML='';for(const o of SCHEMES[scheme]){const col=rgbHex(...hsb2rgb(P.col.h+o,P.col.s,P.col.b));swr.append(h('div',{class:'sw',style:'background:'+col,onclick:()=>setCol(col,1)}))}};
 body.append(c,sel,swr);dr();sw();bar(body,'B',()=>P.col.b,v=>{P.col.b=v;dr();refresh();sw()},()=>[rgbHex(...hsb2rgb(P.col.h,P.col.s,0)),rgbHex(...hsb2rgb(P.col.h,P.col.s,1))])}
function cValue(body){const[r,g,bl]=hsb2rgb(P.col.h,P.col.s,P.col.b);const sl=(l,mx,v,f)=>slider(l,0,mx,1,Math.round(v),f,x=>Math.round(x),()=>colPush());
 const H=sl('Hue',360,P.col.h*360,v=>{P.col.h=v/360;refresh()}),Sa=sl('Saturation',100,P.col.s*100,v=>{P.col.s=v/100;refresh()}),B=sl('Brightness',100,P.col.b*100,v=>{P.col.b=v/100;refresh()});
 const rgbs=[['Red',r],['Green',g],['Blue',bl]].map(([l,v],i)=>sl(l,255,v,x=>{const a=hsb2rgb(P.col.h,P.col.s,P.col.b);a[i]=x;setCol(rgbHex(...a))}));
 const hx=h('input',{value:colHex(),maxlength:7,onchange:e=>{if(/^#?[0-9a-f]{6}$/i.test(e.target.value.trim())){setCol(e.target.value.trim().replace(/^#?/,'#'),1)}}});body.append(H,Sa,B,...rgbs,h('div',{class:'row'},h('label',{},'Hex'),hx))}
function cPal(body){const p=PALS[pal]||(pal=0,PALS[0]);body.append(h('div',{class:'row'},h('select',{style:'flex:1',onchange:e=>{pal=+e.target.value;cPalRe()}},PALS.map((q,i)=>h('option',{value:i,selected:i===pal},q.name))),h('button',{class:'bt sm',title:'New palette',onclick:async()=>{const n=await ask('Palette name','New palette');if(n){PALS.push({name:n,c:[]});pal=PALS.length-1;savePals();cPalRe()}}},'New'),h('button',{class:'bt sm',onclick:()=>menu(event.currentTarget,[['Rename',async()=>{const n=await ask('Palette name',p.name);if(n){p.name=n;savePals();cPalRe()}}],['From image…',()=>pickFile('image/*',async f=>{p.c=await paletteFrom(f);savePals();cPalRe()})],['Delete palette',()=>{if(PALS.length>1){PALS.splice(pal,1);pal=0;savePals();cPalRe()}}]])},'…')));
 const g=h('div',{class:'sws'});p.c.forEach((c,i)=>g.append(h('div',{class:'sw',style:'background:'+c,title:c+' (right click or long press to remove)',onclick:()=>setCol(c,1),oncontextmenu:e=>{e.preventDefault();p.c.splice(i,1);savePals();cPalRe()}})));g.append(h('div',{class:'sw',style:'display:flex;align-items:center;justify-content:center',title:'Add current colour',html:ic('plus'),onclick:()=>{p.c.push(colHex());savePals();cPalRe()}}));body.append(g,h('div',{class:'hint'},'Tap a swatch to use it. Right click a swatch to remove it.'))}
function cPalRe(){const b=$('#pop-colour .bd>div:nth-child(2)');if(b){b.innerHTML='';cPal(b)}}
async function paletteFrom(f){const bm=await createImageBitmap(f),c=mk(64,64),x=cx(c);x.drawImage(bm,0,0,64,64);const d=x.getImageData(0,0,64,64).data,px=[];for(let i=0;i<d.length;i+=4)if(d[i+3]>128)px.push([d[i],d[i+1],d[i+2]]);
 const cut=(a,n)=>{if(n===1||a.length<2){const s=[0,0,0];a.forEach(p=>{s[0]+=p[0];s[1]+=p[1];s[2]+=p[2]});return[rgbHex(...s.map(v=>Math.round(v/Math.max(1,a.length))))]}let best=0,bi=0;for(let k=0;k<3;k++){let mn=255,mx=0;a.forEach(p=>{mn=Math.min(mn,p[k]);mx=Math.max(mx,p[k])});if(mx-mn>best){best=mx-mn;bi=k}}a.sort((p,q)=>p[bi]-q[bi]);const m=a.length>>1;return[...cut(a.slice(0,m),n>>1),...cut(a.slice(m),n-(n>>1))]};return cut(px,16)}
/* sliding colour sampling used by the eyedropper */
function sampleAt(x,y){const d=P.doc;x=Math.floor(x);y=Math.floor(y);if(x<0||y<0||x>=d.w||y>=d.h)return null;let src;if(P.set.pickLayer){src=layerTarget()}else{src=mk(d.w,d.h);composeTo(cx(src),d,{exp:false})}const px=cx(src).getImageData(x,y,1,1).data;if(px[3]===0&&P.set.pickLayer)return null;if(!P.set.pickLayer&&px[3]===0)return null;return rgbHex(px[0],px[1],px[2])}
