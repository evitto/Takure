'use strict';
/* Takure Paint, part 3: selection, transform, ColorDrop fill, eyedropper, drawing guides, QuickShape, text, reference, canvas tools, Actions menu.
   Specified from Procreate's feature list. No code is shared with the other Takure apps. */
const bbn=(label,icon,fn,on,title)=>h('button',{class:'bb'+(on?' on':''),title:title||label,onclick:fn},icon?h('span',{html:ic(icon)}):'',label);
const sepn=()=>h('div',{class:'sep'});
function rebar(){const t=T[P.tool],b=$('#bar');b.innerHTML='';if(t&&t.bar){t.bar(b);b.hidden=false}else b.hidden=true}
function mergeTop(n){const es=P.hist.splice(P.hist.length-n,n);P.hist.push({sz:es.reduce((a,e)=>a+(e.sz||0),0),u(){for(let i=es.length-1;i>=0;i--)es[i].u()},r(){for(const e of es)e.r()}});P.hi=P.hist.length}
function bboxOf(c,thr=0){const w=c.width,hh=c.height,d=cx(c).getImageData(0,0,w,hh).data;let x0=w,y0=hh,x1=-1,y1=-1;for(let y=0;y<hh;y++){const o=y*w*4;let any=false;for(let x=0;x<w;x++)if(d[o+x*4+3]>thr){if(x<x0)x0=x;if(x>x1)x1=x;any=true}if(any){if(y<y0)y0=y;y1=y}}return x1<0?null:{x:x0,y:y0,w:x1-x0+1,h:y1-y0+1}}
/* ---------- selection ---------- */
P.selMode='free';P.selOp='new';
function selSet(mask){const old=P.sel?P.sel.cv:null,set=m=>{P.sel=m?{cv:m,ver:(P.sel?P.sel.ver:0)+1}:null;inval();if(P.tool==='sel')rebar()};hpush({sz:P.doc.w*P.doc.h*2,u(){set(old)},r(){set(mask)}});set(mask)}
function selCombine(nm,op){const d=P.doc;let res;if(op==='new'||!P.sel)res=nm;else{res=copyOf(P.sel.cv);const x=cx(res);if(op==='add')x.drawImage(nm,0,0);else{x.globalCompositeOperation='destination-out';x.drawImage(nm,0,0)}}selSet(res)}
const selClear=()=>{if(P.sel)selSet(null)};
function selAll(){const c=mk(P.doc.w,P.doc.h),x=cx(c);x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);selSet(c)}
function selFromLayer(){const l=actL(),c=copyOf(l.cv);selSet(c);setTool('sel')}
function selInvert(){if(!P.sel)return selAll();const c=mk(P.doc.w,P.doc.h),x=cx(c);x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation='destination-out';x.drawImage(P.sel.cv,0,0);selSet(c)}
function drawSel(c){const s=P.sel;if(!s)return;if(s.ovv!==s.ver){const d=P.doc,o=mk(d.w,d.h),x=cx(o),t=mk(14,14),tx=cx(t);tx.fillStyle='#3d6df2';tx.globalAlpha=.55;tx.beginPath();tx.moveTo(0,14);tx.lineTo(14,0);tx.lineTo(14,5);tx.lineTo(5,14);tx.closePath();tx.fill();tx.beginPath();tx.moveTo(0,5);tx.lineTo(5,0);tx.lineTo(0,0);tx.fill();tx.globalAlpha=1;
  x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,0,d.w,d.h);x.fillStyle=x.createPattern(t,'repeat');x.fillRect(0,0,d.w,d.h);x.globalCompositeOperation='destination-out';x.drawImage(s.cv,0,0);s.ov=o;s.ovv=s.ver}
 c.drawImage(s.ov,0,0)}
function floodMask(id,x,y,thr){const w=id.width,hh=id.height,d=id.data;x|=0;y|=0;if(x<0||y<0||x>=w||y>=hh)return null;const o=(y*w+x)*4,r0=d[o],g0=d[o+1],b0=d[o+2],a0=d[o+3],lim=thr*255,vis=new Uint8Array(w*hh);
 const ok=i=>{const q=i*4;return Math.abs(d[q]-r0)<=lim&&Math.abs(d[q+1]-g0)<=lim&&Math.abs(d[q+2]-b0)<=lim&&Math.abs(d[q+3]-a0)<=lim};const st=[x,y];
 while(st.length){const yy=st.pop(),xx=st.pop();let xl=xx;while(xl>=0&&!vis[yy*w+xl]&&ok(yy*w+xl))xl--;xl++;let up=false,dn=false;
  for(let xi=xl;xi<w&&!vis[yy*w+xi]&&ok(yy*w+xi);xi++){vis[yy*w+xi]=1;if(yy>0){const k=(yy-1)*w+xi,can=!vis[k]&&ok(k);if(can&&!up){st.push(xi,yy-1);up=true}else if(!can)up=false}if(yy<hh-1){const k=(yy+1)*w+xi,can=!vis[k]&&ok(k);if(can&&!dn){st.push(xi,yy+1);dn=true}else if(!can)dn=false}}}
 const c=mk(w,hh),im=cx(c).createImageData(w,hh);for(let i=0;i<vis.length;i++)if(vis[i]){im.data[i*4]=im.data[i*4+1]=im.data[i*4+2]=255;im.data[i*4+3]=255}cx(c).putImageData(im,0,0);return c}
