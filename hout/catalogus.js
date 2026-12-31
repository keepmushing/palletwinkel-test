(() => {
  const catalog=[[0,16,75,"HT/KD",[2700,3000,3300,3600,4200,4800,5100,5400]], [0,16,100,"HT/KD",[2700,3000,3300,3600,4200,4800,5100,5400]], [0, 17, 75, "", [2700, 3000, 3300, 3600, 3900, 4200, 4500, 4800, 5100, 5400]],
    [0, 17, 100, "", [2700, 3000, 3300, 3600, 3900, 4200, 4500, 4800, 5100, 5400]],
    [0, 19, 100, "KD", [2700, 3000, 3300, 3600, 3900, 4200, 4500, 4800, 5100, 5400]],
    [0, 22, 100, "AD", [3000, 3500, 4000, 4500, 5000, 5500, 6000, 6500]],
    [0, 22, 100, "KD", [2700, 3000, 3300, 3500, 3900, 4200, 4500, 4800, 5100, 5400, 6000]],
    [0, 22, 145, "AD", [3500, 4000, 4500, 5000, 5500, 6000, 6500]],
    [0, 25, 125, "", [3600, 3900, 4200, 4500]],
    [0, 30, 100, "", [3000]],
    [0, 30, 150, "KD", [3600]],
    [0, 32, 125, "KD", [4500]],
    [1, 38, 58, "(CLS)", [3900]],
    [1, 50, 100, "", [400, 600, 800, 3000, 3500, 4000, 4500, 4800, 5000, 5500, 6000, 6500]],
    [1, 63, 86, "", [3000, 3500, 4000, 4500, 5000, 5500, 6000, 6500]],
    [1, 75, 75, "", [1180, 3600, 4000, 4500, 5000, 5500, 6000]],
    [1, 95, 95, "", [4000]]];
  const labels={
    nl:'Los hout|Lat|Balk|Doorsnede|Lengte|Stempelen|Geen|Om de 30 cm|per stuk|Beschikbaarheid te bevestigen|Toevoegen aan offerte|Naar mijn offerte|Toegevoegd|Houten vloer of deksel',
    fr:'Bois à la pièce|Latte|Poutre|Section|Longueur|Marquage|Aucun|Tous les 30 cm|par pièce|Disponibilité à confirmer|Ajouter au devis|Mon devis|Ajouté|Plancher ou couvercle',
    en:'Loose timber|Board|Beam|Cross section|Length|Stamping|None|Every 30 cm|per piece|Availability to be confirmed|Add to quote|My quote|Added|Floor or lid',
    de:'Schnittholz|Latte|Balken|Querschnitt|Länge|Stempel|Keine|Alle 30 cm|pro Stück|Verfügbarkeit zu bestätigen|Zum Angebot hinzufügen|Mein Angebot|Hinzugefügt|Holzboden oder Deckel',
    es:'Madera por piezas|Listón|Viga|Sección|Longitud|Sellado|Ninguno|Cada 30 cm|por pieza|Disponibilidad por confirmar|Añadir al presupuesto|Mi presupuesto|Añadido|Suelo o tapa de madera',
    zh:'单件木材|木条|木梁|截面|长度|盖章|无|每30厘米|每件|库存待确认|加入报价单|我的报价单|已添加|木底板或盖板',
    ar:'خشب بالقطعة|لوح|عارضة|المقطع|الطول|الختم|بدون|كل 30 سم|لكل قطعة|التوفر بحاجة إلى تأكيد|أضف إلى عرض السعر|عرض السعر|تمت الإضافة|أرضية خشبية أو غطاء',
    nb:'Trelast|Lekt|Bjelke|Tverrsnitt|Lengde|Stempling|Ingen|Hver 30. cm|per stykk|Tilgjengelighet må bekreftes|Legg til i tilbud|Mitt tilbud|Lagt til|Tregulv eller lokk',
    fi:'Puutavara|Rima|Palkki|Poikkileikkaus|Pituus|Leimaus|Ei|30 cm välein|kappaleelta|Saatavuus vahvistettava|Lisää tarjoukseen|Oma tarjous|Lisätty|Puulattia tai kansi'
  };
  const requested=new URLSearchParams(location.search).get('lang')||document.documentElement.lang;
  const lang=Object.hasOwn(labels,requested)?requested:'nl';
  const t=(Object.hasOwn(labels,lang)?labels[lang]:labels.nl).split('|');
  const copy={
 nl:'Aantal|Verzagen per stuk|Zaagmaat|Rest|Past niet|Op aanvraag|Excl. btw en vervoer|Stuks|Raming met 4 mm per zaagsnede. Alleen de gevraagde delen worden geleverd.|Richtprijs|Bestellen|Bestelcontrole · nog geen aankoop',
 en:'Quantity|Cut each piece|Cut length|Offcut|Does not fit|On request|Excl. VAT and transport|Pieces|Estimated 4 mm per cut. Only the requested parts are supplied.|Estimate|Order|Order preview only',
 fr:'Quantité|Découpe par pièce|Longueur de coupe|Chute|Trop long|Sur demande|HT hors livraison|Pièces|Estimation de 4 mm par coupe. Seules les pièces demandées sont livrées.|Estimation|Commander|Aperçu sans achat',
 de:'Anzahl|Zuschnitt pro Stück|Schnittlänge|Rest|Passt nicht|Auf Anfrage|Ohne MwSt. und Versand|Stück|4 mm je Schnitt geschätzt. Nur bestellte Teile werden geliefert.|Richtpreis|Bestellen|Bestellvorschau',
 es:'Cantidad|Corte por pieza|Longitud de corte|Resto|No cabe|A consultar|Sin IVA ni transporte|Piezas|4 mm por corte estimados. Solo se entregan las piezas solicitadas.|Estimación|Pedir|Vista previa sin compra',
 zh:'数量|每根切割|切割长度|余料|超长|询价|不含税和运费|件数|每刀预留4毫米，仅交付指定部件。|参考价|订购|仅预览，未下单',
 ar:'الكمية|قص كل قطعة|طول القطع|الباقي|لا يتسع|عند الطلب|دون ضريبة أو نقل|قطع|تقدير 4 مم لكل قصّة. تسلّم الأجزاء المطلوبة فقط.|تقدير|طلب|معاينة دون شراء',
 nb:'Antall|Kapp per stykk|Kapplengde|Rest|For langt|På forespørsel|Ekskl. mva. og frakt|Stykk|Anslått 4 mm per kutt. Kun bestilte deler leveres.|Anslag|Bestill|Forhåndsvisning',
 fi:'Määrä|Katkaisu kappaleittain|Katkaisupituus|Jäännös|Liian pitkä|Pyydä tarjous|Ilman veroja ja kuljetusta|Kpl|Arvio 4 mm per sahaus. Vain pyydetyt osat toimitetaan.|Arvio|Tilaa|Esikatselu'
 }[lang].split('|');
 const root=document.querySelector('main');
 root.innerHTML=`<a href="/configurator/">← ${t[13]}</a><h1>${t[0]}</h1><p>${t[9]} · ${copy[6]}</p><div id="rows"></div><a href="/offerte-aanvraag/">${t[11]} →</a>`;
 root.querySelector('a').href='/configurator/?product=HVL&lang='+lang;
 const cash=c=>(c/100).toLocaleString(lang,{style:'currency',currency:'EUR'});
 catalog.forEach(([kind,a,b,grade,sizes],i)=>{
 const form=document.createElement('form'),name=t[1+kind]+' '+a+' × '+b+' mm '+grade;
 form.className='board';
 form.innerHTML=`<div><canvas width="720" height="290"></canvas><div class="cuts"></div></div>
 <div><h2>${name}</h2><small>${t[4]} · ${sizes.join(' / ')} mm</small><output></output>
 <div class="params"><label>${t[4]} (mm)<select>${sizes.map(l=>'<option>'+l+'</option>').join('')}</select></label>
 <label>${copy[0]}<input type="number" value="1" min="1" max="9999" required></label>
 <label>${t[5]}<select><option>${t[6]}</option><option>${t[7]}</option><option>2 × ${t[8]}</option><option>3 × ${t[8]}</option></select></label></div>
 <details><summary>${copy[1]}</summary><small>${copy[8]}</small><div></div><button type="button">+ ${copy[2]}</button></details>
 <div class="shipping"></div><button>${t[10]}</button> <button type="button" class="order">${copy[10]}</button><p role="status"></p></div>`;
 root.querySelector('#rows').append(form);
 const [length,n,stamp]=form.querySelectorAll('select,input'),out=form.querySelector('output'),cv=form.querySelector('canvas'),status=form.querySelector('p'),rows=form.querySelector('details div'),trip=tripWidget(form.querySelector('.shipping'));
 const add=form.querySelector('details button'),review=form.querySelector('.order');
 add.onclick=()=>{const r=document.createElement('div');r.className='params';r.innerHTML=`<label>${copy[2]} (mm)<input type="number" required min="1" max="6500"></label><label>${copy[7]}<input type="number" required min="1" max="999" value="1"></label><button type="button">−</button>`;r.lastChild.onclick=()=>{r.remove();update()};rows.append(r);r.querySelector('input').focus();update()};
 function update(){
 const l=+length.value,q=+n.value,parts=Array.from(rows.children,r=>[+r.children[0].lastChild.value,+r.children[1].lastChild.value]);
 const sum=parts.reduce((s,[x,y])=>s+x*y,0),num=parts.reduce((s,[x,y])=>s+y,0);
 const rest=l-sum-4*num,exact=num>0&&rest===-4;
 const ok=form.checkValidity()&&(rest>=0||exact);
 form.querySelector('button:not([type])').disabled=review.disabled=!ok;
 const ctx=cv.getContext('2d');ctx.clearRect(0,0,720,290);
 const scale=Math.min(560/l,112/b,100/a),x=360-l*scale/2,z=b*scale,h=a*scale;
 ctx.save();ctx.translate(x,142);
 function face(points,fill){ctx.beginPath();for(const [u,v] of points)ctx.lineTo(u,v);ctx.closePath();ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#926443';ctx.stroke()}
 const w=l*scale;
 face([[0,0],[w,-60],[w+z*.65,-60-z*.48],[z*.65,-z*.48]],'#f1d3b6');
 face([[0,0],[w,-60],[w,h-60],[0,h]],'#d7ae82');
 face([[w,-60],[w+z*.65,-60-z*.48],[w+z*.65,h-60-z*.48],[w,h-60]],'#b18359');
 ctx.restore();
 const factor=65/Math.max(a,b);
 ctx.fillStyle='#d5a574';ctx.fillRect(42,210-a*factor/2,b*factor,a*factor);
 ctx.strokeStyle='#795538';ctx.strokeRect(42,210-a*factor/2,b*factor,a*factor);
 ctx.font='19px Arial';ctx.fillStyle='#34454c';ctx.fillText(a+' × '+b,40,265);
 ctx.font='24px Arial';ctx.fillStyle='#34454c';ctx.textAlign='center';ctx.fillText(a+' × '+b+' × '+l+' mm',360,254);
 const strip=form.querySelector('.cuts');strip.replaceChildren();
 if(ok&&num){for(const [size,count] of parts){const bar=document.createElement('span');bar.style.width=size*count/l*100+'%';bar.textContent=count+' × '+size;strip.append(bar)}}
 status.textContent='';
 if(!ok){trip.set(null);out.textContent=copy[4];return}
 const rate=([463203,613431][i]||(a===22&&grade==='AD'?(b===100&&l<=5000?776178:b===145&&l===4000?1226862:0):0));
 function unit(mm){const fixed=({'16/75/1000':58,'16/75/1150':67,'16/100/1000':68,'16/100/1150':86})[[a,b,mm].join('/')];return fixed||Math.round(rate*mm/10000000)+10}
 const cents=rate&&!stamp.selectedIndex?(num?parts.reduce((s,[v,c])=>s+c*unit(v),0):unit(l)):0;
 out.textContent=(cents?copy[9]+' · '+cash(cents)+' × '+q+' = '+cash(cents*q):copy[5])+(num?' · '+copy[3]+' '+Math.max(rest,0)+' mm':'');
 trip.set(cents?cents*q:null);
 return {type:'HOUT',naam:name,maat:a+' × '+b+' × '+l+' mm',aantal:q,specs:[[t[5],stamp.selectedOptions[0].text],[copy[1],parts.map(([x,y])=>y+' × '+x+' mm').join(' + ')||'—'],[t[4],l*q/1000+' m · '+Number((l*q*a*b/1e9).toFixed(6))+' m³']],opmerkingen:trip.choice()};
 }
 form.oninput=update;form.onsubmit=e=>{e.preventDefault();const r=update();if(r&&Offerte.voegToe(r)){status.textContent=t[12]+' · '+r.aantal+' × '+r.maat}};
 review.onclick=()=>{const r=update();if(r)status.textContent=[copy[11],r.maat,r.specs[1][1],out.textContent,trip.summary()].join(' · ')};
 update();
 });
 const boards=[...root.querySelectorAll('form.board')],key='hout-switch-v1';
 document.addEventListener('click',e=>{
  const link=e.target.closest('#talen a');
  if(!link)return;
  const data=boards.map(form=>[...form.querySelectorAll('.params input,.params select')].map(el=>el.tagName==='SELECT'?el.selectedIndex:el.value));
  try{sessionStorage.setItem(key,JSON.stringify({data,time:Date.now(),url:link.href}))}catch{}
 },true);
 try{
  const cache=JSON.parse(sessionStorage.getItem(key));sessionStorage.removeItem(key);
  if(cache&&cache.url===location.href&&Date.now()-cache.time<60000)boards.forEach((form,i)=>{
   const vals=cache.data[i];if(!Array.isArray(vals)||vals.length>203)return;
   for(let j=3;j<vals.length;j+=2)form.querySelector('details button').click();
   if(vals.length>3)form.querySelector('details').open=true;
   form.querySelectorAll('.params input,.params select').forEach((el,k)=>{if(el.tagName==='SELECT')el.selectedIndex=vals[k];else el.value=vals[k]});
   form.dispatchEvent(new Event('input'));
  });
 }catch{}
})();