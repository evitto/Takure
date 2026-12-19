'use strict';
/* Takure Paint, part 5: export (PNG, JPEG, PDF, PSD, .tkpaint) and import (images, .tkpaint, paste, drop). */
const te=new TextEncoder();
function flatCanvas(white){const d=P.doc,c=mk(d.w,d.h),x=cx(c);if(white||!d.bgOn){if(white){x.fillStyle='#fff';x.fillRect(0,0,d.w,d.h)}}const f=mk(d.w,d.h);composeTo(cx(f),d,{exp:true});x.drawImage(f,0,0);return c}
async function exportImg(kind){if(P.live)return note('Finish the current edit first');const d=P.doc;const png=kind==='png';const c=flatCanvas(!png);const b=await toBlob(c,png?'image/png':'image/jpeg',.93);dl(b,d.name+(png?'.png':'.jpg'));note('Exported '+(png?'PNG':'JPEG'))}
async function exportPDF(){if(P.live)return note('Finish the current edit first');const d=P.doc,jb=await toBlob(flatCanvas(true),'image/jpeg',.93),jpg=new Uint8Array(await jb.arrayBuffer());
 const parts=[],offs=[];let len=0;const add=x=>{const u=typeof x==='string'?te.encode(x):x;parts.push(u);len+=u.length};const obj=(n,s)=>{offs[n]=len;add(`${n} 0 obj\n${s}\nendobj\n`)};
 add('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');const W=d.w*.75,H=d.h*.75;
 obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W.toFixed(2)} ${H.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
 offs[4]=len;add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${d.w} /Height ${d.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpg.length} >>\nstream\n`);add(jpg);add('\nendstream\nendobj\n');
 const cs=`q ${W.toFixed(2)} 0 0 ${H.toFixed(2)} 0 0 cm /Im0 Do Q`;obj(5,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
 const xr=len;add('xref\n0 6\n0000000000 65535 f \n');for(let i=1;i<=5;i++)add(String(offs[i]).padStart(10,'0')+' 00000 n \n');add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF\n`);
 dl(new Blob(parts,{type:'application/pdf'}),d.name+'.pdf');note('Exported PDF')}
const PSDB={'source-over':'norm','multiply':'mul ','darken':'dark','color-burn':'idiv','lighten':'lite','screen':'scrn','color-dodge':'div ','lighter':'lddg','overlay':'over','soft-light':'sLit','hard-light':'hLit','difference':'diff','exclusion':'smud','hue':'hue ','saturation':'sat ','color':'colr','luminosity':'lum '};
async function exportPSD(){if(P.live)return note('Finish the current edit first');const d=P.doc,W=d.w,H=d.h;if(W*H*d.layers.length>260e6)return note('This artwork is too large to export as PSD. Use PNG or the Takure Paint file.');note('Building PSD…',1500);await sleep(30);
 const chunks=[];let size=0;const A=u=>{chunks.push(u);size+=u.length};const u16=v=>{const b=new Uint8Array(2);new DataView(b.buffer).setUint16(0,v&65535);return b},u32=v=>{const b=new Uint8Array(4);new DataView(b.buffer).setUint32(0,v>>>0);return b},i32=v=>{const b=new Uint8Array(4);new DataView(b.buffer).setInt32(0,v);return b};
 const layers=d.layers.filter(l=>!l.ref);const recs=[],datas=[];
 for(const l of layers){const img=layerImage(d,l,0),id=cx(img,{willReadFrequently:true}).getImageData(0,0,W,H).data,n=W*H,pl=[new Uint8Array(n),new Uint8Array(n),new Uint8Array(n),new Uint8Array(n)];for(let i=0;i<n;i++){pl[0][i]=id[i*4];pl[1][i]=id[i*4+1];pl[2][i]=id[i*4+2];pl[3][i]=id[i*4+3]}datas.push(pl);
  const nm=[...(l.name||'Layer')].map(ch=>ch.charCodeAt(0)<128?ch:'?').join('').slice(0,60),nb=te.encode(nm),pad=(4-((nb.length+1)%4))%4;const name=new Uint8Array(1+nb.length+pad);name[0]=nb.length;name.set(nb,1);
  const extra=[u32(0),u32(0),name],elen=extra.reduce((a,b)=>a+b.length,0),r=[i32(0),i32(0),i32(H),i32(W),u16(4)];for(const cid of[0,1,2,65535]){r.push(u16(cid),u32(2+n))}
  r.push(te.encode('8BIM'),te.encode(PSDB[l.blend]||'norm'),Uint8Array.of(Math.round(l.op*255),l.clip?1:0,l.vis?0:2,0),u32(elen),...extra);recs.push(r)}
 let linfo=2;for(const r of recs)linfo+=r.reduce((a,b)=>a+b.length,0);for(const pl of datas)linfo+=4*(2+W*H);const lpad=linfo%2;
 A(te.encode('8BPS'));A(u16(1));A(new Uint8Array(6));A(u16(4));A(u32(H));A(u32(W));A(u16(8));A(u16(3));A(u32(0));A(u32(0));
 A(u32(4+linfo+lpad+4));A(u32(linfo+lpad));A(u16(-layers.length));for(const r of recs)for(const b of r)A(b);
 for(const pl of datas)for(const p of pl){A(u16(0));A(p)}if(lpad)A(new Uint8Array(1));A(u32(0));
 const f=mk(W,H);composeTo(cx(f),d,{exp:true});const fd=cx(f,{willReadFrequently:true}).getImageData(0,0,W,H).data,n=W*H;A(u16(0));for(let c=0;c<4;c++){const p=new Uint8Array(n);for(let i=0;i<n;i++)p[i]=fd[i*4+c];A(p)}
 dl(new Blob(chunks,{type:'image/vnd.adobe.photoshop'}),d.name+'.psd');note('Exported PSD with '+layers.length+' layers (masks are baked in)')}