function grow(m,px){if(px<=0)return m;const o=mk(m.width,m.height),x=cx(o);for(let r=1;r<=px;r++)for(let a=0;a<16;a++)x.drawImage(m,Math.round(Math.cos(a*Math.PI/8)*r),Math.round(Math.sin(a*Math.PI/8)*r));x.drawImage(m,0,0);return o}
T.sel={cursor:'crosshair',pts:null,prev:null,
 enter(){this.pts=null},
 bar(b){const M=[['auto','Automatic','wand'],['free','Freehand'],['rect','Rectangle'],['ellipse','Ellipse']];
  for(const[m,l]of M)b.append(bbn(l,null,()=>{P.selMode=m;rebar()},P.selMode===m));b.append(sepn(),bbn('Add',null,()=>{P.selOp=P.selOp==='add'?'new':'add';rebar()},P.selOp==='add'),bbn('Remove',null,()=>{P.selOp=P.selOp==='sub'?'new':'sub';rebar()},P.selOp==='sub'),sepn(),
  bbn('Invert',null,selInvert),bbn('Copy & paste',null,()=>{copySel(false);pasteClip(true)}),bbn('Feather',null,featherDialog),bbn('Save & load',null,selStore),bbn('Colour fill',null,()=>fillLayerCol()),bbn('Clear',null,()=>{selClear()}))},
 down(p){const mo=p.shift?'add':p.alt?'sub':P.selOp,d=P.doc;this.op=mo;this.st=p;if(P.selMode==='auto'){const l=actL();this.id=cx(l.cv).getImageData(0,0,d.w,d.h);this.thr=.12;this.sx=p.sx;this.prev=floodMask(this.id,p.x,p.y,this.thr);inval();return}this.pts=[{x:p.x,y:p.y}];this.cur=p;inval()},
 move(p){if(P.selMode==='auto'){this.thr=clamp((p.sx-this.st.sx)/320+.12,0,1);this.prev=floodMask(this.id,this.st.x,this.st.y,this.thr);P.ovn=1;P.need=1;return}this.cur=p;if(P.selMode==='free')this.pts.push({x:p.x,y:p.y});P.ovn=1},
 up(p){const d=P.doc;let m=null;if(P.selMode==='auto'){m=this.prev;this.prev=null;this.id=null}else{const a=this.st,c=mk(d.w,d.h),x=cx(c);x.fillStyle='#fff';x.beginPath();
   if(P.selMode==='free'){const q=this.pts;if(q.length<3){this.pts=null;if(this.op==='new')selClear();return}x.moveTo(q[0].x,q[0].y);for(const t of q)x.lineTo(t.x,t.y);x.closePath()}
   else{let x0=a.x,y0=a.y,x1=p.x,y1=p.y;if(p.ctrl){x0=2*a.x-p.x;y0=2*a.y-p.y}if(Math.abs(x1-x0)<2&&Math.abs(y1-y0)<2){this.pts=null;if(this.op==='new')selClear();return}if(P.selMode==='rect')x.rect(x0,y0,x1-x0,y1-y0);else x.ellipse((x0+x1)/2,(y0+y1)/2,Math.abs(x1-x0)/2,Math.abs(y1-y0)/2,0,0,7)}
   x.fill();m=c}this.pts=null;if(m)selCombine(m,this.op);inval()},
 cancel(){this.pts=null;this.prev=null},esc(){selClear()},
 over(c){const z=1/P.view.z;c.save();c.lineWidth=1.5*z;c.setLineDash([6*z,5*z]);c.strokeStyle='#fff';
  if(this.prev){c.globalAlpha=.5;c.drawImage(this.prev,0,0);c.globalAlpha=1}
  if(this.pts&&this.st){c.beginPath();if(P.selMode==='free'){this.pts.forEach((q,i)=>i?c.lineTo(q.x,q.y):c.moveTo(q.x,q.y));c.closePath()}else if(this.cur){const a=this.st,p=this.cur;if(P.selMode==='rect')c.rect(a.x,a.y,p.x-a.x,p.y-a.y);else c.ellipse((a.x+p.x)/2,(a.y+p.y)/2,Math.abs(p.x-a.x)/2,Math.abs(p.y-a.y)/2,0,0,7)}c.stroke();c.strokeStyle='#000';c.lineDashOffset=6*z;c.stroke()}c.restore()}};
function featherDialog(){if(!P.sel)return note('Make a selection first');const src=P.sel.cv;let px=8;const r=slider('Feather (px)',0,100,1,px,v=>px=v,v=>Math.round(v));dialog('Feather selection',[r],[{t:'Cancel'},{t:'Apply',pri:1,cb:()=>{if(px>0)selSet(blurCv(src,px));}}])}
function selStore(){const d=P.doc;const body=h('div',{style:'display:flex;flex-direction:column;gap:6px'});const fill=()=>{body.innerHTML='';if(!d.sels.length)body.append(h('div',{class:'hint'},'No saved selections yet.'));d.sels.forEach((s,i)=>body.append(h('div',{class:'row'},h('button',{class:'bt sm',style:'flex:1',onclick:()=>{selSet(copyOf(s.cv));closeD()}},'Load: '+s.name),h('button',{class:'bt sm',onclick:()=>{d.sels.splice(i,1);changed();fill()}},'Delete'))))};
 const closeD=dialog('Saved selections',[body],[{t:'Close'},{t:'Save current selection',pri:1,cb:()=>{if(!P.sel){note('Make a selection first');return false}d.sels.push({name:'Selection '+(d.sels.length+1),cv:copyOf(P.sel.cv),blob:null});changed();note('Selection saved')}}]);fill()}
function selectedPixels(c){if(!P.sel)return c;const o=copyOf(c),x=cx(o);x.globalCompositeOperation='destination-in';x.drawImage(P.sel.cv,0,0);return o}
function clipToSel(){}
function copySel(cut){const l=actL(),c=selectedPixels(copyOf(l.cv));P.clipb=c;note(cut?'Cut':'Copied');if(cut)clearLayer()}
function pasteClip(quiet){if(!P.clipb)return note('Nothing to paste');addLayer(quiet?'From selection':'Pasted',P.clipb)}
function fillLayerCol(){const l=actL();pixOp((x,t)=>{const c=mk(t.width,t.height),q=cx(c);q.fillStyle=colHex();q.fillRect(0,0,c.width,c.height);if(P.sel){q.globalCompositeOperation='destination-in';q.drawImage(P.sel.cv,0,0)}x.save();x.globalCompositeOperation=l.lock&&!P.editMask?'source-atop':'source-over';x.drawImage(c,0,0);x.restore()})}
/* ---------- ColorDrop fill ---------- */
P.fillThr=.1;P.fillGrow=1;
function fillAt(x,y){const d=P.doc,l=actL(),src=d.layers.find(q=>q.ref&&q.vis)||l;const id=cx(src.cv).getImageData(0,0,d.w,d.h);let m=floodMask(id,x,y,P.fillThr);if(!m)return;m=grow(m,P.fillGrow);
 const col=mk(d.w,d.h),q=cx(col);q.fillStyle=colHex();q.fillRect(0,0,d.w,d.h);q.globalCompositeOperation='destination-in';q.drawImage(m,0,0);if(P.sel){q.drawImage(P.sel.cv,0,0)}
 if(P.sel){q.globalCompositeOperation='source-over';const s=selectedPixels(col);q.clearRect(0,0,d.w,d.h);q.drawImage(s,0,0)}
 pixOp((tx,t)=>{tx.save();tx.globalCompositeOperation=l.lock&&!P.editMask?'source-atop':'source-over';tx.drawImage(col,0,0);tx.restore()});colPush()}
T.fill={cursor:'crosshair',bar(b){b.append(h('label',{},'Threshold',h('input',{type:'range',min:0,max:.9,step:.01,value:P.fillThr,oninput:e=>P.fillThr=+e.target.value})),h('label',{},'Grow',h('input',{type:'range',min:0,max:6,step:1,value:P.fillGrow,oninput:e=>P.fillGrow=+e.target.value})),h('span',{class:'hint',style:'padding:0 8px'},'Tap to fill. Drag the colour circle onto the canvas to ColorDrop.'))},
 down(p){this.p=p},up(p){fillAt(p.x,p.y)}};
function initColorDrop(){const b=$('#bCol');if(!b)return;let st=null,ghost=null,moved=false;
 b.addEventListener('pointerdown',e=>{st={x:e.clientX,y:e.clientY};moved=false;b.setPointerCapture(e.pointerId)});
 b.addEventListener('pointermove',e=>{if(!st)return;if(Math.hypot(e.clientX-st.x,e.clientY-st.y)>10&&!ghost){moved=true;ghost=h('div',{style:'position:fixed;z-index:99;width:30px;height:30px;border-radius:50%;pointer-events:none;border:2px solid #fff;box-shadow:0 2px 8px #0008;background:'+colHex()});document.body.append(ghost)}if(ghost){ghost.style.left=e.clientX-15+'px';ghost.style.top=e.clientY-15+'px'}});
 const end=e=>{if(!st)return;if(ghost){ghost.remove();ghost=null;const R=ov.getBoundingClientRect();if(e.clientX>=R.left&&e.clientX<=R.right&&e.clientY>=R.top&&e.clientY<=R.bottom&&e.type==='pointerup'){const[x,y]=s2d(e.clientX-R.left,e.clientY-R.top);fillAt(x,y)}}st=null};
 b.addEventListener('pointerup',end);b.addEventListener('pointercancel',end);b.addEventListener('click',e=>{if(moved){e.stopImmediatePropagation();e.preventDefault();moved=false}},true)}
