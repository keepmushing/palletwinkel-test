(()=>{
 const t={
 nl:'Kies je glasbok|Enkelzijdig|Dubbelzijdig|Schuine staanders|Referentiebeeld|Aantal|Toevoegen aan offerte|Prijs op aanvraag|Eigen ontwerp|Naar mijn offerte|Toegevoegd',
 en:'Choose your glass rack|Single-sided|Double-sided|Sloping posts|Illustration|Quantity|Add to quote|Price on request|Custom design|My quote|Added',
 fr:'Choisissez votre chevalet|Simple face|Double face|Montants inclinés|Illustration|Quantité|Ajouter au devis|Prix sur demande|Votre plan|Mon devis|Ajouté',
 de:'Glasgestell wählen|Einseitig|Doppelseitig|Schräge Stützen|Beispiel|Anzahl|Zum Angebot|Preis auf Anfrage|Eigener Entwurf|Mein Angebot|Hinzugefügt',
 es:'Elija el caballete|Una cara|Dos caras|Montantes inclinados|Ejemplo|Cantidad|Añadir al presupuesto|Precio a consultar|Diseño propio|Mi presupuesto|Añadido',
 zh:'选择玻璃架|单面|双面|斜立柱|示例|数量|加入报价单|询价|自定义|我的报价单|已添加',
 ar:'اختر حامل الزجاج|جانب واحد|جانبان|قوائم مائلة|مثال|الكمية|أضف إلى العرض|السعر عند الطلب|تصميم خاص|عرض السعر|تمت الإضافة',
 nb:'Velg glassbukk|Ensidig|Tosidig|Skrå stolper|Eksempel|Antall|Legg til i tilbud|Pris på forespørsel|Eget design|Mitt tilbud|Lagt til',
 fi:'Valitse lasipukki|Yksipuolinen|Kaksipuolinen|Vinotuet|Esimerkki|Määrä|Lisää tarjoukseen|Pyydä tarjous|Oma malli|Oma tarjous|Lisätty'};
 const code=new URLSearchParams(location.search).get('product');
 const root=document.querySelector('.kiezer-families');
 if(code!=='glas'||!root)return;
 const requested=new URLSearchParams(location.search).get('lang');
 const lang=Object.hasOwn(t,requested)?requested:'nl',l=t[lang].split('|');
 const box=document.createElement('section');box.className='wrap racklist';
 box.innerHTML='<a href="/configurator/?lang='+lang+'">← Configurator</a><h1>'+l[0]+'</h1><div class="kiezer-grid"></div><p><a href="/offerte/?lang='+lang+'">'+l[8]+' →</a></p>';
 root.closest('section').hidden=true;root.closest('section').before(box);
 ['2120 × 800 × 2200','2700 × 500 × 1300','2400 × 600 × 1341'].forEach((size,i)=>{
 const b=document.createElement('button');b.className='kiezer-kaart';
 const img=['raambok-2120.webp','raambok-2700.webp','rek03.webp'][i];
 b.innerHTML='<span class="kiezer-beeld"><img src="/assets/img/'+img+'" alt=""></span><span class="kiezer-naam">0'+(i+1)+' · '+l[i+1]+'</span><span class="kiezer-uitleg">'+size+' mm'+(i===2?'<br>'+l[4]:'')+'</span>';
 const label=document.createElement('strong');
 label.style='display:block;padding:0 12px 12px';
 b.append(label);
 const rate=()=>label.textContent=rackEstimate((i?size:firstSize()).split(' × ').map(Number),1,lang).text;
 function firstSize(){return b.querySelector('.kiezer-uitleg').textContent.replace(' mm','')}
 rate();
 box.querySelector('div').append(b);
 b.onclick=()=>{
 const first=box.querySelector('.kiezer-kaart');
 if(i!==0){first.querySelector('img').src='/assets/img/raambok-2120.webp';first.querySelector('.kiezer-uitleg').textContent='2120 × 800 × 2200 mm';first.querySelector('strong').textContent=rackEstimate([2120,800,2200],1,lang).text}
 box.querySelector('form')?.remove();box.querySelectorAll('button').forEach(el=>el.ariaPressed=String(el===b));
 const f=document.createElement('form');box.append(f);f.className='rackform';
 f.innerHTML='<h2>'+l[i+1]+'</h2><select aria-label="mm">'+(i?[size]:[size,'1000 × 800 × 2200','2500 × 800 × 2200']).map(x=>'<option>'+x+' mm</option>').join('')+'</select><label>'+l[5]+' <input type="number" min="1" max="9999" required value="1"></label><p>'+l[7]+'</p><button>'+l[6]+'</button> <a href="/offerte-aanvraag/?lang='+lang+'">'+l[9]+' →</a><p role="status"></p>';
 const sel=f.querySelector('select');
 if(i===0){
   const initial=new URLSearchParams(location.search).get('lengte');
   if(['1000','2500'].includes(initial))sel.selectedIndex=initial==='1000'?1:2;
   sel.onchange=()=>{
     const mm=sel.value.split(' ')[0];
     b.querySelector('img').src=String(mm)==='2120'?'/assets/img/raambok-2120.webp':'/assets/img/bok-'+mm+'.png';
     b.querySelector('.kiezer-uitleg').textContent=sel.value;
     f.lastChild.textContent='';
   };
   sel.onchange();
 }
 const out=f.querySelector('p'),qty=f.querySelector('input');
 const trip=tripWidget(out);
 const params=new URLSearchParams(location.search);
 if(+params.get('model')===i+1&&/^[1-9]\d{0,3}$/.test(params.get('aantal')))qty.value=params.get('aantal');
 box.dataset.model=i+1;
 out.style.fontWeight='700';out.setAttribute('aria-live','polite');
 function updatePrice(){
  const price=rackEstimate(sel.value.match(/[0-9]+/g).map(Number),+qty.value,lang);
  out.textContent=price?.text||'';
  trip.set(price?.total??null);
  f.lastChild.textContent='';
  rate();
 }
 sel.addEventListener('change',updatePrice);qty.addEventListener('input',updatePrice);updatePrice();
 f.onsubmit=e=>{e.preventDefault();const maat=f.querySelector('select').value;if(!Offerte.voegToe({type:'GLAS',beeld:b.querySelector('img').src,naam:({nl:'Glasbok',en:'Glass rack',fr:'Chevalet',es:'Caballete',zh:'玻璃架',ar:'حامل الزجاج',de:'Glasgestell',nb:'Glassbukk',fi:'Lasipukki'}[lang]||'Glasbok')+' 0'+(i+1)+' · '+l[i+1],maat,aantal:+f.querySelector('input').value,opmerkingen:trip.choice()}))return;f.lastChild.textContent=l[10]+' · '+maat};
 f.scrollIntoView({block:'nearest'});
 };
 });
document.addEventListener('click',e=>{
 const a=e.target.closest('#talen a'),form=box.querySelector('.rackform');
 if(!a||!form)return;
 const url=new URL(a.href);
 url.searchParams.set('model',box.dataset.model);
 url.searchParams.set('lengte',form.querySelector('select').value.split(' ')[0]);
 const qty=form.querySelector('input[type=number]');
 if(qty.checkValidity())url.searchParams.set('aantal',qty.value);
 a.href=url.href;
},true);
const model=+new URLSearchParams(location.search).get('model');if(model>=1&&model<=3)box.querySelectorAll('button')[model-1]?.click();
})();