async function exportTkp(){if(P.live)return note('Finish the current edit first');await saveNow();const r=await serialize(P.doc);dl(await tkpBlob(r),P.doc.name+'.tkpaint');note('Exported Takure Paint file')}
async function tkpBlob(r){const blobs=[];let off=0;const ref=b=>{if(!b)return null;const o=[off,b.size];blobs.push(b);off+=b.size;return o};const meta={...r,thumb:null,layers:r.layers.map(l=>({...l,png:ref(l.png),mask:ref(l.mask)})),sels:r.sels.map(s=>({name:s.name,blob:ref(s.blob)}))};
 const j=te.encode(JSON.stringify(meta)),head=new Uint8Array(12);head.set(te.encode('TKPAINT1'));new DataView(head.buffer).setUint32(8,j.length);return new Blob([head,j,...blobs],{type:'application/x-takure-paint'})}
async function tkpRead(file){const buf=await file.arrayBuffer(),dv=new DataView(buf);if(new TextDecoder().decode(buf.slice(0,8))!=='TKPAINT1')throw new Error('Not a Takure Paint file');const n=dv.getUint32(8),m=JSON.parse(new TextDecoder().decode(buf.slice(12,12+n))),base=12+n;const bl=o=>o?new Blob([buf.slice(base+o[0],base+o[0]+o[1])],{type:'image/png'}):null;
 m.layers=m.layers.map(l=>({...l,png:bl(l.png),mask:bl(l.mask)}));m.sels=m.sels.map(s=>({name:s.name,blob:bl(s.blob)}));return m}
async function importFile(f){try{if(/\.tkpaint$/i.test(f.name)){const m=await tkpRead(f);m.id=uid();m.mod=Date.now();const d=await hydrate(m);P.doc=d;P.out=mk(d.w,d.h);P.octx=cx(P.out);P.scr={};m.thumb=await thumb(d);P.doc=null;await DB.put(m);gallery();note('Imported '+m.name);return}
  const bm=await createImageBitmap(f);let w=bm.width,h2=bm.height;const s=Math.min(1,8192/Math.max(w,h2));w=Math.round(w*s);h2=Math.round(h2*s);const d=makeDoc({name:f.name.replace(/\.[^.]+$/,''),w,h:h2,bg:'#ffffff'});d.bgOn=false;cx(d.layers[0].cv).drawImage(bm,0,0,w,h2);d.layers[0].name='Image';openDoc(d)}catch(e){note('Could not import: '+(e&&e.message||e),4000)}}
async function insertImage(f){if(!P.doc)return;try{const bm=await createImageBitmap(f),d=P.doc,s=Math.min(1,d.w/bm.width,d.h/bm.height),w=bm.width*s,h2=bm.height*s,c=mk(d.w,d.h);cx(c).drawImage(bm,(d.w-w)/2,(d.h-h2)/2,w,h2);if(addLayer('Image',c))setTool('xf')}catch(e){note('Could not read that image',3000)}}
async function pasteSystem(){try{const items=await navigator.clipboard.read();for(const it of items){const t=it.types.find(x=>x.startsWith('image/'));if(t){insertImage(await it.getType(t));return}}note('The clipboard has no image')}catch(e){note('The browser did not allow reading the clipboard. Use Ctrl+V instead.',3500)}}
async function copyCanvas(){try{const b=await toBlob(flatCanvas(false));await navigator.clipboard.write([new ClipboardItem({'image/png':b})]);note('Canvas copied')}catch(e){note('Could not copy to the clipboard in this browser',3000)}}
document.addEventListener('paste',e=>{if(!P.doc||$('#ws').hidden)return;const el=document.activeElement;if(el&&/INPUT|TEXTAREA/.test(el.tagName))return;const it=[...(e.clipboardData?e.clipboardData.items:[])].find(i=>i.type.startsWith('image/'));if(it){e.preventDefault();insertImage(it.getAsFile())}});
addEventListener('dragover',e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files'))e.preventDefault()});
addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];if(!f)return;e.preventDefault();if(P.doc&&!$('#ws').hidden)insertImage(f);else importFile(f)});