/* ---------- eyedropper ---------- */
T.pick={cursor:'crosshair',v:null,
 down(p){this.go(p)},move(p){this.go(p)},up(p){const c=sampleAt(p.x,p.y);if(c)setCol(c,1);this.v=null;P.ovn=1;if(P.dropFrom){const t=P.dropFrom;P.dropFrom=null;setTool(t);PH.colour&&PH.colour.refresh()}},cancel(){this.v=null},
 go(p){const c=sampleAt(p.x,p.y);this.v={sx:p.sx,sy:p.sy,c:c||colHex()};if(c)setCol(c);P.ovn=1},
 overScreen(c){const v=this.v;if(!v)return;c.save();const cy=v.sy-50;c.lineWidth=14;c.strokeStyle=v.c;c.beginPath();c.arc(v.sx,cy,34,0,7);c.stroke();c.lineWidth=2;c.strokeStyle='#fff';c.beginPath();c.arc(v.sx,cy,41.5,0,7);c.stroke();c.strokeStyle='#000a';c.beginPath();c.arc(v.sx,cy,26.5,0,7);c.stroke();c.restore()}};
/* ---------- transform ---------- */
function triDraw(x,img,s0,s1,s2,d0,d1,d2){const det=(s1.x-s0.x)*(s2.y-s0.y)-(s2.x-s0.x)*(s1.y-s0.y);if(Math.abs(det)<1e-9)return;
 const a=((d1.x-d0.x)*(s2.y-s0.y)-(d2.x-d0.x)*(s1.y-s0.y))/det,b=((d1.y-d0.y)*(s2.y-s0.y)-(d2.y-d0.y)*(s1.y-s0.y))/det,c=((d2.x-d0.x)*(s1.x-s0.x)-(d1.x-d0.x)*(s2.x-s0.x))/det,dd=((d2.y-d0.y)*(s1.x-s0.x)-(d1.y-d0.y)*(s2.x-s0.x))/det,e=d0.x-a*s0.x-c*s0.y,f=d0.y-b*s0.x-dd*s0.y;
 const cxm=(d0.x+d1.x+d2.x)/3,cym=(d0.y+d1.y+d2.y)/3,ex=p=>({x:p.x+Math.sign(p.x-cxm)*.6,y:p.y+Math.sign(p.y-cym)*.6});const A=ex(d0),B=ex(d1),C=ex(d2);
 x.save();x.beginPath();x.moveTo(A.x,A.y);x.lineTo(B.x,B.y);x.lineTo(C.x,C.y);x.closePath();x.clip();x.transform(a,b,c,dd,e,f);x.drawImage(img,0,0);x.restore()}
function isPara(q){return Math.hypot(q[0].x+q[2].x-q[1].x-q[3].x,q[0].y+q[2].y-q[1].y-q[3].y)<.01}
function drawQuad(x,img,q,interp){const w=img.width,hh=img.height;x.imageSmoothingEnabled=interp!=='nearest';x.imageSmoothingQuality=interp==='bicubic'?'high':'low';
 if(isPara(q)){x.save();x.transform((q[1].x-q[0].x)/w,(q[1].y-q[0].y)/w,(q[3].x-q[0].x)/hh,(q[3].y-q[0].y)/hh,q[0].x,q[0].y);x.drawImage(img,0,0);x.restore();return}
 const N=14,pt=(u,v)=>({x:(1-v)*((1-u)*q[0].x+u*q[1].x)+v*((1-u)*q[3].x+u*q[2].x),y:(1-v)*((1-u)*q[0].y+u*q[1].y)+v*((1-u)*q[3].y+u*q[2].y)});
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,v0=j/N,v1=(j+1)/N,S=(u,v)=>({x:u*w,y:v*hh});
  triDraw(x,img,S(u0,v0),S(u1,v0),S(u0,v1),pt(u0,v0),pt(u1,v0),pt(u0,v1));triDraw(x,img,S(u1,v0),S(u1,v1),S(u0,v1),pt(u1,v0),pt(u1,v1),pt(u0,v1))}}
const cen=q=>({x:(q[0].x+q[1].x+q[2].x+q[3].x)/4,y:(q[0].y+q[1].y+q[2].y+q[3].y)/4});
function startXf(){const d=P.doc,l=actL();if(P.editMask){note('Transform works on layer pixels');return false}if(!l.vis){note('The layer is hidden');return false}
 const rect=P.sel?bboxOf(P.sel.cv):bboxOf(l.cv);if(!rect){note(P.sel?'The selection is empty':'Nothing to transform on this layer');return false}
 const fl=mk(rect.w,rect.h),fx=cx(fl);fx.drawImage(l.cv,-rect.x,-rect.y);let selFl=null;if(P.sel){fx.globalCompositeOperation='destination-in';fx.drawImage(P.sel.cv,-rect.x,-rect.y);selFl=mk(rect.w,rect.h);cx(selFl).drawImage(P.sel.cv,-rect.x,-rect.y)}
 const q=[{x:rect.x,y:rect.y},{x:rect.x+rect.w,y:rect.y},{x:rect.x+rect.w,y:rect.y+rect.h},{x:rect.x,y:rect.y+rect.h}];
 const xf=P.xf={rect,fl,selFl,q,q0:q.map(p=>({...p})),mode:P.xfMode||'free',interp:P.xfInterp||'bilinear',snap:P.xfSnap!==false,before:copyOf(l.cv),layer:l,sel0:P.sel?P.sel.cv:null,changed:false,lines:[]};
 P.live={layer:l,onMask:false,direct:false,apply(x){x.save();x.globalCompositeOperation='destination-out';if(xf.sel0)x.drawImage(xf.sel0,0,0);else x.fillRect(0,0,d.w,d.h);x.globalCompositeOperation='source-over';x.globalAlpha=1;drawQuad(x,xf.fl,xf.q,xf.interp);x.restore()}};return true}
function commitXf(){const xf=P.xf;if(!xf)return;P.xf=null;const l=xf.layer;if(!xf.changed){P.live=null;inval();return}
 const t=l.cv,x=cx(t);const lv=P.live;lv.apply(x);P.live=null;hpx(t,xf.before);let n=1;
 if(xf.selFl){const m=mk(P.doc.w,P.doc.h);drawQuad(cx(m),xf.selFl,xf.q,xf.interp);selSet(m);n=2}if(n===2)mergeTop(2);
 if(l.txt){l.txt=null}changed();inval();refresh()}
