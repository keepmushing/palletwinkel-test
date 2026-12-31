(() => {
  const catalog=[[0, 17, 75, "", [2700, 3000, 3300, 3600, 3900, 4200, 4500, 4800, 5100, 5400]],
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
  const u=Object.hasOwn(labels,lang)?shopLabels[lang]:shopLabels.nl;
  const trigger=document.querySelector('#los-hout');
  trigger.querySelector('.kiezer-naam').textContent=t[0];
  trigger.querySelector('.kiezer-uitleg').textContent=[t[3],t[4],t[5]].join(' · ');
  const d=document.createElement('dialog');
  d.id='timber';
  d.setAttribute('aria-labelledby','timber-heading');
  d.innerHTML=`
    <button class="leave" aria-label="${u[5]}">×</button>
    <h2 id="timber-heading">${t[0]}</h2>
    <button class="floor">${t[13]} →</button>
    <form>
      <label>${t[3]} (mm)<select id="section"></select></label>
      <div class="dimensions">
        <label>${t[4]} (mm)<select id="length"></select></label>
        <label>${u[8]}<input id="pieces" type="number" step="1" min="1" max="99999" value="1" required></label>
      </div>
      <label>${t[5]}<select id="stamp">
        <option value="0">${t[6]}</option><option value="30">${t[7]}</option>
        <option value="2">2 × ${t[8]}</option><option value="3">3 × ${t[8]}</option>
      </select></label>
      <canvas width="840" height="96" aria-hidden="true"></canvas>
      <output></output>
      <div class="actions"><button type="button" class="add">${t[10]}</button><button class="checkout">${u[0]}</button></div>
      <p role="status"></p><a href="/offerte-aanvraag/">${t[11]} →</a>
    </form>`;
  document.body.append(d);
  const el=q=>d.querySelector(q);
  if(Object.hasOwn(labels,lang))el('a').href+='?lang='+lang;
  trigger.onclick=()=>d.showModal();
  el('.leave').onclick=()=>d.close();
  el('.floor').onclick=()=>{d.close();document.querySelector('#grp-vloeren').click()};
  const section=el('#section'),length=el('#length'),pieces=el('#pieces'),stamp=el('#stamp'),form=el('form');
  catalog.forEach(([kind,a,b,grade],i)=>section.add(new Option(t[1+kind]+' '+a+' × '+b+' '+grade,i)));
  function reset(){
    length.replaceChildren(...catalog[+section.value][4].map(l=>new Option(l,l)));
    update();
  }
  const format=n=>n.toLocaleString(lang,{maximumFractionDigits:6});
  const money=n=>(n/100).toLocaleString(lang,{style:'currency',currency:'EUR'});
  function update(){
    el('[role=status]').textContent='';
    const out=el('output'),valid=pieces.validity.valid;
    el('.add').disabled=el('.checkout').disabled=!valid;
    const [kind,a,b,grade]=catalog[+section.value],l=+length.value,n=+pieces.value;
    const marks=+stamp.value===30?Math.ceil(l/300):+stamp.value;
    const c=el('canvas').getContext('2d');
    c.clearRect(0,0,840,96);
    const gradient=c.createLinearGradient(0,10,0,86);
    gradient.addColorStop(0,'#f1d3b6');gradient.addColorStop(1,'#dfba94');
    c.fillStyle=gradient;c.fillRect(4,10,832,70);
    c.fillStyle='#be966e';c.fillRect(4,80,832,6);
    c.fillStyle='#654325';
    for(let i=0;i<marks;i++){
      const gap=+stamp.value===30?832*300/l:832/marks;
      c.fillRect(410+(i-(marks-1)/2)*gap,28,20,34);
    }
    out.replaceChildren();
    if(!valid)return;
    const lm=l*n/1000,m3=a*b*lm/1e6;
    const unit=Math.round(a*b*l/1e9*62000+42);
    const line={type:'HOUT',naam:(t[1+kind]+' '+grade).trim(),maat:a+' × '+b+' × '+l+' mm',aantal:n,
      specs:[[t[5],stamp.selectedOptions[0].text]]};
    out.textContent=format(lm)+' m · '+format(m3)+' m³ · '+t[5]+' × '+marks*n+'\n'+u[6]+' · '+u[7]+'\n'+u[3]+' '+money(unit)+' · '+u[4]+' '+money(unit*n)+'\n'+t[9];
    return line;
  }
  section.onchange=reset;
  form.oninput=update;
  el('.add').onclick=()=>{const line=update();if(line){Offerte.voegToe(line);el('[role=status]').textContent=t[12]+' · '+line.aantal+' × '+line.maat}};
  form.onsubmit=e=>{
    e.preventDefault();const line=update();
    if(line)el('[role=status]').textContent=u[1]+' · '+line.aantal+' × '+line.naam+' '+line.maat+' · '+line.specs[0][1]+' · '+u[2];
  };
  reset();
  if(['platen','hout'].includes(new URLSearchParams(location.search).get('product')))trigger.click();
})();
