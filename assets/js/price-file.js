(()=>{
const base='/assets/reader/';
const ui={
nl:'Prijs uit bijlage|Lokaal gelezen · controleer product, aantal en maten in mm. Kist of krat? Geef de goederenmaat. Alleen standaarduitvoering.|Aantal|Bereken richtprijs|Maten aanvullen of corrigeren|Richtprijs excl. btw, opties en vervoer|Laden…|Kist|Krat|Blokpallet|Balkpallet|Glasbok|Conceptmail met bijlage|Sluiten',
en:'Price from file|Read locally · verify type, quantity and mm. For cases and crates enter goods dimensions. Standard build only.|Quantity|Estimate|Complete or correct dimensions|Estimate excl. VAT, options and freight|Reading…|Case|Crate|Block pallet|Stringer pallet|Glass rack|Draft with file|Close',
fr:'Prix sur fichier|Lecture locale · vérifiez modèle, quantité et mm. Caisses : dimensions du contenu. Modèle standard.|Quantité|Estimer|Vérifiez les dimensions|Estimation hors TVA, options et transport|Lecture…|Caisse|Caisse ajourée|Palette à plots|Palette à chevrons|Chevalet|Brouillon avec fichier|Fermer',
de:'Preis aus Datei|Lokal gelesen · Typ, Menge und mm prüfen. Kisten nach Warenmaß. Standardmodell.|Anzahl|Schätzen|Maße prüfen|Schätzung ohne MwSt., Extras und Versand|Lesen…|Kiste|Verschlag|Klotzpalette|Balkenpalette|Glasgestell|Entwurf mit Datei|Schließen',
es:'Precio desde archivo|Lectura local · compruebe modelo, cantidad y mm. Cajas según la mercancía. Versión estándar.|Cantidad|Calcular|Revise las medidas|Estimación sin IVA, extras ni transporte|Leyendo…|Caja|Jaula|Palé de tacos|Palé de vigas|Caballete|Borrador con archivo|Cerrar',
zh:'从附件估价|本地读取，请核对型号、数量和毫米尺寸。木箱请填写货物尺寸。仅标准款。|数量|估价|请检查尺寸|估价不含税、选项及运费|读取中…|木箱|板条箱|墩式托盘|梁式托盘|玻璃架|带附件的草稿|关闭',
ar:'تقدير من ملف|قراءة محلية. تحقق من النوع والعدد والمقاسات بالملم. للصناديق أدخل أبعاد البضاعة. طراز عادي.|العدد|احسب|تحقق من الأبعاد|تقدير دون ضريبة أو إضافات أو نقل|قراءة…|صندوق|صندوق مفتوح|منصة كتل|منصة عوارض|حامل زجاج|مسودة مع الملف|إغلاق',
nb:'Pris fra fil|Lest lokalt · sjekk type, antall og mm. Kasser etter varemål. Standardmodell.|Antall|Beregn|Kontroller mål|Anslag uten mva., tillegg og frakt|Leser…|Kasse|Sprinkelkasse|Klosspall|Bjelkepall|Glassbukk|Utkast med fil|Lukk',
fi:'Hinta tiedostosta|Luetaan paikallisesti. Tarkista tyyppi, määrä ja mm. Laatikoille tavaran mitat. Vakiomalli.|Määrä|Laske|Tarkista mitat|Arvio ilman alv:tä, lisäosia ja kuljetusta|Luetaan…|Laatikko|Häkki|Palikkalava|Palkkilava|Lasipukki|Luonnos liitteellä|Sulje'};
const labels=()=> (ui[document.documentElement.lang.split('-')[0]]||ui.nl).split('|');
function load(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})}
async function ocr(canvas){
 if(!window.Tesseract)await load(base+'tesseract.min.js');
 const w=await Tesseract.createWorker('eng',1,{workerPath:location.origin+base+'worker.min.js',corePath:location.origin+base+'tesseract-core-lstm.wasm.js',langPath:location.origin+base.slice(0,-1),workerBlobURL:false,cacheMethod:'none'});
 try{return (await w.recognize(canvas)).data.text}finally{await w.terminate()}
}
async function readFile(file){
 if(/\.pdf$/i.test(file.name)){
 const lib=await import(base+'pdf.min.mjs');
 lib.GlobalWorkerOptions.workerSrc=base+'pdf.worker.min.mjs';
 const pdf=await lib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,maxImageSize:16000000,useSystemFonts:true}).promise;
 try{
 let text='';
 for(let i=1;i<=Math.min(5,pdf.numPages);i++){
 const page=await pdf.getPage(i);
 let line=(await page.getTextContent()).items.map(item=>item.str).join(' ');
 if(i===1&&!/\d{3}\s*[x×]/i.test(line)){
 const canvas=document.createElement('canvas'),v=page.getViewport({scale:1}),viewport=page.getViewport({scale:Math.min(3,2400/Math.max(v.width,v.height))});
 canvas.width=viewport.width;canvas.height=viewport.height;
 await page.render({canvasContext:canvas.getContext('2d'),viewport}).promise;
 line+=' '+await ocr(canvas)
 }
 text+=line+'\n'
 }
 return text
 }finally{await pdf.destroy()}
 }
 if(/\.(png|jpe?g|webp)$/i.test(file.name)){
 const img=await createImageBitmap(file),s=Math.min(1,2400/Math.max(img.width,img.height)),canvas=document.createElement('canvas');
 canvas.width=img.width*s;canvas.height=img.height*s;
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);img.close();return ocr(canvas)
 }
 if(/\.(txt|csv)$/i.test(file.name))return file.slice(0,200000).text();
 return ''
}
function parse(text){
 const lines=text.matchAll(/(?<![\d.,])(\d{2,5})\s*[x×*]\s*(\d{2,5})(?:\s*[x×*]\s*(\d{2,5}))?\s*(cm|mm|m\b)?/gi),out=[];
 for(const a of lines){
 const dims=a.slice(1,4).map(n=>n?+n*(a[4]?.toLowerCase()==='cm'?10:a[4]?.toLowerCase()==='m'?1000:1):0);
 if(Math.min(...dims.slice(0,2))<200)continue;
 const local=text.slice(Math.max(text.lastIndexOf('\n',a.index)+1,a.index-95),a.index+a[0].length+45).split('\n')[0].toLowerCase();
 const type=/glasbok|glass rack|chevalet/.test(local)?'GLAS':/krat|crate|ajourée/.test(local)?'KRS':/balkpallet|pba|stringer pallet/.test(local)?'PBA':/pallet|palet|pbl|palé/.test(local)||!dims[2]?'PBL':'KIS';
 let qty=local.match(/(\d{1,4})\s*(?:stuks?|pcs|pièces|units|pallets|kisten|kratten)\b/i)?.[1]||local.match(/(?:aantal|qty|quantity)\s*[:=]?\s*(\d{1,4})/i)?.[1];
 out.push({dims,type,qty:qty||'',kg:local.match(/(\d{1,5})\s*kg/i)?.[1]||''});if(out.length===30)break
 }
 return out
}
function model(x){return PalletEngine.compute({type:x.type==='krat'?'KRS':'KIS',length:x.lengthMM,width:x.widthMM,height:x.heightMM,weight:x.kg,distance:0,sideDistance:100,coverDistance:100,cover:x.lid})}
'use strict';
function estimate(x,q){
 const c=model(x);
 if(!c.valid)return '';
 const panel=!!c.parts,open=x.type==='krat',pallet=x.floor==='P';
 const parts=panel?c.parts:PalletEngine.geometry(c).parts;
 const runs=new Set(),counts={};
 let timber=0,area=0,cut=0,planks=0,boards=0,hardware=0;
 for(const {kind,sx,sy,sz} of parts){
  if(['steel','hinge'].includes(kind))continue;
  const [a,b,l]=[sx,sy,sz].sort((a,b)=>a-b);
  counts[kind]=(counts[kind]||0)+1;
  if(panel&&['lat','osb'].includes(kind)){area+=b*l/1e6;boards++;continue}
  planks++;
  if(kind==='blok'){timber+=.4961;cut+=.12964;continue}
  const rate={'16x100':.5929,'22x100':.7502,'22x90':.7502,'50x100':1.7424,'75x75':2.1175,'63x110':3.0855}[a+'x'+b];
  if(!rate)return '';
  runs.add([a,b,l].join('/'));
  timber+=rate*l/1000*(open?1.07:1.10);
  cut+=a>=50?.1815:.10083333;
 }
 const n=k=>counts[k]||0;
 let setup=40.8375+runs.size*(pallet?10.5875:22.6875),work=0;
 if(panel){
  const osb=x.type==='osb',sheet=osb?1.4396:4.6665;
  const billed=(area+Math.ceil(area*q/sheet)*sheet/q)/2;
  const screws=Math.ceil(2*(c.innerL+c.innerW)/250)*(x.lid?2:1)+4*Math.ceil(c.innerH/250);
  timber+=billed*(osb?10.285:15.9357);
  work=(54+3*n('staander')+2*boards)*1.5125+screws*.3388;
  setup+=22.6875;
  if(x.type==='retour'&&x.lid)hardware=4*6.4009;
  if(x.type==='vouw')hardware=6*Math.max(2,Math.ceil(c.innerH/500))*1.9602;
 }else{
  const face=((1+Number(x.lid))*c.innerL*c.innerW+2*(c.innerL+c.innerW)*c.innerH)/1e6;
  work=open?planks*12/46*1.5125:34.21275+face*6.68525;
  if(open)cut=Math.max(cut,planks*7.83/46*1.5125);
  const nails=3*n('staander')*(n('wandlat')+n('kopwandlat'))/2+3*n('deksellat')*n('dekselbalk')+8*Math.ceil(c.innerH/100);
  hardware=nails*.0027104+(3*n('lat')*(n('balk')+n('dwarslat')+n('kaderbalk'))+6*(n('blok')+n('balk')))*.0061226;
  if(pallet){work+=7.6701;setup+=15.125}
 }
 const unit=Math.round((timber+work+cut+hardware+setup/q)*100);
 if(!Number.isFinite(unit)||unit<=0)return '';
 return unit;
}
﻿'use strict';
const money=new Intl.NumberFormat('nl-BE',{style:'currency',currency:'EUR'});
function retail(x) {
 const L=+x.lengthMM,B=+x.widthMM,H=+x.heightMM,q=+x.qty;
 if(![L,B,H,q].every(Number.isInteger)||q<1||q>99999||Math.min(L,B,H)<200||L>9000||B>4000||H>2500||!(+x.kg>0&&+x.kg<=99999))return '';
 if(x.type!=='kist'||x.floor!=='S'||!x.lid||model(x).heavy)return estimate(x,q);
 const l=L+50,w=B+50,n=Math.ceil(w/100),z=Math.ceil((H+94)/100);
 const b=Math.max(2,2+Math.ceil((L-868)/875)),p=2*b+(w<1000?4:6),k=100*n+50;
 const runs=[[2*n+2*z,l],[2*z,k],[p,100*z+110],[b,k+44]];
 const m=runs.reduce((a,[count,len])=>a+count*len/1000,0);
 const parts=runs.reduce((a,[count])=>a+count,0);
 const area=2*(l*w+(l+w)*(100*z-44))/1e6;
 const joints=12*z*b+6*z*(p-2*b)+3*n*b+8*(z+1);
 const series=new Set(runs.map(r=>r[1])).size+1;
 const each=m*.82522+b*k/1000*3.39405+joints*.0027104+(3*n*b+6*b)*.0061226+
   parts*(60/900)*1.5125+b*.1815+34.21275+area*6.68525+(40.8375+series*22.6875)/q;
 const cents=Math.round(each*100);
 return cents;
}