function cancelXf(){if(!P.xf)return;P.xf=null;P.live=null;inval();rebar()}
const xfProps=(p)=>{};
T.xf={cursor:'default',
 enter(){if(!P.xf&&!startXf()){setTimeout(()=>setTool('brush'),0)}},leave(){commitXf()},esc(){cancelXf();setTool('brush')},enter2(){commitXf();setTool('brush')},undo(){cancelXf();setTool('brush')},
 bar(b){const xf=P.xf;if(!xf)return;const mo=[['free','Freeform'],['uniform','Uniform'],['distort','Distort']];for(const[m,l]of mo)b.append(bbn(l,null,()=>{xf.mode=P.xfMode=m;rebar()},xf.mode===m));
  b.append(sepn(),bbn('Snapping',null,()=>{xf.snap=P.xfSnap=!xf.snap;rebar()},xf.snap),h('label',{},'Interpolation',h('select',{onchange:e=>{xf.interp=P.xfInterp=e.target.value;inval()}},['nearest','bilinear','bicubic'].map(v=>h('option',{value:v,selected:xf.interp===v},v)))),sepn(),
  bbn('Flip H','flipH',()=>{const q=xf.q;xf.q=[q[1],q[0],q[3],q[2]];xf.changed=true;inval()}),bbn('Flip V','flipV',()=>{const q=xf.q;xf.q=[q[3],q[2],q[1],q[0]];xf.changed=true;inval()}),bbn('Rotate 45°',null,()=>rotQ(xf,Math.PI/4)),bbn('Fit to screen',null,()=>fitXf(xf)),bbn('Reset',null,()=>{xf.q=xf.q0.map(p=>({...p}));xf.changed=false;inval()}),sepn(),bbn('Done','check',()=>{commitXf();setTool('brush')}),bbn('Cancel','close',()=>{cancelXf();setTool('brush')}))},
 handles(){const xf=P.xf,q=xf.q.map(p=>d2s(p.x,p.y)),H=[];q.forEach((p,i)=>H.push({k:'c',i,x:p[0],y:p[1]}));for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];H.push({k:'e',i,x:(a[0]+b[0])/2,y:(a[1]+b[1])/2})}
  const c=q.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]),tm=H.find(h2=>h2.k==='e'&&h2.i===0),dx=tm.x-c[0],dy=tm.y-c[1],dl=Math.hypot(dx,dy)||1;H.push({k:'r',x:tm.x+dx/dl*38,y:tm.y+dy/dl*38});return H},
 down(p){const xf=P.xf;if(!xf)return;const hs=this.handles(),R=p.type==='touch'?26:14;let hit=hs.filter(q=>Math.hypot(q.x-p.sx,q.y-p.sy)<R).sort((a,b)=>Math.hypot(a.x-p.sx,a.y-p.sy)-Math.hypot(b.x-p.sx,b.y-p.sy))[0];
  const inside=pip(p,xf.q);this.dr={hit:hit||(inside?{k:'m'}:null),p0:{x:p.x,y:p.y},q0:xf.q.map(q=>({...q})),shift:p.shift};if(!this.dr.hit)this.dr=null},
 move(p){const xf=P.xf,dr=this.dr;if(!xf||!dr)return;const hit=dr.hit,q0=dr.q0,dx=p.x-dr.p0.x,dy=p.y-dr.p0.y;xf.changed=true;xf.lines=[];
  if(hit.k==='m'){let ox=dx,oy=dy;if(xf.snap){const bx=q0.map(q=>q.x+ox),by=q0.map(q=>q.y+oy),tol=8/P.view.z,W=P.doc.w,H=P.doc.h,mx=(Math.min(...bx)+Math.max(...bx))/2,my=(Math.min(...by)+Math.max(...by))/2;
    for(const[v,tg,ax]of[[mx,W/2,'x'],[Math.min(...bx),0,'x'],[Math.max(...bx),W,'x'],[my,H/2,'y'],[Math.min(...by),0,'y'],[Math.max(...by),H,'y']]){if(Math.abs(v-tg)<tol){if(ax==='x'){ox+=tg-v;xf.lines.push(['x',tg])}else{oy+=tg-v;xf.lines.push(['y',tg])}}}}
   xf.q=q0.map(q=>({x:q.x+ox,y:q.y+oy}))}
  else if(hit.k==='r'){const c=cen(q0),a0=Math.atan2(dr.p0.y-c.y,dr.p0.x-c.x);let da=Math.atan2(p.y-c.y,p.x-c.x)-a0;if(xf.snap||p.shift){const step=Math.PI/12,sn=Math.round(da/step)*step;if(p.shift||Math.abs(sn-da)<.06)da=sn}xf.q=q0.map(q=>rotP(q,c,da))}
  else if(xf.mode==='distort'){const i=hit.i;xf.q=q0.map(q=>({...q}));if(hit.k==='c'){xf.q[i]={x:q0[i].x+dx,y:q0[i].y+dy}}else{const j=(i+1)%4;xf.q[i]={x:q0[i].x+dx,y:q0[i].y+dy};xf.q[j]={x:q0[j].x+dx,y:q0[j].y+dy}}}
  else{const e1=norm(sub(q0[1],q0[0])),e2=norm(sub(q0[3],q0[0]));if(hit.k==='c'){const A=q0[(hit.i+2)%4],C=q0[hit.i],pt={x:q0[hit.i].x+dx,y:q0[hit.i].y+dy};let sx,sy;
    if(xf.mode==='uniform'||p.shift){const dv=sub(C,A),s=dot(sub(pt,A),dv)/dot(dv,dv);sx=sy=s}else{sx=dot(sub(pt,A),e1)/(dot(sub(C,A),e1)||1);sy=dot(sub(pt,A),e2)/(dot(sub(C,A),e2)||1)}
    xf.q=q0.map(c=>{const r=sub(c,A);return{x:A.x+e1.x*dot(r,e1)*sx+e2.x*dot(r,e2)*sy,y:A.y+e1.y*dot(r,e1)*sx+e2.y*dot(r,e2)*sy}})}
   else{const i=hit.i,a=q0[i],b=q0[(i+1)%4],mv={x:(a.x+b.x)/2,y:(a.y+b.y)/2},oa=q0[(i+2)%4],ob=q0[(i+3)%4],an={x:(oa.x+ob.x)/2,y:(oa.y+ob.y)/2},ax=(i%2===0)?e2:e1,pt={x:mv.x+dx,y:mv.y+dy},s=dot(sub(pt,an),ax)/(dot(sub(mv,an),ax)||1);xf.q=q0.map(c=>{const r=dot(sub(c,an),ax);return{x:c.x+ax.x*r*(s-1),y:c.y+ax.y*r*(s-1)}})}}
  inval()},
 up(){this.dr=null;P.xf&&(P.xf.lines=[]);inval()},
 over(c){const xf=P.xf;if(!xf)return;const z=1/P.view.z;c.save();c.strokeStyle='#4aa3ff';c.lineWidth=1*z;for(const[a,v]of xf.lines){c.beginPath();if(a==='x'){c.moveTo(v,0);c.lineTo(v,P.doc.h)}else{c.moveTo(0,v);c.lineTo(P.doc.w,v)}c.stroke()}c.restore()},
 overScreen(c){const xf=P.xf;if(!xf)return;const q=xf.q.map(p=>d2s(p.x,p.y));c.save();c.lineWidth=1.5;c.strokeStyle='#fff';c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.stroke();c.strokeStyle='#3d6df2';c.setLineDash([5,4]);c.stroke();c.setLineDash([]);
  const hs=this.handles(),r=hs.find(q=>q.k==='r'),e0=hs.find(q=>q.k==='e'&&q.i===0);c.strokeStyle='#fff';c.beginPath();c.moveTo(e0.x,e0.y);c.lineTo(r.x,r.y);c.stroke();
  for(const q of hs){c.fillStyle=q.k==='r'?'#3d6df2':'#fff';c.strokeStyle='#3d6df2';c.lineWidth=1.5;c.beginPath();if(q.k==='c'||q.k==='r')c.arc(q.x,q.y,q.k==='r'?7:6,0,7);else c.rect(q.x-4,q.y-4,8,8);c.fill();c.stroke()}c.restore()}};
