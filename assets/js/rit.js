window.tripWidget=function(anchor){
 const lang=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang).split('-')[0];
 const labels={
 nl:'Afhalen|Levering|Postcode België|Raming per volle rit|Kilometerheffing|Op aanvraag|Totaal excl. btw|Ritprijs excl. btw|Ritgegevens december 2026. Aantal ritten, adres en heffing te bevestigen.',
 fr:'Retrait|Livraison|Code postal belge|Estimation par trajet complet|Péage|Sur demande|Total HT|Trajet HT|Décembre 2026. Trajets, adresse et péage à confirmer.',
 en:'Collection|Delivery|Belgian postcode|Estimate per full trip|Toll|On request|Total excl. VAT|Trip excl. VAT|December 2026. Trips, address and toll subject to confirmation.',
 de:'Abholung|Lieferung|PLZ Belgien|Schätzung je voller Fahrt|Maut|Auf Anfrage|Gesamt netto|Fahrt netto|Dezember 2026. Fahrten, Adresse und Maut zu bestätigen.',
 es:'Recogida|Entrega|Código postal belga|Estimación por viaje completo|Peaje|A consultar|Total sin IVA|Viaje sin IVA|Diciembre 2026. Viajes, dirección y peaje por confirmar.',
 zh:'自提|配送|比利时邮编|每整车估价|通行费|需询价|未税合计|未税运费|2026年12月。车次、地址和通行费待确认。',
 ar:'استلام|توصيل|الرمز البريدي البلجيكي|تقدير لرحلة كاملة|رسوم الطريق|عند الطلب|الإجمالي دون ضريبة|الرحلة دون ضريبة|ديسمبر 2026. الرحلات والعنوان والرسوم قيد التأكيد.',
 nb:'Henting|Levering|Belgisk postnummer|Anslag per full tur|Veiavgift|På forespørsel|Totalt ekskl. mva.|Tur ekskl. mva.|Desember 2026. Turer, adresse og avgift må bekreftes.',
 fi:'Nouto|Toimitus|Belgian postinumero|Arvio täydelle kuormalle|Tietulli|Pyydä tarjous|Yhteensä alv 0 %|Kuljetus alv 0 %|Joulukuu 2026. Matkat, osoite ja tietulli vahvistettava.'};
 const t=(Object.hasOwn(labels,lang)?labels[lang]:labels.nl).split('|');
 const d=document.createElement('div');anchor.after(d);d.className='trip';
 d.innerHTML='<select aria-label="'+t[1]+'"><option>'+t[0]+'</option><option>'+t[1]+'</option></select> <input hidden inputmode="numeric" maxlength="4" placeholder="'+t[2]+'" aria-label="'+t[2]+'"><div aria-live="polite"></div>';
 const [mode,zip,out]=d.children;
 const routes={'9771':['Nokere',27535,186],'8510':['Marke',24790,1593],'7711':['Dottenijs',23459,2064]};
 const eur=c=>(c/100).toLocaleString(Object.hasOwn(labels,lang)?lang:'nl',{style:'currency',currency:'EUR'});
 let base=null;
 function update(){
 zip.hidden=!mode.selectedIndex;
 const route=/^\d{4}$/.test(zip.value)&&routes[zip.value];
 if(zip.hidden)out.textContent=t[0]+' · '+eur(0);
 else if(!route)out.textContent=t[1]+' · '+t[5];
 else{
 const [name,c,o]=route;
 out.textContent=name+' · '+t[3]+' '+eur(c)+'\n'+t[4]+' (OBU) '+eur(o)+' · '+t[7]+' '+eur(c+o)+(base==null?'':'\n'+t[6]+' (1 ×) '+eur(base+c+o))+'\n'+t[8];
 }}
 mode.onchange=zip.oninput=update;update();
 if(anchor.id==='prijsNu')document.addEventListener('DOMContentLoaded',()=>{
  const veh=document.getElementById('ritkeuze');if(!veh)return;
  veh.value='13600';
  veh.dispatchEvent(new Event('change'));
  veh.addEventListener('change',()=>{mode.selectedIndex=veh.value==='8500'?1:0;update()});
  mode.onchange=()=>{veh.value=mode.selectedIndex?'8500':'13600';veh.dispatchEvent(new Event('change'));update()}
 });
 return {set(v){base=v;update()},summary:()=>out.textContent,choice:()=>zip.hidden?t[0]:t[1]+' BE '+zip.value.replace(/\D/g,'')};
};