function pallet(type,L,W,kg,q){
 const c=PalletEngine.compute({type,length:L,width:W,weight:kg,distance:100});
 if(!c.valid)return;
 let v=0,cut=0;
 const runs=new Set();
 const g=PalletEngine.geometry(c);
 for(const p of g.parts){
 if(p.kind==='blok'){v+=p.sx===75?.17787:.4961;cut+=.12964;continue}
 const [a,b,l]=[p.sx,p.sy,p.sz].sort((a,b)=>a-b);
 const rate={'16x75':.4477,'16x100':.5929,'22x100':.7502,'75x75':2.1175,'63x110':3.0855}[a+'x'+b];
 if(!rate)return;
 v+=rate*l/1000*1.07;cut+=a>=50?.1815:.100833;
 runs.add([a,b,l].join('/'))
 }
 return Math.round(100*(v+cut+(g.top.length+g.bottom.length)*c.nails*.0061226+7.6701+(25.7125+runs.size*10.5875)/q))
}
function b64(bytes){let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(s).match(/.{1,76}/g).join('\r\n')}
async function draft(file,text){
 const sep='boundary'+crypto.randomUUID(),name=file.name.replace(/[^\w.-]/g,'_');
 const msg=['X-Unsent: 1','To: info@palletje.be','Subject: Offerteaanvraag','MIME-Version: 1.0','Content-Type: multipart/mixed; boundary="'+sep+'"','','--'+sep,'Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',b64(new TextEncoder().encode(text)),'--'+sep,'Content-Type: application/octet-stream','Content-Transfer-Encoding: base64','Content-Disposition: attachment; filename="'+name+'"','',b64(new Uint8Array(await file.arrayBuffer())),'--'+sep+'--',''].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([msg],{type:'message/rfc822'}));a.download='Offerteaanvraag.eml';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function openFile(file,reply){
 const t=labels(),dlg=document.createElement('dialog');
 dlg.style='padding:22px;border:0;border-radius:15px;width:min(94vw,540px);max-height:90dvh;overflow:auto;color:#122c42;background:white;box-sizing:border-box';
 dlg.innerHTML='<button type="button" style="float:right;padding:8px" aria-label="'+t[13]+'">✕</button><h2>'+t[0]+'</h2><p>'+t[1]+'</p><input aria-label="'+t[0]+'" style="max-width:100%" type="file" accept=".txt,.csv,.pdf,.png,.jpg,.jpeg,.webp"><small style="display:block">PDF (1–5) · JPG · PNG · WEBP · TXT · CSV · ≤ 10 MB</small><p role="status"></p><form hidden><select aria-label="mm"></select><select required aria-label="'+t[0]+'">'+['KIS','KRS','PBL','PBA','GLAS'].map((k,i)=>'<option value="'+k+'">'+t[7+i]+'</option>').join('')+'</select><div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px">'+['L (mm)','B (mm)','H (mm)',t[2],'kg'].map((n,i)=>'<label>'+n+'<input style="width:100%;padding:7px;box-sizing:border-box" required type="number" min="'+(i<3?200:1)+'" max="'+[9000,4000,2500,9999,99999][i]+'"></label>').join('')+'</div><button style="margin:15px 0;padding:12px;background:#102e48;color:white;border-radius:8px">'+t[3]+'</button></form><output style="display:block;font-weight:bold"></output><button type="button" hidden style="margin-top:12px;padding:8px">'+t[12]+' (.eml)</button>';
 document.body.append(dlg);dlg.showModal();
 const form=dlg.querySelector('form'),pick=dlg.querySelector('input'),status=dlg.querySelector('[role=status]'),[choice,kind]=form.querySelectorAll('select'),fields=[...form.querySelectorAll('input')],output=dlg.querySelector('output'),mail=dlg.lastChild;
 dlg.firstChild.onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove();
 for(const s of [choice,kind])s.style='display:block;width:100%;padding:8px;margin:12px 0';
 const sync=()=>{for(const [i,skip] of [[2,['PBL','PBA'].includes(kind.value)],[4,kind.value==='GLAS']]){fields[i].disabled=skip;fields[i].parentNode.hidden=skip}output.textContent='';mail.hidden=true};
 form.oninput=sync;kind.onchange=sync;
 let selected;
 async function read(f){
 if(!f)return;selected=f;form.hidden=true;sync();status.textContent=f.name+' · '+t[6];
 if(f.size>10000000||!f.size||!/[.](pdf|jpe?g|png|webp|csv|txt)$/i.test(f.name)){status.textContent='PDF / JPG / PNG / WEBP / TXT / CSV · 1 B – 10 MB';return}
 let text='';
 try{text=await readFile(f)}catch{}
 if(selected!==f||!dlg.open)return;
 const found=parse(text);
 status.textContent=f.name+(found.length?'':' · '+t[4]);
 if(!found.length)found.push({dims:[],type:'KIS'});
 choice.replaceChildren(...found.map((v,i)=>new Option((i+1)+' · '+v.dims.filter(Boolean).join(' × ')+' mm',i)));
 choice.style.display=found.length>1?'block':'none';
 choice.onchange=()=>{const v=found[choice.selectedIndex];kind.value=v.type;fields.forEach((field,i)=>field.value=(i<3?v.dims[i]:i===3?v.qty:v.kg)||'');sync()};
 choice.onchange();form.hidden=false;
 }
 pick.onchange=()=>read(pick.files[0]);if(file)read(file);
 form.onsubmit=async e=>{
 e.preventDefault();sync();
 const [L,W,H,q,kg]=fields.map(f=>+f.value),type=kind.value;
 const snapshot=fields.map(f=>f.value).join(),doc=selected;
 if(!window.PalletEngine)await load('/configurator/engine.js?v=20261231j');
 if(!dlg.open||doc!==selected||kind.value!==type||snapshot!==fields.map(f=>f.value).join())return;
 let unit;
 if(type==='GLAS')unit=window.rackEstimate?.([L,W,H],q,'nl')?.total/q;
 else if(type==='PBL'||type==='PBA')unit=pallet(type,L,W,kg,q);
 else{
 const x={type:type==='KIS'?'kist':'krat',floor:'S',lengthMM:L,widthMM:W,heightMM:H,kg,qty:q,lid:type==='KIS'};
 if(model(x).valid)unit=retail(x)
 }
 if(!unit||!Number.isFinite(unit)){output.textContent=t[4];return}
 const summary=kind.selectedOptions[0].text+' · '+[L,W,...(fields[2].disabled?[]:[H])].join(' × ')+' mm'+(type==='GLAS'?'':' · '+kg+' kg')+' · '+money.format(unit/100)+' × '+q+' = '+money.format(unit*q/100)+' · '+t[5];
 output.textContent=summary;mail.hidden=false;
 mail.onclick=()=>draft(selected,summary);
 if(reply)reply(summary)
 }
}
window.priceFile=openFile;
if(location.pathname.startsWith('/configurator')){
 const btn=document.createElement('button');btn.type='button';btn.className='btn';btn.textContent='📎 '+labels()[0];btn.style='margin:12px 0;padding:12px 18px;background:#132f48;color:white;border-radius:25px';
 btn.onclick=()=>openFile();
 const anchor=document.querySelector('.kiezer-families');if(anchor)anchor.before(btn);
 const input=document.querySelector('#bestelBijlage');
 if(input)input.addEventListener('change',()=>{if(input.files.length===1&&/\.(pdf|jpg|jpeg|png|webp|csv|txt)$/i.test(input.files[0].name))openFile(input.files[0])});
}
})();