const sub=(a,b)=>({x:a.x-b.x,y:a.y-b.y}),dot=(a,b)=>a.x*b.x+a.y*b.y,norm=a=>{const l=Math.hypot(a.x,a.y)||1;return{x:a.x/l,y:a.y/l}};
const rotP=(q,c,a)=>{const co=Math.cos(a),s=Math.sin(a),dx=q.x-c.x,dy=q.y-c.y;return{x:c.x+dx*co-dy*s,y:c.y+dx*s+dy*co}};
function pip(p,q){let ins=false;for(let i=0,j=3;i<4;j=i++){if((q[i].y>p.y)!==(q[j].y>p.y)&&p.x<(q[j].x-q[i].x)*(p.y-q[i].y)/(q[j].y-q[i].y)+q[i].x)ins=!ins}return ins}
function rotQ(xf,a){const c=cen(xf.q);xf.q=xf.q.map(q=>rotP(q,c,a));xf.changed=true;inval()}
function fitXf(xf){const d=P.doc,xs=xf.q.map(q=>q.x),ys=xf.q.map(q=>q.y),w=Math.max(...xs)-Math.min(...xs),hh=Math.max(...ys)-Math.min(...ys),s=Math.min(d.w/w,d.h/hh),c=cen(xf.q);xf.q=xf.q.map(q=>({x:d.w/2+(q.x-c.x)*s,y:d.h/2+(q.y-c.y)*s}));xf.changed=true;inval()}
/* ---------- drawing guides, symmetry, Drawing Assist ---------- */
function guideDef(d){return{type:'grid',on:false,size:64,thick:1,op:.4,col:'#4aa3ff',assist:true,sym:'vert',segs:6,ax:d.w/2,ay:d.h/2,vx:d.w/2,vy:d.h*.35}}
function drawGuide(c){const g=P.doc.guide;if(!g||!g.on)return;const d=P.doc,z=1/P.view.z;c.save();c.beginPath();c.rect(0,0,d.w,d.h);c.clip();c.strokeStyle=g.col;c.globalAlpha=g.op;c.lineWidth=Math.max(g.thick,0)*z*1.5;c.beginPath();
 const W=d.w,H=d.h,s=Math.max(4,g.size);
 if(g.type==='grid'){for(let x=0;x<=W;x+=s){c.moveTo(x,0);c.lineTo(x,H)}for(let y=0;y<=H;y+=s){c.moveTo(0,y);c.lineTo(W,y)}}
 else if(g.type==='iso'){for(let x=0;x<=W;x+=s){c.moveTo(x,0);c.lineTo(x,H)}const t=Math.tan(Math.PI/6),dy=s/Math.cos(Math.PI/6)*.5*2;for(let k=-W*t;k<=H+W*t;k+=s*1.1547){c.moveTo(0,k);c.lineTo(W,k+W*t);c.moveTo(0,k+W*t);c.lineTo(W,k)}}
 else if(g.type==='persp'){const n=Math.max(8,Math.round(360/(Math.max(2,s/4))));const R=Math.hypot(W,H)*3;for(let i=0;i<n;i++){const a=i/n*6.2832;c.moveTo(g.vx,g.vy);c.lineTo(g.vx+Math.cos(a)*R,g.vy+Math.sin(a)*R)}}
 else{const m=g.sym;if(m==='vert'||m==='quad'){c.moveTo(g.ax,0);c.lineTo(g.ax,H)}if(m==='horz'||m==='quad'){c.moveTo(0,g.ay);c.lineTo(W,g.ay)}if(m==='radial'){const n=Math.max(2,g.segs),R=Math.hypot(W,H)*2;for(let i=0;i<n;i++){const a=i/n*6.2832;c.moveTo(g.ax,g.ay);c.lineTo(g.ax+Math.cos(a)*R,g.ay+Math.sin(a)*R)}}}
 c.stroke();c.restore();
 if(P.guideEdit){const hp=g.type==='persp'?[g.vx,g.vy]:g.type==='sym'?[g.ax,g.ay]:null;if(hp){c.save();c.fillStyle='#fff';c.strokeStyle=g.col;c.lineWidth=2*z;c.beginPath();c.arc(hp[0],hp[1],9*z,0,7);c.fill();c.stroke();c.restore()}}}
function symList(x,y,a){const g=P.doc.guide,m=g.sym,out=[{x,y,a}];const mx=(x,a)=>({x:2*g.ax-x,y,a:Math.PI-a}),my=()=>({x,y:2*g.ay-y,a:-a});
 if(m==='vert')out.push({x:2*g.ax-x,y,a:Math.PI-a});else if(m==='horz')out.push({x,y:2*g.ay-y,a:-a});else if(m==='quad'){out.push({x:2*g.ax-x,y,a:Math.PI-a},{x,y:2*g.ay-y,a:-a},{x:2*g.ax-x,y:2*g.ay-y,a:a+Math.PI})}
 else if(m==='radial'){const n=Math.max(2,g.segs|0);for(let i=1;i<n;i++){const t=i/n*6.2832,co=Math.cos(t),s=Math.sin(t),dx=x-g.ax,dy=y-g.ay;out.push({x:g.ax+dx*co-dy*s,y:g.ay+dx*s+dy*co,a:a+t})}}return out}
function assistPt(s,p){const g=P.doc.guide;if(!g||!g.on||!g.assist||g.type==='sym')return p;let dirs;if(g.type==='grid')dirs=[0,90];else if(g.type==='iso')dirs=[90,30,150];else{const a=Math.atan2(s.y-g.vy,s.x-g.vx)*180/Math.PI;dirs=[a]}
 const ang=Math.atan2(p.y-s.y,p.x-s.x)*180/Math.PI,len=Math.hypot(p.x-s.x,p.y-s.y);let best=null,bd=1e9;for(const d of dirs)for(const dd of[d,d+180]){let df=Math.abs(((ang-dd+540)%360)-180);if(df<bd){bd=df;best=dd}}const r=best*Math.PI/180;
 const proj=(p.x-s.x)*Math.cos(r)+(p.y-s.y)*Math.sin(r);return{x:s.x+Math.cos(r)*proj,y:s.y+Math.sin(r)*proj}}
T._guide={down(p){const g=P.doc.guide,h2=g.type==='persp'?[g.vx,g.vy]:[g.ax,g.ay];this.k=g.type==='persp'?'v':'a';this.off=[p.x-h2[0],p.y-h2[1]]},move(p){const g=P.doc.guide;if(this.k==='v'){g.vx=p.x-this.off[0];g.vy=p.y-this.off[1]}else{g.ax=p.x-this.off[0];g.ay=p.y-this.off[1]}inval()},up(){changed()},cancel(){}};
function guideDown(p){const g=P.doc.guide;if(!g.on||!(g.type==='persp'||g.type==='sym'))return false;const h2=g.type==='persp'?[g.vx,g.vy]:[g.ax,g.ay],s=d2s(h2[0],h2[1]);if(Math.hypot(s[0]-p.sx,s[1]-p.sy)>24)return false;T._guide.down(p);return true}
function guidePanel(){const g=P.doc.guide;P.guideEdit=true;
 pop('guide','Drawing guide',(b)=>{const build=()=>{b.innerHTML='';
  b.append(h('label',{class:'row'},h('input',{type:'checkbox',checked:g.on,onchange:e=>{g.on=e.target.checked;changed();inval()}}),'Drawing guide on'),
  h('div',{class:'row'},h('label',{},'Type'),h('select',{style:'flex:1',onchange:e=>{g.type=e.target.value;changed();inval();build()}},[['grid','2D grid'],['iso','Isometric'],['persp','Perspective (1 point)'],['sym','Symmetry']].map(([v,n])=>h('option',{value:v,selected:g.type===v},n)))));
  if(g.type==='sym')b.append(h('div',{class:'row'},h('label',{},'Mode'),h('select',{style:'flex:1',onchange:e=>{g.sym=e.target.value;changed();inval();build()}},[['vert','Vertical'],['horz','Horizontal'],['quad','Quadrant'],['radial','Radial']].map(([v,n])=>h('option',{value:v,selected:g.sym===v},n)))),g.sym==='radial'?slider('Segments',2,16,1,g.segs,v=>{g.segs=v;changed();inval()},v=>v):'',h('div',{class:'hint'},'Drag the white dot to move the centre. Symmetry paints on every side as you draw.'));
  else b.append(slider('Grid size',8,300,1,g.size,v=>{g.size=v;changed();inval()},v=>v+' px'));
  b.append(slider('Line thickness',0.5,6,.5,g.thick,v=>{g.thick=v;changed();inval()}),slider('Opacity',.05,1,.05,g.op,v=>{g.op=v;changed();inval()},v=>Math.round(v*100)+'%'),h('div',{class:'row'},h('label',{},'Colour'),h('input',{type:'color',value:g.col,oninput:e=>{g.col=e.target.value;changed();inval()}})),
  h('label',{class:'row'},h('input',{type:'checkbox',checked:g.assist,onchange:e=>{g.assist=e.target.checked;changed()}}),'Drawing Assist'),h('div',{class:'hint'},g.type==='sym'?'Drawing Assist mirrors your strokes live.':'Drawing Assist snaps strokes to the guide lines: each stroke becomes a straight line along the nearest guide direction.'))};build()},{left:70,top:64,w:300});PH.guide={close(){P.guideEdit=false;inval()}}}
/* ---------- QuickShape ---------- */
function dpSimplify(pts,eps){if(pts.length<3)return pts;const a=pts[0],b=pts[pts.length-1];let mx=0,mi=0;const dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy)||1;for(let i=1;i<pts.length-1;i++){const d=Math.abs(dy*pts[i].x-dx*pts[i].y+b.x*a.y-b.y*a.x)/L;if(d>mx){mx=d;mi=i}}
 if(mx>eps){const l=dpSimplify(pts.slice(0,mi+1),eps),r=dpSimplify(pts.slice(mi),eps);return[...l.slice(0,-1),...r]}return[a,b]}
function quickShape(raw){const n=raw.length;if(n<5)return null;let len=0;for(let i=1;i<n;i++)len+=Math.hypot(raw[i].x-raw[i-1].x,raw[i].y-raw[i-1].y);const a=raw[0],b=raw[n-1],chord=Math.hypot(b.x-a.x,b.y-a.y);if(len<12)return null;
 const xs=raw.map(p=>p.x),ys=raw.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),diag=Math.hypot(x1-x0,y1-y0);
 if(chord>len*.88){let mx=0;const dx=b.x-a.x,dy=b.y-a.y;for(const p of raw)mx=Math.max(mx,Math.abs(dy*p.x-dx*p.y+b.x*a.y-b.y*a.x)/(chord||1));if(mx<chord*.07)return{type:'line',a:{...a},b:{...b},name:'Line'};return null}
 if(chord<len*.3){const cxm=(x0+x1)/2,cym=(y0+y1)/2,rx=(x1-x0)/2||1,ry=(y1-y0)/2||1;let err=0;for(const p of raw)err+=Math.abs(Math.hypot((p.x-cxm)/rx,(p.y-cym)/ry)-1);err/=n;
  if(err<.12){const circ=Math.abs(rx-ry)/Math.max(rx,ry)<.12;const r=(rx+ry)/2;return{type:'ellipse',c:{x:cxm,y:cym},rx:circ?r:rx,ry:circ?r:ry,name:circ?'Circle':'Ellipse'}}
  let poly=dpSimplify([...raw,raw[0]],diag*.06);if(poly.length>=4&&poly.length<=9){poly=poly.slice(0,-1);const nm=poly.length===3?'Triangle':poly.length===4?'Quadrilateral':'Polygon';if(poly.length===4){const bw=x1-x0,bh=y1-y0;let off=0;for(const p of poly)off+=Math.min(Math.abs(p.x-x0),Math.abs(p.x-x1))+Math.min(Math.abs(p.y-y0),Math.abs(p.y-y1));if(off<diag*.18)return{type:'poly',pts:[{x:x0,y:y0},{x:x1,y:y0},{x:x1,y:y1},{x:x0,y:y1}],name:'Rectangle'}}return{type:'poly',pts:poly.map(p=>({x:p.x,y:p.y})),name:nm}}}
 return null}
function qsPoints(s){if(s.type==='line')return[s.a,s.b];if(s.type==='ellipse'){const o=[];for(let i=0;i<=72;i++){const t=i/72*6.2832;o.push({x:s.c.x+Math.cos(t)*s.rx,y:s.c.y+Math.sin(t)*s.ry})}return o}return[...s.pts,s.pts[0]]}
function qsMove(s,p){if(s.type==='line'){let b={x:p.x,y:p.y};if(p.shift){const a=s.a,an=Math.round(Math.atan2(b.y-a.y,b.x-a.x)/(Math.PI/12))*Math.PI/12,l=Math.hypot(b.x-a.x,b.y-a.y);b={x:a.x+Math.cos(an)*l,y:a.y+Math.sin(an)*l}}return{...s,b}}return s}
/* ---------- text ---------- */
const FONTS=['Arial','Helvetica','Georgia','Times New Roman','Courier New','Verdana','Trebuchet MS','Impact','Comic Sans MS','sans-serif','serif','monospace','cursive','fantasy'];
function renderText(l){const t=l.txt,d=P.doc,x=cx(l.cv);x.clearRect(0,0,d.w,d.h);x.save();x.fillStyle=t.col;x.textBaseline='top';x.font=`${t.i?'italic ':''}${t.b?'bold ':''}${t.s}px ${t.f}`;const lines=t.t.split('\n'),lh=t.s*1.25;
 lines.forEach((ln,i)=>{let wid=0;const ws=[...ln].map(ch=>{const w=x.measureText(ch).width+t.ls;wid+=w;return w});wid-=ws.length?t.ls:0;let px=t.x;if(t.al==='center')px=t.x-wid/2;else if(t.al==='right')px=t.x-wid;
  if(!t.ls)x.fillText(ln,px,t.y+i*lh);else{let cxp=px;[...ln].forEach((ch,k)=>{x.fillText(ch,cxp,t.y+i*lh);cxp+=ws[k]})}});x.restore();l.dirty=true}
function textDialog(l){const d=P.doc,edit=!!l,t=edit?{...l.txt}:{t:'Text',f:'Arial',s:Math.round(d.h/12),b:0,i:0,al:'left',ls:0,x:d.w/2,y:d.h/2-d.h/24,col:colHex()};
 const ta=h('textarea',{rows:3,style:'width:100%'});ta.value=t.t;const f=h('select',{},FONTS.map(n=>h('option',{selected:n===t.f,style:'font-family:'+n},n))),s=h('input',{type:'number',value:t.s,min:4,max:2000,style:'width:80px'}),bo=h('input',{type:'checkbox',checked:!!t.b}),it=h('input',{type:'checkbox',checked:!!t.i}),al=h('select',{},['left','center','right'].map(n=>h('option',{selected:n===t.al},n))),ls=h('input',{type:'number',value:t.ls,style:'width:80px'}),co=h('input',{type:'color',value:t.col});
 const go=()=>{const n={t:ta.value||' ',f:f.value,s:+s.value||40,b:bo.checked?1:0,i:it.checked?1:0,al:al.value,ls:+ls.value||0,x:t.x,y:t.y,col:co.value};
  if(edit){const b0=copyOf(l.cv);sOp(()=>{l.txt=n;renderText(l)});hpx(l.cv,b0);mergeTop(2)}else{const nl=addLayer('Text');if(!nl)return;nl.txt=n;const b0=copyOf(nl.cv);renderText(nl);hpx(nl.cv,b0);mergeTop(2);changed();inval();refresh()}};
 dialog(edit?'Edit text':'Add text',[ta,h('div',{class:'row'},h('label',{},'Font'),f),h('div',{class:'row'},h('label',{},'Size (px)'),s,h('label',{style:'width:auto'},'Bold'),bo,h('label',{style:'width:auto'},'Italic'),it),h('div',{class:'row'},h('label',{},'Align'),al,h('label',{style:'width:auto'},'Kerning'),ls),h('div',{class:'row'},h('label',{},'Colour'),co),h('div',{class:'hint'},'The text stays editable until you paint on or transform the layer.')],[{t:'Cancel'},{t:edit?'Apply':'Add',pri:1,cb:go}])}
/* ---------- reference companion ---------- */
function refWindow(){if($('#refw')){$('#refw').remove();clearInterval(P.refT);return}const w=h('div',{class:'ref',id:'refw',style:'left:80px;top:140px;width:260px;height:220px'}),c=h('canvas',{width:260,height:190});let mode=P.refImg?'image':'canvas';
 const hd=h('div',{class:'hd'},h('span',{style:'flex:1;color:var(--a)'},'Reference'),h('button',{class:'bt sm',onclick:()=>{mode=mode==='canvas'?'image':'canvas';if(mode==='image'&&!P.refImg)pickFile('image/*',async f=>{P.refImg=await createImageBitmap(f);mode='image';dr()});else dr()}},'Canvas / image'),h('button',{class:'bt sm',onclick:()=>pickFile('image/*',async f=>{P.refImg=await createImageBitmap(f);mode='image';dr()})},'Open…'),h('button',{class:'bt sm',html:ic('close'),onclick:()=>{w.remove();clearInterval(P.refT)}}));
 const dr=()=>{const x=cx(c),W=c.width,H=c.height;x.fillStyle='#888';x.fillRect(0,0,W,H);const src=mode==='image'&&P.refImg?P.refImg:P.out;if(!src)return;const sw=src.width,sh=src.height,s=Math.min(W/sw,H/sh);x.imageSmoothingQuality='high';x.drawImage(src,(W-sw*s)/2,(H-sh*s)/2,sw*s,sh*s);c._m={s,ox:(W-sw*s)/2,oy:(H-sh*s)/2,src}};
 c.onpointerdown=e=>{const q=c.getBoundingClientRect(),px=(e.clientX-q.left)*c.width/q.width,py=(e.clientY-q.top)*c.height/q.height,m=c._m;if(!m)return;const x=(px-m.ox)/m.s,y=(py-m.oy)/m.s;const t=mk(1,1),tx=cx(t,{willReadFrequently:true});tx.drawImage(m.src,x,y,1,1,0,0,1,1);const d=tx.getImageData(0,0,1,1).data;if(d[3])setCol(rgbHex(d[0],d[1],d[2]),1)};
 const rz=h('div',{class:'rz'});w.append(hd,c,rz);$('#ws').append(w);
 hd.onpointerdown=e=>{if(e.target.closest('button'))return;hd.setPointerCapture(e.pointerId);const o=[e.clientX-w.offsetLeft,e.clientY-w.offsetTop];hd.onpointermove=ev=>{w.style.left=ev.clientX-o[0]+'px';w.style.top=ev.clientY-o[1]+'px'}};
 rz.onpointerdown=e=>{e.stopPropagation();rz.setPointerCapture(e.pointerId);const o=[e.clientX-w.offsetWidth,e.clientY-w.offsetHeight];rz.onpointermove=ev=>{const W=Math.max(140,ev.clientX-o[0]),H=Math.max(110,ev.clientY-o[1]);w.style.width=W+'px';w.style.height=H+'px';c.width=W;c.height=H-30;dr()}};
 dr();P.refT=setInterval(()=>{if(mode==='canvas')dr()},700)}
/* ---------- canvas tools ---------- */
function cropDialog(){const d=P.doc;let anchor=4;const W=h('input',{type:'number',value:d.w,min:16,max:8192}),H=h('input',{type:'number',value:d.h,min:16,max:8192}),lock=h('input',{type:'checkbox',checked:true}),rs=h('input',{type:'checkbox',checked:false}),ar=d.w/d.h;
 W.oninput=()=>{if(lock.checked)H.value=Math.round(W.value/ar)};H.oninput=()=>{if(lock.checked)W.value=Math.round(H.value*ar)};
 const grid=h('div',{style:'display:grid;grid-template-columns:repeat(3,28px);gap:3px'},[0,1,2,3,4,5,6,7,8].map(i=>h('button',{class:'bt sm'+(i===4?' pri':''),style:'padding:0;height:28px',onclick:e=>{anchor=i;$$('button',grid).forEach((b,k)=>b.classList.toggle('pri',k===i))}})));
 dialog('Crop and resize canvas',[h('div',{class:'gr'},h('div',{class:'row'},h('label',{style:'width:auto'},'Width'),W),h('div',{class:'row'},h('label',{style:'width:auto'},'Height'),H)),h('label',{class:'row'},lock,'Lock aspect ratio'),h('label',{class:'row'},rs,'Resample (scale the artwork to the new size)'),h('div',{class:'row'},h('label',{},'Anchor'),grid),h('div',{class:'hint'},'Without resampling the canvas is cropped or extended around the anchor.')],
 [{t:'Cancel'},{t:'Apply',pri:1,cb:()=>{const nw=clamp(+W.value|0,16,8192),nh=clamp(+H.value|0,16,8192);if(nw*nh>67e6&&!confirm('This is a very large canvas. Continue?'))return false;resizeCanvas(nw,nh,anchor,rs.checked)}}])}
function resizeCanvas(nw,nh,anchor,resample){const d=P.doc;if(P.live)return;const old={w:d.w,h:d.h,L:d.layers.map(l=>({l,cv:l.cv,m:l.mask})),sels:d.sels.map(s=>s.cv)};const ax=(anchor%3)/2,ay=Math.floor(anchor/3)/2;
 const mapC=c=>{if(!c)return null;const o=mk(nw,nh),x=cx(o);if(resample){x.imageSmoothingQuality='high';x.drawImage(c,0,0,nw,nh)}else x.drawImage(c,Math.round((nw-c.width)*ax),Math.round((nh-c.height)*ay));return o};
 const nl=d.layers.map(l=>({l,cv:mapC(l.cv),m:mapC(l.mask)})),ns=d.sels.map(s=>mapC(s.cv));const nsel=P.sel?mapC(P.sel.cv):null,osel=P.sel;
 const apply=(w,hh,L,sels,sel)=>{d.w=w;d.h=hh;for(const q of L){q.l.cv=q.cv;q.l.mask=q.m;q.l.dirty=true;q.l.mdirty=true;q.l.blob=null;q.l.mblob=null}d.sels.forEach((s,i)=>{s.cv=sels[i];s.blob=null});P.sel=sel?{cv:sel,ver:(P.sel?P.sel.ver:0)+1}:null;P.out=mk(w,hh);P.octx=cx(P.out);P.scr={};P.sb=null;d.guide.ax=Math.min(d.guide.ax,w);d.guide.ay=Math.min(d.guide.ay,hh);changed();fit();inval();refresh()};
 hpush({sz:(old.w*old.h+nw*nh)*4*d.layers.length,u(){apply(old.w,old.h,old.L,old.sels,osel&&osel.cv)},r(){apply(nw,nh,nl,ns,nsel)}});apply(nw,nh,nl,ns,nsel);note('Canvas is now '+nw+' x '+nh)}
function flipCanvas(hz){const d=P.doc,go=()=>{for(const l of d.layers){for(const c of[l.cv,l.mask]){if(!c)continue;const q=copyOf(c),x=cx(c);x.save();x.clearRect(0,0,c.width,c.height);hz?x.setTransform(-1,0,0,1,c.width,0):x.setTransform(1,0,0,-1,0,c.height);x.drawImage(q,0,0);x.restore()}l.dirty=true;l.mdirty=true}changed();inval()};go();hpush({sz:0,u:go,r:go})}
function infoDialog(){const d=P.doc;dialog('Canvas information',[h('div',{},`Size: ${d.w} x ${d.h} px (${(d.w*d.h/1e6).toFixed(1)} megapixels)`),h('div',{},`Layers: ${d.layers.length} of ${maxLayers(d)} that fit in memory`),h('div',{},`Undo steps kept: ${P.hist.length}`),h('div',{},`Saved selections: ${d.sels.length}`),h('div',{class:'hint'},'Layer count falls as the canvas grows because every layer holds a full-size bitmap in memory.')])}
/* ---------- Actions menu ---------- */
let atab='Add';
function actionsMenu(){if($('#pop-actions'))return closePop('actions');const r=$('#bAct').getBoundingClientRect();
 pop('actions',null,(b,e)=>{b.style.cssText='padding:0;gap:0';const tabs=h('div',{class:'tabs'}),body=h('div',{style:'padding:6px;display:flex;flex-direction:column;overflow:auto'});
  const li=(t,f,on,right)=>h('button',{class:'li'+(on?' on':''),onclick:()=>{f(!on);}},t,right?h('span',{class:'r'},right):on?h('span',{class:'r',html:ic('check')}):'');
  const draw=()=>{tabs.innerHTML='';for(const t of['Add','Canvas','Share','Prefs'])tabs.append(h('button',{class:t===atab?'on':'',onclick:()=>{atab=t;draw()}},t));body.innerHTML='';const g=P.doc.guide;const close=f=>()=>{closePop('actions');f()};
   const add=(...a)=>body.append(...a);
   if(atab==='Add'){add(li('Insert a file…',close(()=>pickFile('image/*',insertImage))),li('Insert from clipboard',close(pasteSystem)),li('Add text',close(()=>textDialog())),li('Copy canvas',close(copyCanvas)),li('Paste',close(()=>pasteClip())))}
   if(atab==='Canvas'){add(li('Crop and resize…',close(cropDialog)),li('Flip canvas horizontal',close(()=>flipCanvas(1))),li('Flip canvas vertical',close(()=>flipCanvas(0))),li('Drawing guide',()=>{g.on=!g.on;changed();inval();draw()},g.on),li('Edit drawing guide…',close(()=>{g.on=true;changed();inval();guidePanel()})),li('Reference…',close(refWindow)),li('Fit to screen',close(fit)),li('Canvas information',close(infoDialog)))}
   if(atab==='Share'){add(li('Share as PNG (transparent)',close(()=>exportImg('png'))),li('Share as JPEG',close(()=>exportImg('jpg'))),li('Share as PDF',close(exportPDF)),li('Share as PSD (layers)',close(exportPSD)),li('Share as Takure Paint file',close(exportTkp)))}
   if(atab==='Prefs'){const S2=P.set,tg=k=>on=>{S2[k]=on;saveSet();draw();inval()};
    add(li('Light interface',on=>{TKTheme.set({preset:on?'light':'dark'});draw()},S2.theme==='light'),li('Right-hand interface',tg('rh'),S2.rh),li('Draw with finger',tg('finger'),S2.finger),li('Multi-touch gestures (pinch, two-finger tap = undo, three = redo)',tg('gestures'),S2.gestures),li('Brush cursor ring',tg('ring'),S2.ring),li('QuickShape (hold at the end of a stroke)',tg('qs'),S2.qs),li('Eyedropper samples the active layer only',tg('pickLayer'),S2.pickLayer),
    h('div',{class:'row',style:'padding:6px 10px'},h('label',{style:'width:auto'},'Pressure'),h('select',{style:'flex:1',onchange:e=>{S2.curve=+e.target.value;saveSet()}},[['Soft',.6],['Default',1],['Firm',1.6]].map(([n,v])=>h('option',{value:v,selected:S2.curve===v},n)))),slider('QuickShape hold',200,1500,50,S2.qsMs,v=>{S2.qsMs=v;saveSet()},v=>v+' ms'))}};
  b.append(tabs,body);draw()},{left:Math.max(8,r.left-4),top:r.bottom+6,w:340})}
function adjustMenu(){if($('#pop-adjust'))return closePop('adjust');const r=$('#bAdj').getBoundingClientRect();
 pop('adjust',null,b=>{b.style.cssText='padding:6px;gap:0';for(const n of FXLIST)b.append(h('button',{class:'li',onclick:()=>{closePop('adjust');fxOpen(n)}},n));},{left:Math.max(8,r.left-4),top:r.bottom+6,w:240})}
